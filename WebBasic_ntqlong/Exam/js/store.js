/* ── STORAGE KEY ── */
const STORAGE_KEY = 'plantManager_plants_v1';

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
};

/* 
   LOCAL STORAGE
  */
function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      state.plants = data.plants || [];
      state.nextId  = data.nextId  || (maxId(state.plants) + 1);
      if (data.viewMode) state.viewMode = data.viewMode;
      if (data.search !== undefined) state.search = data.search;
      if (data.category) state.category = data.category;
      if (data.sort) state.sort = data.sort;
      if (data.currentPage) state.currentPage = data.currentPage;
    } else {
      state.plants = DEFAULT_PLANTS.map(p => ({ ...p }));
      state.nextId = maxId(state.plants) + 1;
      saveToStorage();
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
      currentPage: state.currentPage
    }));
  } catch (e) {
    console.warn('localStorage không khả dụng:', e);
  }
}

function maxId(arr) {
  return arr.reduce((m, p) => Math.max(m, p.id || 0), 0);
}