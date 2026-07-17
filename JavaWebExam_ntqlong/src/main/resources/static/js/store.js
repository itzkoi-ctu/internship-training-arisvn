(function initAdminStore(window) {
    'use strict';

    var AdminApi = window.AdminApi;
    var AdminUtils = window.AdminUtils || {};

    var STORAGE_KEY = 'pawstay-admin-state';
    var CURRENT_YEAR = new Date().getFullYear();

    function createInitialState() {
        return {
            activePage: 'dashboard',
            owners: {
                items: [],
                detail: null,
                search: '',
                page: 1,
                pageSize: 5,
                sortBy: 'name',
                sortDir: 'asc',
                selectedOwnerId: null
            },
            pets: {
                items: [],
                search: '',
                type: 'all',
                page: 1,
                pageSize: 5,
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
                fromDate: '',
                toDate: '',
                selectedRecordId: null,
                detailCache: {}
            },
            dashboard: {
                overview: null,
                revenue: [],
                revenueYear: CURRENT_YEAR,
                recentFilter: 'all'
            },
            reports: {
                overview: null,
                revenue: [],
                year: CURRENT_YEAR,
                groupBy: 'month',
                metrics: {
                    totalRecords: 0,
                    lateReturns: 0,
                    totalRevenue: 0
                }
            },
            ui: {
                activeModal: null,
                deleteTarget: null
            }
        };
    }

    var state = createInitialState();

    function createEmptyOverview() {
        return {
            totalOwners: 0,
            totalPets: 0,
            currentBoardingCount: 0,
            totalRevenue: 0,
            totalCareNotes: 0,
            topPet: null,
            petDistribution: []
        };
    }

    function persistState() {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
                activePage: state.activePage,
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
                    fromDate: state.boarding.fromDate,
                    toDate: state.boarding.toDate
                },
                dashboard: {
                    recentFilter: state.dashboard.recentFilter,
                    revenueYear: state.dashboard.revenueYear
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

        state.activePage = saved.activePage || state.activePage;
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
        state.boarding.fromDate = saved.boarding && saved.boarding.fromDate || state.boarding.fromDate;
        state.boarding.toDate = saved.boarding && saved.boarding.toDate || state.boarding.toDate;

        state.dashboard.recentFilter = saved.dashboard && saved.dashboard.recentFilter || state.dashboard.recentFilter;
        state.dashboard.revenueYear = saved.dashboard && saved.dashboard.revenueYear || state.dashboard.revenueYear;

        state.reports.year = saved.reports && saved.reports.year || state.reports.year;
        state.reports.groupBy = saved.reports && saved.reports.groupBy || state.reports.groupBy;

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

    function updateReportMetrics() {
        var selectedYear = state.reports.year;
        var recordsInYear = state.boarding.snapshot.filter(function filterByYear(record) {
            
            var sourceDate = AdminUtils.toDate(record.actualCheckOut || record.checkInDate);
            console.log(sourceDate)
            return sourceDate && sourceDate.getFullYear() === selectedYear;
        });

        state.reports.metrics = {
            totalRecords: recordsInYear.length,
            lateReturns: recordsInYear.filter(AdminUtils.isReturnedLate).length,
            totalRevenue: state.reports.revenue.reduce(function sumRevenue(total, item) {
                return total + AdminUtils.asNumber(item.revenue, 0);
            }, 0)
        };
    }

    function setActivePage(page) {
        state.activePage = page || 'dashboard';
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
        updateReportMetrics();
        persistState();
    }

    function getOwnerPetCountMap() {
        return state.pets.items.reduce(function countPets(map, pet) {
            var ownerId = pet.ownerId;

            if (!ownerId) {
                return map;
            }

            map[ownerId] = (map[ownerId] || 0) + 1;
            return map;
        }, {});
    }

    function getFilteredOwners() {
        return sortItems(state.owners.items, state.owners.sortBy, state.owners.sortDir);
    }

    function getOwnersPageData() {
        var items = getFilteredOwners();
        var totalPages = Math.max(1, Math.ceil(items.length / state.owners.pageSize));
        var currentPage = clampPage(state.owners.page, totalPages);
        var start = (currentPage - 1) * state.owners.pageSize;

        state.owners.page = currentPage;

        return {
            items: items.slice(start, start + state.owners.pageSize),
            currentPage: currentPage,
            totalPages: totalPages,
            totalElements: items.length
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

    function getFilteredPets() {
        var items = state.pets.items.slice();
        var keyword = state.pets.search.trim().toLowerCase();

        if (state.pets.ownerFilterId) {
            items = items.filter(function matchOwner(pet) {
                return pet.ownerId === state.pets.ownerFilterId;
            });
        }

        if (state.pets.type !== 'all') {
            items = items.filter(function matchType(pet) {
                return pet.type === state.pets.type;
            });
        }

        if (keyword) {
            items = items.filter(function matchKeyword(pet) {
                var searchable = [
                    pet.name,
                    pet.breed,
                    pet.ownerName,
                    pet.type
                ].filter(Boolean).join(' ').toLowerCase();

                return searchable.indexOf(keyword) !== -1;
            });
        }

        return sortItems(items, state.pets.sortBy, state.pets.sortDir);
    }

    function getPetsPageData() {
        var items = getFilteredPets();
        var totalPages = Math.max(1, Math.ceil(items.length / state.pets.pageSize));
        var currentPage = clampPage(state.pets.page, totalPages);
        var start = (currentPage - 1) * state.pets.pageSize;

        state.pets.page = currentPage;

        return {
            items: items.slice(start, start + state.pets.pageSize),
            currentPage: currentPage,
            totalPages: totalPages,
            totalElements: items.length
        };
    }

    function getAvailablePetsForBoarding() {
        var activeSet = new Set(getActiveBoardingPetIds());

        return sortItems(state.pets.items.filter(function isAvailable(pet) {
            return !activeSet.has(pet.id);
        }), 'name', 'asc');
    }

    function getBoardingStatusCounts() {
        return state.boarding.snapshot.reduce(function countByStatus(counts, record) {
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
        var items = state.boarding.snapshot.slice();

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

        items.sort(function sortByCreated(left, right) {
            var leftDate = new Date(left.createdAt || left.checkInDate || 0).getTime();
            var rightDate = new Date(right.createdAt || right.checkInDate || 0).getTime();
            return rightDate - leftDate;
        });

        return items.slice(0, 5);
    }

    function getReportOverview() {
        return state.reports.overview || createEmptyOverview();
    }

    function findOwnerById(ownerId) {
        return state.owners.items.find(function matchOwner(owner) {
            return owner.id === ownerId;
        }) || null;
    }

    function findPetById(petId) {
        return state.pets.items.find(function matchPet(pet) {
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

    async function loadOwners() {
        var endpoint = state.owners.search.trim()
            ? AdminApi.withQuery('/owners/search/owner', { keyword: state.owners.search.trim() })
            : '/owners/owner';
        var owners = await AdminApi.get(endpoint);

        state.owners.items = Array.isArray(owners) ? owners : [];
        state.owners.page = clampPage(state.owners.page, Math.ceil(Math.max(1, state.owners.items.length) / state.owners.pageSize));
        persistState();

        return state.owners.items;
    }

    async function loadOwnerDetail(ownerId) {
        state.owners.selectedOwnerId = ownerId;
        state.owners.detail = await AdminApi.get('/owners/owner' + ownerId);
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
            ? await AdminApi.put('/owners/owner' + payload.id, ownerBody)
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
                    ? 'Chu nuoi da duoc cap nhat, nhung tao tai khoan customer that bai.'
                    : 'Chu nuoi da duoc tao, nhung tao tai khoan customer that bai.';
                error.ownerId = ownerId;
                throw error;
            }
        }

        return savedOwner;
    }

    async function deleteOwner(ownerId) {
        await AdminApi.del('/owners/owner/owner' + ownerId);
    }

    async function loadPets() {
        var pets = await AdminApi.get('/pets/admin');

        state.pets.items = Array.isArray(pets) ? pets : [];

        if (state.pets.ownerFilterId && !findOwnerById(state.pets.ownerFilterId)) {
            clearPetOwnerFilter();
        }

        state.pets.page = clampPage(state.pets.page, Math.ceil(Math.max(1, state.pets.items.length) / state.pets.pageSize));
        persistState();

        return state.pets.items;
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

    async function createCareNote(payload) {
        var created = await AdminApi.post('/notes/admin', {
            boardingRecordId: payload.boardingRecordId,
            note: payload.note
        });

        delete state.boarding.detailCache[payload.boardingRecordId];
        return created;
    }

    async function loadOverview() {
        var overview = await AdminApi.get('/report/overview');
        var normalized = overview || createEmptyOverview();

        state.dashboard.overview = normalized;
        state.reports.overview = normalized;

        return normalized;
    }

    async function loadDashboardRevenue() {
        state.dashboard.revenue = await AdminApi.get(AdminApi.withQuery('/report/revenue', {
            year: state.dashboard.revenueYear,
            groupBy: 'month'
        })) || [];

        return state.dashboard.revenue;
    }

    async function loadReportsRevenue() {
        state.reports.revenue = await AdminApi.get(AdminApi.withQuery('/report/revenue', {
            year: state.reports.year,
            groupBy: state.reports.groupBy
        })) || [];
        updateReportMetrics();

        return state.reports.revenue;
    }

    async function bootstrap() {
        loadPersistedState();

        var tasks = await Promise.allSettled([
            loadOwners(),
            loadPets(),
            loadOverview(),
            loadDashboardRevenue(),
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

    window.AdminStore = {
        state: state,
        createEmptyOverview: createEmptyOverview,
        persistState: persistState,
        loadPersistedState: loadPersistedState,
        bootstrap: bootstrap,
        loadOwners: loadOwners,
        loadOwnerDetail: loadOwnerDetail,
        saveOwner: saveOwner,
        deleteOwner: deleteOwner,
        loadPets: loadPets,
        savePet: savePet,
        deletePet: deletePet,
        loadBoardingPage: loadBoardingPage,
        loadBoardingSnapshot: loadBoardingSnapshot,
        loadBoardingDetail: loadBoardingDetail,
        createBoarding: createBoarding,
        checkoutBoarding: checkoutBoarding,
        createCareNote: createCareNote,
        loadOverview: loadOverview,
        loadDashboardRevenue: loadDashboardRevenue,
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
        setBoardingDates: setBoardingDates,
        setBoardingPage: setBoardingPage,
        setDashboardRecentFilter: setDashboardRecentFilter,
        setReportsFilters: setReportsFilters,
        getOwnerPetCountMap: getOwnerPetCountMap,
        getOwnersPageData: getOwnersPageData,
        getFilteredPets: getFilteredPets,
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
        updateReportMetrics: updateReportMetrics
    };
}(window));
