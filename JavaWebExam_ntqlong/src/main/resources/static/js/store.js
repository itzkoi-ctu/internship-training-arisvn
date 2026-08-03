(function initAdminStore(window) {
    'use strict';

    var AdminApi = window.AdminApi;
    var AdminUtils = window.AdminUtils || {};

    var STORAGE_KEY = 'petstress-state';
    var CURRENT_YEAR = new Date().getFullYear();

    function createInitialState() {
        return {
            activePage: 'dashboard',
            customerActivePage: 'my-pets',
            owners: {
                items: [],
                all: [],
                detail: null,
                search: '',
                page: 1,
                pageSize: 5,
                totalPages: 1,
                totalElements: 0,
                sortBy: 'name',
                sortDir: 'asc',
                selectedOwnerId: null
            },
            pets: {
                items: [],
                all: [],
                search: '',
                type: 'all',
                page: 1,
                pageSize: 5,
                totalPages: 1,
                totalElements: 0,
                sortBy: 'name',
                sortDir: 'asc',
                ownerFilterId: null,
                ownerFilterName: ''
            },
            boarding: {
                items: [],
                snapshot: [],
                page: 1,
                pageSize: 5,
                totalPages: 1,
                totalElements: 0,
                keyword: '',
                status: 'all',
                type: 'all',
                ownerId: null,
                fromDate: '',
                toDate: '',
                selectedRecordId: null,
                detailCache: {}
            },
            dashboard: {
                data: null,
                recentFilter: 'all'
            },
            reports: {
                overview: null,
                revenue: [],
                year: CURRENT_YEAR,
                groupBy: 'month',
                aiSummary: ''
            },
            ui: {
                activeModal: null,
                deleteTarget: null
            },
            customer: {
                pets: {
                    items: [],
                    page: 1,
                    pageSize: 5,
                    totalPages: 1,
                    totalElements: 0,
                    search: '',
                    type: 'all'
                },
                all: [],
                totalPetsCount: 0,
                petsLoaded: false,
                boarding: {
                    active: {
                        items: [],
                        page: 1,
                        pageSize: 5,
                        totalPages: 1,
                        totalElements: 0
                    },
                    history: {
                        items: [],
                        page: 1,
                        pageSize: 5,
                        totalPages: 1,
                        totalElements: 0,
                        keyword: ''
                    },
                    loaded: false
                },
                careNotesCache: {},
                selectedRecordId: null,
                selectedPetId: null
            }
        };
    }

    var state = createInitialState();

    function isCustomerContext() {
        return Boolean(window.location && window.location.pathname && window.location.pathname.indexOf('/customer') !== -1);
    }

    function createEmptyDashboard() {
        return {
            currentBoardingCount: 0,
            checkInsToday: 0,
            checkOutsToday: 0,
            lateCheckOuts: 0,
            recentActivities: [],
            todayCareNotes: []
        };
    }

    function createEmptyReportsOverview() {
        return {
            totalRevenue: 0,
            totalBoardings: 0,
            averageLengthOfStay: 0,
            lateReturnRate: 0,
            topOwners: [],
            topPets: [],
            petDistribution: []
        };
    }

    function persistState() {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
                activePage: state.activePage,
                customerActivePage: state.customerActivePage,
                owners: {
                    search: state.owners.search,
                    pageSize: state.owners.pageSize,
                    sortBy: state.owners.sortBy,
                    sortDir: state.owners.sortDir
                },
                pets: {
                    search: state.pets.search,
                    type: state.pets.type,
                    pageSize: state.pets.pageSize,
                    sortBy: state.pets.sortBy,
                    sortDir: state.pets.sortDir,
                    ownerFilterId: state.pets.ownerFilterId,
                    ownerFilterName: state.pets.ownerFilterName
                },
                boarding: {
                    pageSize: state.boarding.pageSize,
                    keyword: state.boarding.keyword,
                    status: state.boarding.status,
                    type: state.boarding.type,
                    ownerId: state.boarding.ownerId,
                    fromDate: state.boarding.fromDate,
                    toDate: state.boarding.toDate
                },
                dashboard: {
                    recentFilter: state.dashboard.recentFilter
                },
                reports: {
                    year: state.reports.year,
                    groupBy: state.reports.groupBy
                }
            }));
        } catch (error) {
            console.warn('Unable to persist admin state.', error);
        }
    }

    function loadPersistedState() {
        var raw;
        var saved;
        var customerContext = isCustomerContext();

        try {
            raw = window.localStorage.getItem(STORAGE_KEY);
        } catch (error) {
            console.warn('Unable to read saved admin state.', error);
            return state;
        }

        if (!raw) {
            return state;
        }

        try {
            saved = JSON.parse(raw);
        } catch (error) {
            console.warn('Saved admin state is invalid JSON.', error);
            return state;
        }

        if (!customerContext) {
            state.activePage = saved.activePage || state.activePage;
        }

        state.customerActivePage = saved.customerActivePage || state.customerActivePage;
        state.owners.search = saved.owners && saved.owners.search || state.owners.search;
        state.owners.pageSize = saved.owners && saved.owners.pageSize || state.owners.pageSize;
        state.owners.sortBy = saved.owners && saved.owners.sortBy || state.owners.sortBy;
        state.owners.sortDir = saved.owners && saved.owners.sortDir || state.owners.sortDir;

        state.pets.search = saved.pets && saved.pets.search || state.pets.search;
        state.pets.type = saved.pets && saved.pets.type || state.pets.type;
        state.pets.pageSize = saved.pets && saved.pets.pageSize || state.pets.pageSize;
        state.pets.sortBy = saved.pets && saved.pets.sortBy || state.pets.sortBy;
        state.pets.sortDir = saved.pets && saved.pets.sortDir || state.pets.sortDir;
        state.pets.ownerFilterId = saved.pets && Object.prototype.hasOwnProperty.call(saved.pets, 'ownerFilterId')
            ? saved.pets.ownerFilterId
            : state.pets.ownerFilterId;
        state.pets.ownerFilterName = saved.pets && saved.pets.ownerFilterName || state.pets.ownerFilterName;

        state.boarding.pageSize = saved.boarding && saved.boarding.pageSize || state.boarding.pageSize;
        state.boarding.keyword = saved.boarding && saved.boarding.keyword || state.boarding.keyword;
        state.boarding.status = saved.boarding && saved.boarding.status || state.boarding.status;
        state.boarding.type = saved.boarding && saved.boarding.type || state.boarding.type;
        state.boarding.ownerId = saved.boarding && Object.prototype.hasOwnProperty.call(saved.boarding, 'ownerId')
            ? saved.boarding.ownerId
            : state.boarding.ownerId;
        state.boarding.fromDate = saved.boarding && saved.boarding.fromDate || state.boarding.fromDate;
        state.boarding.toDate = saved.boarding && saved.boarding.toDate || state.boarding.toDate;

        state.dashboard.recentFilter = saved.dashboard && saved.dashboard.recentFilter || state.dashboard.recentFilter;

        state.reports.year = saved.reports && saved.reports.year || state.reports.year;
        state.reports.groupBy = saved.reports && saved.reports.groupBy || state.reports.groupBy;
        state.reports.aiSummary = '';

        return state;
    }

    function sortItems(items, sortBy, sortDir) {
        var direction = sortDir === 'desc' ? -1 : 1;

        return items.slice().sort(function sortPair(left, right) {
            var leftValue = left && left[sortBy] != null ? String(left[sortBy]).toLowerCase() : '';
            var rightValue = right && right[sortBy] != null ? String(right[sortBy]).toLowerCase() : '';

            if (leftValue < rightValue) {
                return -1 * direction;
            }

            if (leftValue > rightValue) {
                return 1 * direction;
            }

            return 0;
        });
    }

    function clampPage(page, totalPages) {
        var safeTotal = Math.max(1, totalPages || 1);
        return Math.min(Math.max(1, page || 1), safeTotal);
    }

    // Metrics tính ở BE — không cần FE tính lại
    function updateReportMetrics() {
        // Intentionally empty — metrics are now computed server-side
    }

    function setActivePage(page) {
        state.activePage = page || 'dashboard';
        persistState();
    }

    function setCustomerActivePage(page) {
        state.customerActivePage = page || 'my-pets';
        persistState();

    }

    function setOwnerSearch(keyword) {
        state.owners.search = keyword || '';
        state.owners.page = 1;
        persistState();
    }

    function setOwnerPage(page) {
        state.owners.page = Math.max(1, page || 1);
        persistState();
    }

    function toggleOwnerSort(sortBy) {
        if (state.owners.sortBy === sortBy) {
            state.owners.sortDir = state.owners.sortDir === 'asc' ? 'desc' : 'asc';
        } else {
            state.owners.sortBy = sortBy;
            state.owners.sortDir = 'asc';
        }

        persistState();
    }

    function setPetSearch(keyword) {
        state.pets.search = keyword || '';
        state.pets.page = 1;
        persistState();
    }

    function setPetType(type) {
        state.pets.type = type || 'all';
        state.pets.page = 1;
        persistState();
    }

    function setPetPage(page) {
        state.pets.page = Math.max(1, page || 1);
        persistState();
    }

    function togglePetSort(sortBy) {
        if (state.pets.sortBy === sortBy) {
            state.pets.sortDir = state.pets.sortDir === 'asc' ? 'desc' : 'asc';
        } else {
            state.pets.sortBy = sortBy;
            state.pets.sortDir = 'asc';
        }

        persistState();
    }

    function setPetOwnerFilter(ownerId, ownerName) {
        state.pets.ownerFilterId = ownerId || null;
        state.pets.ownerFilterName = ownerName || '';
        state.pets.page = 1;
        persistState();
    }

    function clearPetOwnerFilter() {
        setPetOwnerFilter(null, '');
    }

    function setBoardingKeyword(keyword) {
        state.boarding.keyword = keyword || '';
        state.boarding.page = 1;
        persistState();
    }

    function setBoardingStatus(status) {
        state.boarding.status = status || 'all';
        state.boarding.page = 1;
        persistState();
    }

    function setBoardingType(type) {
        state.boarding.type = type || 'all';
        state.boarding.page = 1;
        persistState();
    }

    function setBoardingOwner(ownerId) {
        state.boarding.ownerId = ownerId || null;
        state.boarding.page = 1;
        persistState();
    }

    function setBoardingDates(fromDate, toDate) {
        state.boarding.fromDate = fromDate || '';
        state.boarding.toDate = toDate || '';
        state.boarding.page = 1;
        persistState();
    }

    function setBoardingPage(page) {
        state.boarding.page = Math.max(1, page || 1);
        persistState();
    }

    function setDashboardRecentFilter(filterName) {
        state.dashboard.recentFilter = filterName || 'all';
        persistState();
    }

    function setReportsFilters(year, groupBy) {
        state.reports.year = year || CURRENT_YEAR;
        state.reports.groupBy = groupBy || 'month';
        state.reports.aiSummary = '';
        persistState();
    }

    function setReportsAiSummary(summary) {
        state.reports.aiSummary = summary || '';
        persistState();
    }

    function getOwnerPetCountMap() {
        return state.pets.all.reduce(function countPets(map, pet) {
            var ownerId = pet.ownerId;

            if (!ownerId) {
                return map;
            }

            map[ownerId] = (map[ownerId] || 0) + 1;
            return map;
        }, {});
    }

    function getOwnersPageData() {
        return {
            items: state.owners.items,
            currentPage: state.owners.page,
            totalPages: state.owners.totalPages,
            totalElements: state.owners.totalElements
        };
    }

    function getActiveBoardingPetIds() {
        return state.boarding.snapshot
            .filter(function isActive(record) {
                return record.status === 'BOARDING';
            })
            .map(function pickPetId(record) {
                return record.petId;
            });
    }

    function getPetCurrentStatus(petId) {
        return getActiveBoardingPetIds().indexOf(petId) !== -1 ? 'BOARDING' : 'AT_HOME';
    }

    function getPetsPageData() {
        return {
            items: state.pets.items,
            currentPage: state.pets.page,
            totalPages: state.pets.totalPages,
            totalElements: state.pets.totalElements
        };
    }

    function getAvailablePetsForBoarding() {
        var activeSet = new Set(getActiveBoardingPetIds());

        return sortItems(state.pets.all.filter(function isAvailable(pet) {
            return !activeSet.has(pet.id);
        }), 'name', 'asc');
    }

    function getBoardingStatusCounts() {
        var keyword = (state.boarding.keyword || '').trim().toLowerCase();
        var type = state.boarding.type !== 'all' ? state.boarding.type : '';
        var ownerId = state.boarding.ownerId || null;
        var fromDate = state.boarding.fromDate || '';
        var toDate = state.boarding.toDate || '';

        var filteredRecords = state.boarding.snapshot.filter(function filterRecord(record) {
            if (keyword) {
                var ownerName = (record.ownerName || '').toLowerCase();
                var petName = (record.petName || '').toLowerCase();
                if (ownerName.indexOf(keyword) === -1 && petName.indexOf(keyword) === -1) {
                    return false;
                }
            }

            var pet = findPetById(record.petId);

            if (type) {
                var petType = pet ? pet.type : '';
                if (petType !== type) {
                    return false;
                }
            }

            if (ownerId) {
                var recordOwnerId = pet ? pet.ownerId : null;
                if (recordOwnerId !== ownerId) {
                    return false;
                }
            }

            if (fromDate) {
                if (record.checkInDate < fromDate) {
                    return false;
                }
            }

            if (toDate) {
                if (record.checkInDate > toDate) {
                    return false;
                }
            }

            return true;
        });

        return filteredRecords.reduce(function countByStatus(counts, record) {
            counts.all += 1;

            if (record.status === 'BOARDING') {
                counts.active += 1;
            }

            if (record.status === 'RETURNED') {
                counts.returned += 1;
            }

            return counts;
        }, {
            all: 0,
            active: 0,
            returned: 0
        });
    }

    function getDashboardRecentBoardings() {
        var data = state.dashboard.data || createEmptyDashboard();
        var items = (data.recentActivities || []).slice();

        if (state.dashboard.recentFilter === 'active') {
            items = items.filter(function isActive(record) {
                return record.status === 'BOARDING';
            });
        }

        if (state.dashboard.recentFilter === 'returned') {
            items = items.filter(function isReturned(record) {
                return record.status === 'RETURNED';
            });
        }

        return items;
    }

    function getReportOverview() {
        return state.reports.overview || createEmptyReportsOverview();
    }

    function findOwnerById(ownerId) {
        return state.owners.all.find(function matchOwner(owner) {
            return owner.id === ownerId;
        }) || state.owners.items.find(function matchOwnerPage(owner) {
            return owner.id === ownerId;
        }) || null;
    }

    function findPetById(petId) {
        return state.pets.all.find(function matchPet(pet) {
            return pet.id === petId;
        }) || state.pets.items.find(function matchPetPage(pet) {
            return pet.id === petId;
        }) || null;
    }

    function findBoardingRecordById(recordId) {
        return state.boarding.items.find(function matchCurrent(record) {
            return record.id === recordId;
        }) || state.boarding.snapshot.find(function matchSnapshot(record) {
            return record.id === recordId;
        }) || null;
    }


    async function loadOwnersPage() {
        var requestedPage = state.owners.page;
        var pageData = await AdminApi.get(AdminApi.withQuery('/owners/search/owner', {
            keyword: state.owners.search.trim(),
            sortBy: state.owners.sortBy,
            sortDir: state.owners.sortDir,
            page: requestedPage,
            size: state.owners.pageSize
        })) || {};

        if ((pageData.totalPages || 0) > 0 && requestedPage > pageData.totalPages) {
            state.owners.page = pageData.totalPages;
            return loadOwnersPage();
        }

        state.owners.items = Array.isArray(pageData.items) ? pageData.items : [];
        state.owners.totalPages = Math.max(1, pageData.totalPages || 1);
        state.owners.totalElements = pageData.totalElements || 0;
        state.owners.page = clampPage(pageData.currentPage || state.owners.page, state.owners.totalPages);
        persistState();

        return state.owners.items;
    }

    async function loadAllOwners() {
        var allOwners = await AdminApi.get('/owners/owner');
        state.owners.all = Array.isArray(allOwners) ? allOwners : [];
        return state.owners.all;
    }

    async function loadOwners() {
        var results = await Promise.all([loadOwnersPage(), loadAllOwners()]);
        return results[0];
    }

    async function loadOwnerDetail(ownerId) {
        state.owners.selectedOwnerId = ownerId;
        state.owners.detail = await AdminApi.get(`/owners/${ownerId}/owner`);
        return state.owners.detail;
    }

    async function saveOwner(payload) {
        var isEdit = Boolean(payload.id);
        var ownerBody = {
            name: payload.name,
            phone: payload.phone,
            email: payload.email || null,
            address: payload.address || null
        };
        var savedOwner = isEdit
            ? await AdminApi.put(`/owners/${payload.id}/owner`, ownerBody)
            : await AdminApi.post('/owners/owner', ownerBody);
        var ownerId = savedOwner && savedOwner.id ? savedOwner.id : payload.id;

        if (payload.createAccount) {
            try {
                await AdminApi.post('/owners/' + ownerId + '/account/owner', {
                    username: payload.username,
                    password: payload.password
                });
            } catch (error) {
                error.partialSuccess = true;
                error.partialMessage = isEdit
                    ? 'Chủ nuôi đã được cập nhật, nhưng tạo tài khoản customer thất bại.'
                    : 'Chủ nuôi đã được tạo, nhưng tạo tài khoản customer thất bại.';
                error.ownerId = ownerId;
                throw error;
            }
        }
        return savedOwner;
    }

    async function deleteOwner(ownerId) {
        await AdminApi.del('/owners/' + ownerId + '/owner');
    }


    async function loadPetsPage() {
        var requestedPage = state.pets.page;
        var pageData = await AdminApi.get(AdminApi.withQuery('/pets/admin', {
            petName: state.pets.search.trim(),
            type: state.pets.type !== 'all' ? state.pets.type : '',
            ownerId: state.pets.ownerFilterId || '',
            sortBy: "createdAt",
            sortDir: state.pets.sortDir,
            page: requestedPage,
            size: state.pets.pageSize
        })) || {};


        if ((pageData.totalPages || 0) > 0 && requestedPage > pageData.totalPages) {
            state.pets.page = pageData.totalPages;
            return loadPetsPage();
        }

        state.pets.items = Array.isArray(pageData.items) ? pageData.items : [];
        state.pets.totalPages = Math.max(1, pageData.totalPages || 1);
        state.pets.totalElements = pageData.totalElements || 0;
        state.pets.page = clampPage(pageData.currentPage || state.pets.page, state.pets.totalPages);

        if (state.pets.ownerFilterId && !findOwnerById(state.pets.ownerFilterId)) {
            clearPetOwnerFilter();
        }

        persistState();

        return state.pets.items;
    }

    async function loadAllPets() {
        var allData = await AdminApi.get(AdminApi.withQuery('/pets/admin', {page: 1, size: 1000})) || {};
        state.pets.all = Array.isArray(allData.items) ? allData.items : [];
        return state.pets.all;
    }

    async function loadPets() {
        var results = await Promise.all([loadPetsPage(), loadAllPets()]);
        return results[0];
    }


    async function savePet(payload) {
        var requestBody = {
            name: payload.name,
            type: payload.type,
            breed: payload.breed,
            age: payload.age,
            weight: payload.weight,
            imageUrl: payload.imageUrl || null,
            ownerId: payload.ownerId
        };

        if (payload.id) {
            return AdminApi.put('/pets/admin/' + payload.id + '/update', requestBody);
        }

        return AdminApi.post('/pets/admin', requestBody);
    }

    async function deletePet(petId) {
        await AdminApi.del('/pets/admin/' + petId);
    }

    async function loadBoardingPage() {
        var requestedPage = state.boarding.page;
        var pageData = await AdminApi.get(AdminApi.withQuery('/boardings/admin/search', {
            status: AdminUtils.normalizeBoardingFilter(state.boarding.status),
            keyword: state.boarding.keyword.trim(),
            type: state.boarding.type !== 'all' ? state.boarding.type : '',
            ownerId: state.boarding.ownerId || '',
            fromDate: state.boarding.fromDate,
            toDate: state.boarding.toDate,
            page: requestedPage,
            size: state.boarding.pageSize
        }));

        if ((pageData.totalPages || 0) > 0 && requestedPage > pageData.totalPages) {
            state.boarding.page = pageData.totalPages;
            return loadBoardingPage();
        }

        state.boarding.items = Array.isArray(pageData.items) ? pageData.items : [];
        state.boarding.totalPages = pageData.totalPages || 1;
        state.boarding.totalElements = pageData.totalElements || 0;
        state.boarding.page = clampPage(pageData.currentPage || state.boarding.page, state.boarding.totalPages);
        persistState();

        return pageData;
    }

    async function loadBoardingSnapshot() {
        var allRecords = [];
        var currentPage = 1;
        var totalPages = 1;
        var pageSize = 200;

        do {
            var pageData = await AdminApi.get(AdminApi.withQuery('/boardings/admin/search', {
                page: currentPage,
                size: pageSize
            }));

            allRecords = allRecords.concat(Array.isArray(pageData.items) ? pageData.items : []);
            totalPages = pageData.totalPages || 1;
            currentPage += 1;
        } while (currentPage <= totalPages);

        state.boarding.snapshot = allRecords;
        updateReportMetrics();
        return state.boarding.snapshot;
    }

    async function loadBoardingDetail(recordId, forceReload) {
        if (!forceReload && state.boarding.detailCache[recordId]) {
            return state.boarding.detailCache[recordId];
        }

        state.boarding.selectedRecordId = recordId;
        state.boarding.detailCache[recordId] = await AdminApi.get('/boardings/admin/' + recordId + '/boarding');
        return state.boarding.detailCache[recordId];
    }

    async function createBoarding(payload) {
        return AdminApi.post('/boardings/admin', {
            petId: payload.petId,
            checkInDate: payload.checkInDate,
            expectedCheckOutDate: payload.expectedCheckOutDate,
            pricePerDay: payload.pricePerDay,
            notes: payload.notes || null
        });
    }

    async function checkoutBoarding(recordId, actualCheckoutDate) {
        return AdminApi.put(AdminApi.withQuery('/boardings/admin/' + recordId + '/checkout', {
            actualCheckoutDate: actualCheckoutDate
        }));
    }

    async function previewCheckoutBoarding(recordId, actualCheckoutDate) {
        return AdminApi.get(AdminApi.withQuery('/boardings/admin/' + recordId + '/checkout-preview', {
            actualCheckoutDate: actualCheckoutDate
        }));
    }

    async function createCareNote(payload) {
        var created = await AdminApi.post('/notes/admin', {
            boardingRecordId: payload.boardingRecordId,
            note: payload.note
        });

        delete state.boarding.detailCache[payload.boardingRecordId];
        return created;
    }

    async function loadDashboard() {
        var dashboardData = await AdminApi.get('/report/dashboard');
        state.dashboard.data = dashboardData || createEmptyDashboard();
        return state.dashboard.data;
    }

    async function loadReportsOverview() {
        var overview = await AdminApi.get(AdminApi.withQuery('/report/reports/overview', {
            year: state.reports.year
        }));
        state.reports.overview = overview || createEmptyReportsOverview();
        return state.reports.overview;
    }

    async function loadReportsRevenue() {
        state.reports.revenue = await AdminApi.get(AdminApi.withQuery('/report/revenue', {
            year: state.reports.year,
            groupBy: state.reports.groupBy
        })) || [];

        return state.reports.revenue;
    }

    async function bootstrap() {
        loadPersistedState();

        var tasks = await Promise.allSettled([
            loadOwners(),
            loadPets(),
            loadDashboard(),
            loadReportsOverview(),
            loadReportsRevenue(),
            loadBoardingPage(),
            loadBoardingSnapshot()
        ]);

        var failedTask = tasks.find(function findRejected(result) {
            return result.status === 'rejected';
        });

        if (failedTask) {
            throw failedTask.reason;
        }

        return state;
    }

    /*
       CUSTOMER — 
    GET /customer/my-pets         
    GET /customer/boarding         
    GET /customer/{recordId}/note 
      */

    async function loadCustomerPets() {
        var pageData = await AdminApi.get(AdminApi.withQuery('/pets/customer/my-pets', {
            petName: state.customer.pets.search.trim(),
            type: state.customer.pets.type !== 'all' ? state.customer.pets.type : '',
            page: state.customer.pets.page,
            size: state.customer.pets.pageSize
        })) || {};

        state.customer.pets.items = Array.isArray(pageData.items) ? pageData.items : [];
        state.customer.pets.totalPages = pageData.totalPages || 1;
        state.customer.pets.totalElements = pageData.totalElements || 0;
        state.customer.petsLoaded = true;

        if (!state.customer.pets.search.trim() && state.customer.pets.type === 'all') {
            state.customer.totalPetsCount = pageData.totalElements || 0;
        }

        return state.customer.pets.items;
    }

    async function loadAllCustomerPets() {
        var pageData = await AdminApi.get(AdminApi.withQuery('/pets/customer/my-pets', {
            page: 1,
            size: 1000
        })) || {};
        state.customer.all = Array.isArray(pageData.items) ? pageData.items : [];
        return state.customer.all;
    }

    async function loadCustomerBoardings(status, page, size, keyword) {
        var pageData = await AdminApi.get(AdminApi.withQuery('/boardings/customer/boarding', {
            status: status || '',
            page: page || 1,
            size: size || 5,
            keyword: keyword || ''
        }));
        return pageData;
    }

    async function loadCustomerActivePage() {
        var requestedPage = state.customer.boarding.active.page;
        var pageData = await loadCustomerBoardings('BOARDING', requestedPage, state.customer.boarding.active.pageSize);

        if ((pageData.totalPages || 0) > 0 && requestedPage > pageData.totalPages) {
            state.customer.boarding.active.page = pageData.totalPages;
            return loadCustomerActivePage();
        }

        state.customer.boarding.active.items = Array.isArray(pageData.items) ? pageData.items : [];
        state.customer.boarding.active.totalPages = pageData.totalPages || 1;
        state.customer.boarding.active.totalElements = pageData.totalElements || 0;
        state.customer.boarding.active.page = clampPage(pageData.currentPage || state.customer.boarding.active.page, state.customer.boarding.active.totalPages);
        persistState();
        return pageData;
    }

    async function loadCustomerHistoryPage() {
        var requestedPage = state.customer.boarding.history.page;
        var pageData = await loadCustomerBoardings('RETURNED', requestedPage, state.customer.boarding.history.pageSize, state.customer.boarding.history.keyword);

        if ((pageData.totalPages || 0) > 0 && requestedPage > pageData.totalPages) {
            state.customer.boarding.history.page = pageData.totalPages;
            return loadCustomerHistoryPage();
        }

        state.customer.boarding.history.items = Array.isArray(pageData.items) ? pageData.items : [];
        state.customer.boarding.history.totalPages = pageData.totalPages || 1;
        state.customer.boarding.history.totalElements = pageData.totalElements || 0;
        state.customer.boarding.history.page = clampPage(pageData.currentPage || state.customer.boarding.history.page, state.customer.boarding.history.totalPages);
        persistState();
        return pageData;
    }

    async function loadCustomerCareNotes(recordId, forceReload) {
        if (!forceReload && state.customer.careNotesCache[recordId]) {
            return state.customer.careNotesCache[recordId];
        }

        var notes = await AdminApi.get('/notes/customer/' + recordId + '/note');
        state.customer.careNotesCache[recordId] = Array.isArray(notes) ? notes : [];
        return state.customer.careNotesCache[recordId];
    }

    function setCustomerPetType(type) {
        state.customer.pets.type = type || 'all';
        state.customer.pets.page = 1;
        persistState();
    }

    function setCustomerPetSearch(keyword) {
        state.customer.pets.search = keyword || '';
        state.customer.pets.page = 1;
        persistState();
    }

    function setCustomerPetPageNum(page) {
        state.customer.pets.page = page || 1;
        persistState();
    }

    function getCustomerPetsPageData() {
        return {
            items: state.customer.pets.items,
            currentPage: state.customer.pets.page,
            totalPages: state.customer.pets.totalPages,
            totalElements: state.customer.pets.totalElements,
            pageSize: state.customer.pets.pageSize
        };
    }

    function setCustomerHistoryKeyword(keyword) {
        state.customer.boarding.history.keyword = keyword || '';
    }

    function setCustomerActivePageNum(page) {
        state.customer.boarding.active.page = page || 1;
    }

    function setCustomerHistoryPageNum(page) {
        state.customer.boarding.history.page = page || 1;
    }

    function getFilteredCustomerPets() {
        return state.customer.pets.items;
    }

    function getCustomerActiveBoardings() {
        return state.customer.boarding.active.items;
    }

    function getCustomerHistoryBoardings() {
        return state.customer.boarding.history.items;
    }

    async function getCustomerBoardingsByPet(petId) {
        var pageData = await AdminApi.get(AdminApi.withQuery('/boardings/customer/boarding', {
            page: 1,
            size: 1000
        }));
        var items = Array.isArray(pageData.items) ? pageData.items : [];
        return items.filter(function matchPet(record) {
            return record.petId === petId;
        });
    }

    function getCustomerOverviewStats() {
        return {
            totalPets: state.customer.totalPetsCount || 0,
            activeBoardingCount: state.customer.boarding.active.totalElements || 0,
            totalStays: (state.customer.boarding.active.totalElements || 0) + (state.customer.boarding.history.totalElements || 0)
        };
    }

    function findCustomerPetById(petId) {
        return (state.customer.all || []).find(function matchPet(pet) {
            return pet.id === petId;
        }) || null;
    }

    function findCustomerBoardingById(recordId) {
        var found = state.customer.boarding.active.items.find(function matchRecord(record) {
            return record.id === recordId;
        });
        if (found) return found;

        return state.customer.boarding.history.items.find(function matchRecord(record) {
            return record.id === recordId;
        }) || null;
    }

    async function bootstrapCustomer() {
        var tasks = await Promise.allSettled([
            loadCustomerPets(),
            loadAllCustomerPets(),
            loadCustomerActivePage(),
            loadCustomerHistoryPage()
        ]);

        if (tasks[0].status === 'rejected') {
            throw tasks[0].reason;
        }

        if (tasks[2].status === 'rejected' || tasks[3].status === 'rejected') {
            console.warn('Some customer boarding data could not be loaded.', tasks[2].status === 'rejected' ? tasks[2].reason : tasks[3].reason);
        }

        state.customer.boarding.loaded = true;

        var activePrefetch = getCustomerActiveBoardings().map(function prefetch(record) {
            return loadCustomerCareNotes(record.id);
        });
        await Promise.allSettled(activePrefetch);

        return state;
    }

    window.AdminStore = {
        state: state,
        createEmptyDashboard: createEmptyDashboard,
        persistState: persistState,
        loadPersistedState: loadPersistedState,
        bootstrap: bootstrap,
        loadOwners: loadOwners,
        loadOwnersPage: loadOwnersPage,
        loadOwnerDetail: loadOwnerDetail,
        saveOwner: saveOwner,
        deleteOwner: deleteOwner,
        loadPets: loadPets,
        loadPetsPage: loadPetsPage,
        savePet: savePet,
        deletePet: deletePet,
        loadBoardingPage: loadBoardingPage,
        loadBoardingSnapshot: loadBoardingSnapshot,
        loadBoardingDetail: loadBoardingDetail,
        createBoarding: createBoarding,
        previewCheckoutBoarding: previewCheckoutBoarding,
        checkoutBoarding: checkoutBoarding,
        createCareNote: createCareNote,
        loadDashboard: loadDashboard,
        loadReportsOverview: loadReportsOverview,
        loadReportsRevenue: loadReportsRevenue,
        setActivePage: setActivePage,
        setOwnerSearch: setOwnerSearch,
        setOwnerPage: setOwnerPage,
        toggleOwnerSort: toggleOwnerSort,
        setPetSearch: setPetSearch,
        setPetType: setPetType,
        setPetPage: setPetPage,
        togglePetSort: togglePetSort,
        setPetOwnerFilter: setPetOwnerFilter,
        clearPetOwnerFilter: clearPetOwnerFilter,
        setBoardingKeyword: setBoardingKeyword,
        setBoardingStatus: setBoardingStatus,
        setBoardingType: setBoardingType,
        setBoardingOwner: setBoardingOwner,
        setBoardingDates: setBoardingDates,
        setBoardingPage: setBoardingPage,
        setDashboardRecentFilter: setDashboardRecentFilter,
        setReportsFilters: setReportsFilters,
        setReportsAiSummary: setReportsAiSummary,
        getOwnerPetCountMap: getOwnerPetCountMap,
        getOwnersPageData: getOwnersPageData,
        getPetsPageData: getPetsPageData,
        getAvailablePetsForBoarding: getAvailablePetsForBoarding,
        getPetCurrentStatus: getPetCurrentStatus,
        getActiveBoardingPetIds: getActiveBoardingPetIds,
        getBoardingStatusCounts: getBoardingStatusCounts,
        getDashboardRecentBoardings: getDashboardRecentBoardings,
        getReportOverview: getReportOverview,
        findOwnerById: findOwnerById,
        findPetById: findPetById,
        findBoardingRecordById: findBoardingRecordById,
        updateReportMetrics: updateReportMetrics,

        // Customer
        bootstrapCustomer: bootstrapCustomer,
        loadCustomerPets: loadCustomerPets,
        loadCustomerActivePage: loadCustomerActivePage,
        loadCustomerHistoryPage: loadCustomerHistoryPage,
        loadCustomerCareNotes: loadCustomerCareNotes,
        setCustomerPetType: setCustomerPetType,
        setCustomerPetSearch: setCustomerPetSearch,
        setCustomerPetPageNum: setCustomerPetPageNum,
        setCustomerHistoryKeyword: setCustomerHistoryKeyword,
        setCustomerActivePageNum: setCustomerActivePageNum,
        setCustomerHistoryPageNum: setCustomerHistoryPageNum,
        getFilteredCustomerPets: getFilteredCustomerPets,
        getCustomerPetsPageData: getCustomerPetsPageData,
        getCustomerActiveBoardings: getCustomerActiveBoardings,
        getCustomerHistoryBoardings: getCustomerHistoryBoardings,
        getCustomerBoardingsByPet: getCustomerBoardingsByPet,
        getCustomerOverviewStats: getCustomerOverviewStats,
        findCustomerPetById: findCustomerPetById,
        findCustomerBoardingById: findCustomerBoardingById,
        setCustomerActivePage: setCustomerActivePage
    };
}(window));
