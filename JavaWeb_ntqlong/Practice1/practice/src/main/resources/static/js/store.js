/* ── STORAGE KEY ── */
import {api} from "./api";

const API_BASE_URL = 'http://localhost:8086/';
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
const data = {

    email: loginForm.email.value,
    password: loginForm.password.value

};
async function fetchPlant() {
    try {
        const response = await api("/login", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error("Failed to fetch Plant");
        const result = await response.json();
        if (result.status === 200 && Array.isArray(result.data)) {
            state.plants = result.data.map(dto => ({
                id: dto.id,
                name: dto.name,
                category: mapCategoryFromDB(dto.categoryName|| dto.categoryId),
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
        if(typeof error === 'function'){
             showToast("Error fetching plants...", error);
        }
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
        state.plants = DEFAULT_PLANTS.map(p => ({...p}));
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

/* 
   FILTER / SORT / PAGINATE LOGIC
   */
function applyFilters(renderOptions = {}) {
    const q = state.search.toLowerCase().trim();
    const cat = state.category;

    let result = state.plants.filter(p => {
        const matchCat = cat === 'all' || p.category === cat;
        const matchQ = !q
            || p.name.toLowerCase().includes(q)
            || categoryLabel(p.category).toLowerCase().includes(q);

        let matchDate = true;
        if (state.dateFrom && p.datePlanted < state.dateFrom) matchDate = false;
        if (state.dateTo && p.datePlanted > state.dateTo) matchDate = false;

        let matchPrice = true;
        if (state.priceMin) {
            const minVal = parseCurrencyInput(state.priceMin);
            if (p.price < minVal) matchPrice = false;
        }
        if (state.priceMax) {
            const maxVal = parseCurrencyInput(state.priceMax);
            if (p.price > maxVal) matchPrice = false;
        }
        return matchCat && matchQ && matchDate && matchPrice;

    });


    // sort
    result = sortPlants(result, state.sort);
    state.filtered = result;

    // clamp page
    const totalPages = Math.max(1, Math.ceil(state.filtered.length / state.pageSize));
    if (state.currentPage > totalPages) state.currentPage = totalPages;

    saveToStorage();
    renderAllWithFeedback(renderOptions);
}

function sortPlants(arr, mode) {
    return [...arr].sort((a, b) => {
        switch (mode) {
            case 'name-az':
                return a.name.localeCompare(b.name, 'vi');
            case 'name-za':
                return b.name.localeCompare(a.name, 'vi');
            case 'price-asc':
                return a.price - b.price;
            case 'price-desc':
                return b.price - a.price;
            case 'date-new':
                return new Date(b.datePlanted) - new Date(a.datePlanted);
            case 'date-old':
                return new Date(a.datePlanted) - new Date(b.datePlanted);
            default:
                return 0;
        }
    });
}

function currentPageItems() {
    const start = (state.currentPage - 1) * state.pageSize;
    return state.filtered.slice(start, start + state.pageSize);
}
