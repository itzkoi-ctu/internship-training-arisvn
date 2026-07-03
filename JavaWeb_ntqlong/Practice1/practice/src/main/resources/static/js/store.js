/* ── STORAGE KEY ── */
const BASE_URL = 'http://localhost:8086';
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
    viewMode: 'table',
    search: '',
    category: 'all',     // 'all' | 'indoor' | 'outdoor' | 'fruit'
    sort: 'name-az',
    editingId: null,
    deletingId: null,
    nextId: null,
    dateFrom: '',
    dateTo: '',
    priceMin: '',
    priceMax: ''
};

/*
FETCH FROM API
 */


async function fetchPlant() {
    try {
        const response = await api("/api/plants", {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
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
                description: dto.description,
                image: dto.imageUrl

            }));
        } else {
            state.plants = []
        }
    } catch (error) {
        console.log(error);
        state.plants = []
        if (typeof error === 'function') {
            showToast("Error fetching plants...", error);
        }
    }
}
function mapCategoryFromDB(dbCategory) {
    console.log(dbCategory)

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
    await fetchSearch();

    state.filtered = state.filtered.filter(p => {
        let matchDate = true;
        if (state.dateFrom && p.plantedDate < state.dateFrom) matchDate = false;
        if (state.dateTo && p.plantedDate > state.dateTo) matchDate = false;

        let matchPrice = true;
        if (state.priceMin) {
            const minVal = parseCurrencyInput(state.priceMin);
            if (p.price < minVal) matchPrice = false;
        }
        if (state.priceMax) {
            const maxVal = parseCurrencyInput(state.priceMax);
            if (p.price > maxVal) matchPrice = false;
        }
        return matchDate && matchPrice;
    });

    const totalPages = Math.max(1, Math.ceil(state.filtered.length / state.pageSize));
    if (state.currentPage > totalPages) state.currentPage = totalPages;

    saveToStorage();
    
    renderAllWithFeedback(renderOptions);
}
async function fetchSearch() {
    const params = new URLSearchParams();
    if (state.search)
        params.append("keyword", state.search)
    if (state.category != "all")
        params.append("categoryCode", state.category);
    try {
        console.log("CATEGORY: "+ state.category)
        console.log("KEY: "+ state.search)
        const response = await api(`/api/plants/search?${params}`,{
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
                description: dto.description,
                image: dto.imageUrl
            }))
        }else {
            state.filtered = [];
        }
    }catch ( error){
        showToast("Fail to search from server.", error)
        state.filtered = []
    }
    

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
        const response = await api(`/api/plants/sort?by=${by}&order=${order}`, {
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
                description: dto.description,
                image: dto.imageUrl
            }))
        }else {
            state.filtered = [];
        }
    }catch ( error){
        showToast("Fail to search from server.", error)
        state.filtered = []
    }
    
}

function currentPageItems() {
    const start = (state.currentPage - 1) * state.pageSize;
    return state.filtered.slice(start, start + state.pageSize);
}
