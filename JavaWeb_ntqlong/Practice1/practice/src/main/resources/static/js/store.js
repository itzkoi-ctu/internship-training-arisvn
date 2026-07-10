/* ── STORAGE KEY ── */
const BASE_URL = 'http://localhost:8086/api';
const STORAGE_KEY = 'plantManager_ui_prefs_v1';
const loginForm = document.getElementById("loginForm");

/* 
   STATE
 */
const state = {
    plants: [],
    filtered: [],
    currentPage: 1,
    pageSize: 5,
    totalPages: 1,
    totalElements: 5,
    viewMode: 'table',
    search: '',
    category: 'all',     // 'all' | 'indoor' | 'outdoor' | 'fruit'
    sort: 'name-az',
    editingName: null,
    deletingName: null,
    nextId: null,
    dateFrom: '',
    dateTo: '',
    priceMin: '',
    priceMax: '',
    stat: {
        totalPlants: 0,
        categoryDistribution: [],
        newestPlant: null
    },
    isAdmin: false,
    username: '',
    categories: [],
    cartData: {
        items: [],
        totalItem: 0,
        totalPrice: 0
    }



};

/*
FETCH FROM API
 */



async function fetchCart() {
    try {
        const response = await api(`${BASE_URL}/carts`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json()'
            }
        })

        if (response.ok) {
            const result = await response.json();
            state.cartData = result.data || {
                items: [],
                totalItem: 0,
                totalPrice: 0
            }

            if (typeof renderCartBadge === 'function') renderCartBadge();
            if (typeof renderCartModal === 'function') renderCartModal();
        }
    } catch (error) {
        showToast("Lỗi khi lấy giỏ hàng " + error.message,'error')
    }
    
}

async function fetchStat() {
    try {
        const response = await api(`${BASE_URL}/plants/stats`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) throw new Error("Failed to fetch Plant stats");

        const result = await response.json();
        if (result.status === 200 && result.data) {
            state.stat.totalPlants = result.data.totalPlants || 0;
            state.stat.newestPlant = result.data.newestPlant || null;
            state.stat.categoryDistribution = result.data.categoryDistribution || [];
            if (typeof renderStats === 'function') renderStats();
            if (typeof renderChart === 'function') renderChart();
        }
    } catch (error) {
        showToast("Lỗi khi lấy dữ liệu thống kê " + error.message, 'error');
    }
}

async function fetchPlant() {
    try {
        const response = await api("/plants", {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json()',
            },
        });
        if (!response.ok) throw new Error("Failed to fetch Plant");
        const result = await response.json();
        if (result.status === 200 && Array.isArray(result.data)) {
            state.plants = result.data.map(dto => ({
                id: dto.id,
                name: dto.name,
                category: mapCategoryFromDB(dto.categoryCode || dto.categoryId),
                price: dto.price,
                plantedDate: dto.plantedDate,
                quantity: dto.quantity,
                description: dto.description,
                image: dto.imageUrl

            }));
        } else {
            state.plants = []
        }
    } catch (error) {
        state.plants = []
        if (typeof error === 'function') {
            showToast("Error fetching plants...", error);
        }
    }
}

async function fetchCategories() {
    try {
        const response = await api(`${BASE_URL}/categories/all`, {
            method: 'GET',
            headers: {
                'Content-Type': 'applition/json()'
            }
        })
        const result = await response.json();


        if (result.status === 200 && result.data) {
            state.categories = result.data;
        }
    } catch (error) {
        showToast("Lỗi khi lấy danh sách Category:", error);
        state.categories = [];
    }

}
function mapCategoryFromDB(dbCategory) {

    if (dbCategory === 1 || dbCategory === 'INDOOR') return 'indoor';
    if (dbCategory === 2 || dbCategory === 'OUTDOOR') return 'outdoor';
    if (dbCategory === 3 || dbCategory === 'FRUIT') return 'fruit';
    return 'indoor';
}


/*
   LOCAL STORAGE
  */
function loadFromStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const data = JSON.parse(raw);
            state.plants = data.plants || [];
            state.nextId = data.nextId || (maxId(state.plants) + 1);
            if (data.viewMode) state.viewMode = data.viewMode;
            if (data.search !== undefined) state.search = data.search;
            if (data.category) state.category = data.category;
            if (data.sort) state.sort = data.sort;
            if (data.currentPage) state.currentPage = data.currentPage;
            if (data.dateFrom !== undefined) state.dateFrom = data.dateFrom;
            if (data.dateTo !== undefined) state.dateTo = data.dateTo;

            if (data.priceMin !== undefined) state.priceMin = data.priceMin;
            if (data.priceMax !== undefined) state.priceMax = data.priceMax;
        }
    } catch {
        state.plants = DEFAULT_PLANTS.map(p => ({ ...p }));
        state.nextId = maxId(state.plants) + 1;
    }
}

function saveToStorage() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            plants: state.plants,
            nextId: state.nextId,
            viewMode: state.viewMode,
            search: state.search,
            category: state.category,
            sort: state.sort,
            currentPage: state.currentPage,
            dateFrom: state.dateFrom,
            dateTo: state.dateTo,
            priceMin: state.priceMin,
            priceMax: state.priceMax
        }));
    } catch (e) {
        console.warn('localStorage không khả dụng:', e);
    }
}

function maxId(arr) {
    return arr.reduce((m, p) => Math.max(m, p.id || 0), 0);
}

async function applyFilters(renderOptions = {}) {
    await fetchFilterPlants();





    saveToStorage();

    renderAllWithFeedback(renderOptions);
}
async function fetchFilterPlants() {
    const params = new URLSearchParams();
    if (state.search)
        params.append("keyword", state.search)
    if (state.category != "all")
        params.append("categoryCode", state.category);

    if (state.priceMin) params.append("minPrice", parseCurrencyInput(state.priceMin));
    if (state.priceMax) params.append("maxPrice", parseCurrencyInput(state.priceMax));
    if (state.dateFrom) params.append("fromDate", state.dateFrom);
    if (state.dateTo) params.append("toDate", state.dateTo);
    const map = {
        "name-az": ["name", "asc"],
        "name-za": ["name", "desc"],
        "price-asc": ["price", "asc"],
        "price-desc": ["price", "desc"],
        "date-new": ["datePlanted", "desc"],
        "date-old": ["datePlanted", "asc"]
    };
    const [sortBy, order] = map[state.sort] || ["name", "asc"];
    params.append("sortBy", sortBy);
    params.append("order", order);
    params.append("limit", state.pageSize);
    params.append("page", state.currentPage);
    try {

        const response = await api(`${BASE_URL}/plants/filtered?${params}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        const result = await response.json();
        if (result.status === 200 && Array.isArray(result.data.items)) {
            const items = result.data.items || []
            state.filtered = items.map(dto => ({
                id: dto.id,
                name: dto.name,
                category: mapCategoryFromDB(dto.categoryCode || dto.categoryId),
                price: dto.price,
                quantity: dto.quantity,
                plantedDate: dto.plantedDate,
                description: dto.description,
                image: dto.imageUrl
            }));
            state.totalPages = result.data.totalPages || 1;
            state.totalElements = result.data.totalElements || items.length;
        } else {

            state.filtered = [];
            totalPages = 1;
            totalElements = 0;
        }
    } catch (error) {
        showToast("Fail to search from server.", error)
        state.filtered = [];
        state.totalPages = 1;
        state.totalElements = 0;
    }


}
function currentPageItems() {
    return state.filtered;
}


async function sortPlants(arr, mode) {
    const map = {
        "name-az": ["name", "asc"],
        "name-za": ["name", "desc"],
        "price-asc": ["price", "asc"],
        "price-desc": ["price", "desc"],
        "date-new": ["datePlanted", "desc"],
        "date-old": ["datePlanted", "asc"]
    };

    const [by, order] = map[state.sort];
    try {
        const response = await api(`/plants/sort?by=${by}&order=${order}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        const result = await response.json();
        if (result.status === 200 && Array.isArray(result.data)) {
            state.filtered = result.data.map(dto => ({
                id: dto.id,
                name: dto.name,
                category: mapCategoryFromDB(dto.categoryCode || dto.categoryId),
                price: dto.price,
                plantedDate: dto.plantedDate,
                quantity: dto.quantity,
                description: dto.description,
                image: dto.imageUrl
            }))
        } else {
            state.filtered = [];
        }
    } catch (error) {
        showToast("Fail to search from server.", error)
        state.filtered = []
    }




}


