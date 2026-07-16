const app = {
    async init() {
        await store.init(); 
        ui.renderPetSelect(store.state.pets);
        this.updateView();
        this.bindEvents();
    },

    updateView() {
        const recordData = store.state.records;
        const { currentPage, pageSize, totalPages, totalElements } = store.state.pagination;

        ui.renderTable(recordData, currentPage, pageSize);
        ui.renderPagination(currentPage, totalPages);
        ui.updateStats(store.getStats());
        ui.updateTabs(store.state.filters.status);
    },

    bindEvents() {
        const handleSearch = utils.debounce((e) => {
            store.setFilter('search', e.target.value);
            this.updateView();
        }, 300);
        utils.qs('#searchInput').addEventListener('input', handleSearch);

        utils.qs('#startDate').addEventListener('change', async (e) => {
            store.setFilter('startDate', e.target.value);
            await store.fetchRecords();
            this.updateView();
        });

        utils.qs('#endDate').addEventListener('change', async (e) => {
            store.setFilter('endDate', e.target.value);
            await store.fetchRecords(); // Yêu cầu Server lọc ngày
            this.updateView();
        });

        utils.qs('#statusTabs').addEventListener('click', (e) => {
            const btn = e.target.closest('.tab-btn');
            if (!btn) return;
            store.setFilter('status', btn.dataset.status);
            this.updateView();
        });

        utils.qs('#pagination').addEventListener('click', async (e) => {
            const btn = e.target.closest('.page-btn');
            if (!btn || btn.disabled) return;

            const current = store.state.pagination.currentPage;
            let newPage = current;

            if (btn.classList.contains('prev')) newPage = current - 1;
            else if (btn.classList.contains('next')) newPage = current + 1;
            else if (btn.dataset.page) newPage = parseInt(btn.dataset.page);

            store.setPage(newPage);
            await store.fetchRecords()
            this.updateView();
        });

        utils.qs('#btnOpenCreate').addEventListener('click', () => ui.openModal());
        utils.qs('#btnCloseCreate').addEventListener('click', () => ui.closeModal());
        utils.qs('#btnCancelCreate').addEventListener('click', () => ui.closeModal());
        utils.qs('#createModal').addEventListener('click', (e) => {
            if (e.target === utils.qs('#createModal')) ui.closeModal();
        });

        utils.qs('#createForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const petId = utils.qs('#petSelect').value;
            const checkin = utils.qs('#checkinDate').value;
            const note = utils.qs('#noteInput').value;
            const expectedCheckOutDate = utils.qs('#expectedCheckOutDate').value
            const pricePerDay = utils.qs('#pricePerDay').value

            try {
                const submitBtn = e.target.querySelector('button[type="submit"]');
                submitBtn.innerHTML = 'Đang tạo...';
                submitBtn.disabled = true;

                await store.addRecord(petId, checkin, expectedCheckOutDate, pricePerDay, note); // Gọi Backend

                ui.closeModal();
                ui.showToast('Tạo phiếu gửi thành công! 🎉');
                store.setFilter('status', 'all');
                this.updateView();
            } catch (error) {
                ui.showToast('Có lỗi xảy ra khi tạo phiếu.');
            } finally {
                const submitBtn = e.target.querySelector('button[type="submit"]');
                submitBtn.innerHTML = '📄 Tạo phiếu';
                submitBtn.disabled = false;
            }
        });

        utils.qs('#tableBody').addEventListener('click', async (e) => {
            const btnCheck = e.target.closest('.btn-checkout');
            if (btnCheck) {
                if (confirm('Xác nhận trả thú cưng và thanh toán?')) {
                    const recordId = btnCheck.dataset.id;
                    try {
                        await store.checkoutRecord(recordId); // Gọi Backend
                        ui.showToast('Đã trả thú cưng và cập nhật trạng thái! ✅');
                        this.updateView();
                    } catch (error) {
                        ui.showToast('Lỗi khi cập nhật trạng thái.');
                    }
                }
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});