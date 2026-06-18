const LS_KEY = "animalExplorer_animals";
const LS_SETTINGS_KEY = "animalExplorer_settings";

export const state = {
  animals: [],         
  filtered: [],         
  searchQuery: "",
  activeTypes: [],      
  activeHabitats: [],
  activeDiets: [], 
  activeAges: [],
  sortDir: "asc",
  currentPage: 1,
  perPage: 10,
  editingId: null,     
  deletingId: null,
  currentDetailId: null
};

export function loadFromLS() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) { /* ignore */ }
  return null;
}

export function saveToLS() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state.animals));
  } catch (e) { /* ignore */ }
}

export function loadSettingsFromLS() {
  try {
    const raw = localStorage.getItem(LS_SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed) {
        state.activeTypes = parsed.activeTypes || [];
        state.activeHabitats = parsed.activeHabitats || [];
        state.activeDiets = parsed.activeDiets || [];
        state.activeAges = parsed.activeAges || [];
        state.sortDir = parsed.sortDir || "asc";
        state.searchQuery = parsed.searchQuery || "";
        state.perPage = parsed.perPage || 10
      }
    }
  } catch (e) { /* ignore */ }
}

export function saveSettingsToLS() {
  try {
    const settings = {
      activeTypes: state.activeTypes,
      activeHabitats: state.activeHabitats,
      activeDiets: state.activeDiets,
      activeAges: state.activeAges,
      sortDir: state.sortDir,
      searchQuery: state.searchQuery,
      perPage: state.perPage
    };
    localStorage.setItem(LS_SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) { /* ignore */ }
}