const STORAGE_KEY = 'PETSHOP_STATE';

const store = {
    state: {
        records: [], 
        pets: [],   
        filters: {
            status: 'all',
            search: '',
            startDate: '',
            endDate: ''
        },
        pagination: {
            currentPage: 1,
            pageSize: 5,
            totalPages: 1,
            totalElements: 5
        }
    },

    async init() {
        const savedState = localStorage.getItem(STORAGE_KEY);
        if (savedState) {
            const parsed = JSON.parse(savedState);
            if (parsed.filters) this.state.filters = parsed.filters;
        }

        await Promise.all([
            this.fetchRecords(),
            this.fetchPets()
        ]);
    },

    save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ filters: this.state.filters }));
    },

   

    async fetchRecords() {
        try {
            const params = new URLSearchParams();
            if (this.state.filters.startDate) {
                params.append('fromDate', this.state.filters.startDate);
            }
            if (this.state.filters.endDate) {
                params.append('toDate', this.state.filters.endDate);
            }
            if (this.state.pagination.currentPage){
                params.append('page', this.state.pagination.currentPage)
            }
            if (this.state.pagination.pageSize){
                params.append('limit', this.state.pagination.pageSize)
            }

            const url = `/boardings/admin/search?${params.toString()}`;
            const response = await api(url, {
                method: 'GET'

                , headers: {
                    'Content-Type': 'application/json'
                }
            });
            console.log(response.status)
            if (!response.ok) throw new Error("Lỗi khi lấy dữ liệu phiếu gửi");
            const result = await response.json();

            if (result.status === 200 && Array.isArray(result.data.items)) {
                console.log("res  ", result.data.items)
                const items = result.data.items || []
                this.state.records = items.map(item => ({
                    id: item.id,
                    petId: item.petId,
                    petName: item.petName,
                    petType: item.petType || 'Thú cưng',
                    ownerName: item.ownerName,
                    checkin: item.checkInDate,
                    checkout: item.actualCheckOut,
                    fee: item.totalFee,
                    status: item.status.toLowerCase(),
                    note: item.notes
                }));
                console.log("===", this.state.records)
                this.state.pagination.totalPages = result.data.totalPages;
                this.state.pagination.totalElements = result.data.totalElements;
                this.state.pagination.currentPage = result.data.currentPage;
            }
        } catch (error) {
            console.error("Lỗi khi tải danh sách phiếu gửi:", error);
            if (typeof ui !== 'undefined') ui.showToast('Lỗi: Không thể kết nối tới máy chủ.');
        }
    },

    async fetchPets() {
        try {
           
            const response = await api('/pets/admin', { method: 'GET' });
            if (!response.ok) throw new Error("Lỗi khi lấy dữ liệu phiếu gửi");
            const result = await response.json();
            console.log("pet", result)
            if (result.status === 200 && Array.isArray(result.data)) {
                this.state.pets = result.data;
            }
        } catch (error) {
            console.warn("Lỗi tải danh sách thú cưng.");
        }
    },

    async addRecord(petId, checkinDate, expectedCheckOutDate, pricePerDay, note) {
        await api('/boardings/admin', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                petId: parseInt(petId),
                checkInDate: checkinDate,
                pricePerDay: pricePerDay,
                expectedCheckOutDate: expectedCheckOutDate,
                notes: note
            })
        });
        await this.fetchRecords(); 
    },

    async checkoutRecord(recordId) {
        await api.fetch(`/boardings/${recordId}/checkout`, {
            method: 'PUT' 
        });
        await this.fetchRecords(); 
    },

    

    getProcessedData() {
        let filtered = [...this.state.records];
        console.log("====",filtered)

        if (this.state.filters.status === 'boarding') {
            filtered = filtered.filter(r => r.status === 'boarding');
        } else if (this.state.filters.status === 'returned') {
            filtered = filtered.filter(r => r.status === 'returned');
        }

        // Lọc Text Search 
        if (this.state.filters.search) {
            const term = this.state.filters.search.toLowerCase();
            filtered = filtered.filter(r =>
                (r.petName && r.petName.toLowerCase().includes(term)) ||
                (r.ownerName && r.ownerName.toLowerCase().includes(term))
            );
        }

        const totalItems = filtered.length;
        const totalPages = Math.ceil(totalItems / this.state.pagination.pageSize) || 1;

        if (this.state.pagination.currentPage > totalPages) {
            this.state.pagination.currentPage = totalPages;
        }

        const startIdx = (this.state.pagination.currentPage - 1) * this.state.pagination.pageSize;
        const paginatedData = filtered.slice(startIdx, startIdx + this.state.pagination.pageSize);

        return { data: paginatedData, totalItems, totalPages };
    },

    getStats() {
        const all = this.state.records.length;
        const boarding = this.state.records.filter(r => r.status === 'boarding').length;
        const returned = this.state.records.filter(r => r.status === 'returned').length;
        return { all, boarding, returned };
    },

    setFilter(key, value) {
        this.state.filters[key] = value;
        this.state.pagination.currentPage = 1;
        this.save();
    },

    setPage(page) {
        this.state.pagination.currentPage = page;
    }
};