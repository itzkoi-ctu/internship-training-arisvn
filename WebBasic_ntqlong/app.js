import {DEFAULT_ANIMALS}  from "./data/initialData.js";
const LS_KEY = "animalExplorer_animals";
const LS_SETTINGS_KEY = "animalExplorer_settings";
const state = {
  animals: [],         
  filtered: [],         
  searchQuery: "",
  activeTypes: [],      
  activeHabitats: [],
  activeDiets: [], 
  sortDir: "asc",
  currentPage: 1,
  perPage: 10,
  editingId: null,     
  deletingId: null,
  currentDetailId: null
};

/* ──────────────────────────────────────────
   3. LOCAL STORAGE
────────────────────────────────────────── */
function loadFromLS() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) { /* ignore */ }
  return null;
}

function saveToLS() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state.animals));
  } catch (e) { /* quota exceeded — ignore silently */ }
}

function generateId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}
function loadSettingsFromLS() {
  try {
    const raw = localStorage.getItem(LS_SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed) {
        state.activeTypes = parsed.activeTypes || [];
        state.activeHabitats = parsed.activeHabitats || [];
        state.activeDiets = parsed.activeDiets || [];
        state.sortDir = parsed.sortDir || "asc";
        state.searchQuery = parsed.searchQuery || "";
      }
    }
  } catch (e) { /* ignore */ }
}

function saveSettingsToLS() {
  try {
    const settings = {
      activeTypes: state.activeTypes,
      activeHabitats: state.activeHabitats,
      activeDiets: state.activeDiets,
      sortDir: state.sortDir,
      searchQuery: state.searchQuery
    };
    localStorage.setItem(LS_SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) { /* ignore */ }
}

function syncUIWithState() {
  // Phục hồi ô Search
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.value = state.searchQuery;
    document.getElementById("searchClear").style.display = state.searchQuery ? "block" : "none";
  }

  // Phục hồi các Chip
  const syncChips = (containerId, activeArray) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    // Tắt hết active
    container.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    
    // Nếu mảng rỗng -> Bật nút All
    if (activeArray.length === 0) {
      const allChip = container.querySelector('.chip[data-value="all"]');
      if (allChip) allChip.classList.add("active");
    } else {
      // Nếu có dữ liệu -> Bật sáng các nút tương ứng
      activeArray.forEach(val => {
        const chip = container.querySelector(`.chip[data-value="${val}"]`);
        if (chip) chip.classList.add("active");
      });
    }
  };

  syncChips("typeFilters", state.activeTypes);
  syncChips("habitatFilters", state.activeHabitats);
  syncChips("dietFilters", state.activeDiets);

  // Phục hồi nút Sort
  const sortBtn = document.getElementById("sortBtn");
  if (sortBtn) {
    sortBtn.setAttribute("data-dir", state.sortDir);
    sortBtn.querySelector(".sort-arrow").textContent = state.sortDir === "asc" ? "↑" : "↓";
    sortBtn.classList.toggle("active", state.sortDir === "desc");
  }
}
/* ──────────────────────────────────────────
   4. INIT
────────────────────────────────────────── */
/* ──────────────────────────────────────────
   4. INIT
────────────────────────────────────────── */
function init() {
  state.animals = JSON.parse(JSON.stringify(DEFAULT_ANIMALS));
  
  // 1. Đọc Settings từ LocalStorage
  loadSettingsFromLS();
  
  // 2. Cập nhật giao diện theo Settings
  syncUIWithState();

  applyFilters();
  renderAll();
  bindEvents();
}

/* ──────────────────────────────────────────
   5. FILTERING & SORTING (Restored Function)
────────────────────────────────────────── */
function applyFilters() {
  const q = state.searchQuery.toLowerCase().trim();

  let result = state.animals.filter(a => {
    // Check multiple types (if empty, means "All" is selected)
    if (state.activeTypes.length > 0 && !state.activeTypes.includes(a.type)) return false;
    
    // Check multiple habitats
    if (state.activeHabitats.length > 0 && !state.activeHabitats.includes(a.habitat)) return false;
    if (state.activeDiets.length > 0 && !state.activeDiets.includes(a.diet)) return false;
    // Search input
    if (q) {
      const searchable = [a.name, a.type, a.habitat ?? "", a.diet ?? "", a.description ?? ""]
        .join(" ").toLowerCase();
      if (!searchable.includes(q)) return false;
    }
    return true;
  });

  // Sort
  result.sort((a, b) => {
    const cmp = a.name.localeCompare(b.name);
    return state.sortDir === "asc" ? cmp : -cmp;
  });

  state.filtered = result;
  state.currentPage = 1; 
}

/* ──────────────────────────────────────────
   6. RENDER — MASTER
────────────────────────────────────────── */
function renderAll() {
  renderGrid();
  renderPagination();
  updateCount();
}

/* ── 6a. Card Grid ── */
function renderGrid() {
  const grid = document.getElementById("animalGrid");
  const empty = document.getElementById("emptyState");

  if (state.filtered.length === 0) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  // Paginate
  const start = (state.currentPage - 1) * state.perPage;
  const page = state.filtered.slice(start, start + state.perPage);

  grid.innerHTML = page.map(animal => createCardHTML(animal)).join("");
}

function createCardHTML(a) {
  // Ưu tiên dùng ảnh thật (a.image), nếu data chưa có ảnh thì dùng ảnh placeholder mặc định
  const imgSrc = a.image || "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&q=80";
  const desc  = a.description || "No description available.";
  
  return `
    <article class="animal-card" data-id="${a.id}" tabindex="0" role="button"
             aria-label="View details for ${escHtml(a.name)}"
             onclick="openDetail(${a.id})"
             onkeydown="if(event.key==='Enter')openDetail(${a.id})">
      <div class="card-img-wrap">
        <img src="${imgSrc}" alt="${escHtml(a.name)}" loading="lazy">
      </div>
      <div class="card-body">
        <h3 class="card-name">${escHtml(a.name)}</h3>
        <p class="card-desc">${escHtml(desc)}</p>
        <div class="card-tags">
          <span class="tag">${escHtml(a.type)}</span>
          ${a.habitat ? `<span class="tag">${escHtml(a.habitat)}</span>` : ""}
          ${a.diet    ? `<span class="tag">${escHtml(a.diet)}</span>` : ""}
        </div>
      </div>
    </article>`;
}

/* ── 6b. Detail View ── */
/* ── 6b. Detail View (Modal Mode) ── */
/* ── 6b. Detail View (Modal Mode) ── */
function openDetail(id) {
  const a = state.animals.find(x => x.id === id);
  if (!a) return;
  state.currentDetailId = id;

  const detailCard = document.getElementById("detailCard");
  const imgSrc = a.image || "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80";

  // HTML cho 2 nút điều hướng (chỉ hiện nếu danh sách lọc có > 1 item)
  const navHtml = state.filtered.length > 1 ? `
    <button class="detail-nav-btn prev-btn" onclick="navigateDetail(-1)">❮</button>
    <button class="detail-nav-btn next-btn" onclick="navigateDetail(1)">❯</button>
  ` : "";

  // Đổ HTML vào Modal
  detailCard.innerHTML = `
    <button class="detail-close-btn" onclick="closeDetail()">✕</button>
    <div class="detail-img-wrap">
      ${navHtml}
      <img src="${imgSrc}" alt="${escHtml(a.name)}" />
    </div>
    <div class="detail-body">
      <h2 class="detail-name">${escHtml(a.name)}</h2>
      <p class="detail-desc-text">${escHtml(a.description || "No description available.")}</p>
      
      <div class="detail-info-grid">
        <div class="info-row">
          <span class="info-label">Habitat:</span>
          <span class="info-value">${escHtml(a.habitat || "N/A")}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Diet:</span>
          <span class="info-value">${escHtml(a.diet || "N/A")}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Type:</span>
          <span class="info-value">${escHtml(a.type)}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Age:</span>
          <span class="info-value">${a.age} years</span>
        </div>
      </div>

      <div class="detail-actions">
        <button class="btn-edit-detail" onclick="openEditModal(${a.id})">✏️ Edit</button>
        <button class="btn-delete-detail" onclick="openConfirmDelete(${a.id})">🗑️ Delete</button>
      </div>
    </div>`;

  showModal("detailOverlay");
}

function closeDetail() {
  hideModal("detailOverlay");
  state.currentDetailId = null;
}

/* ── 6c. Pagination ── */
function renderPagination() {
  const pag = document.getElementById("pagination");
  const total = state.filtered.length;
  const totalPages = Math.ceil(total / state.perPage);

  if (totalPages <= 1) { pag.innerHTML = ""; return; }

  const cur = state.currentPage;
  let html = "";

  // Prev
  html += `<button class="page-btn" ${cur === 1 ? "disabled" : ""} onclick="goPage(${cur - 1})">‹ Prev</button>`;

  // Page numbers with ellipsis
  const pages = buildPageNumbers(cur, totalPages);
  pages.forEach(p => {
    if (p === "…") {
      html += `<button class="page-btn dots" disabled>…</button>`;
    } else {
      html += `<button class="page-btn ${p === cur ? "active" : ""}" onclick="goPage(${p})">${p}</button>`;
    }
  });

  // Next
  html += `<button class="page-btn" ${cur === totalPages ? "disabled" : ""} onclick="goPage(${cur + 1})">Next ›</button>`;

  pag.innerHTML = html;
}

function buildPageNumbers(cur, total) {
  const delta = 1;
  const range = [];
  const rangeWithDots = [];

  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= cur - delta && i <= cur + delta)) {
      range.push(i);
    }
  }

  let prev;
  for (const i of range) {
    if (prev) {
      if (i - prev === 2) rangeWithDots.push(prev + 1);
      else if (i - prev > 2) rangeWithDots.push("…");
    }
    rangeWithDots.push(i);
    prev = i;
  }
  return rangeWithDots;
}

function goPage(n) {
  state.currentPage = n;
  renderAll();
  document.getElementById("list-section").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ── 6d. Count ── */
function updateCount() {
  const total = state.filtered.length;
  document.getElementById("listCount").textContent =
    `${total} item${total !== 1 ? "s" : ""}`;
}

/* ──────────────────────────────────────────
   7. MODAL — ADD / EDIT
────────────────────────────────────────── */
function openAddModal() {
  state.editingId = null;
  document.getElementById("modalTitle").textContent = "Add Animal";
  document.getElementById("btnSave").textContent = "Save Animal";
  clearModalForm();
  showModal("modalOverlay");
}

function openEditModal(id) {
  const a = state.animals.find(x => x.id === id);
  if (!a) return;
  state.editingId = id;
  document.getElementById("modalTitle").textContent = "Edit Animal";
  document.getElementById("btnSave").textContent = "Update Animal";

  document.getElementById("fieldName").value    = a.name;
  document.getElementById("fieldType").value    = a.type;
  document.getElementById("fieldAge").value     = a.age;
  document.getElementById("fieldHabitat").value = a.habitat ?? "";
  document.getElementById("fieldDiet").value    = a.diet    ?? "";
  document.getElementById("fieldDesc").value    = a.description ?? "";
  document.getElementById("fieldEmoji").value   = a.emoji ?? "";
  clearFieldErrors();
  showModal("modalOverlay");
}

function closeModal() {
  hideModal("modalOverlay");
  state.editingId = null;
}

function clearModalForm() {
  ["fieldName","fieldType","fieldAge","fieldHabitat","fieldDiet","fieldDesc","fieldEmoji"]
    .forEach(id => { document.getElementById(id).value = ""; });
  clearFieldErrors();
}

function clearFieldErrors() {
  ["errName","errType","errAge"].forEach(id => {
    const el = document.getElementById(id);
    el.textContent = "";
  });
  ["fieldName","fieldType","fieldAge"].forEach(id => {
    document.getElementById(id).classList.remove("error");
  });
}

function saveAnimal() {
  const name  = document.getElementById("fieldName").value.trim();
  const type  = document.getElementById("fieldType").value;
  const age   = parseInt(document.getElementById("fieldAge").value, 10);
  const habit = document.getElementById("fieldHabitat").value;
  const diet  = document.getElementById("fieldDiet").value;
  const desc  = document.getElementById("fieldDesc").value.trim();
  const emoji = document.getElementById("fieldEmoji").value.trim();

  let valid = true;
  clearFieldErrors();

  if (!name) {
    showFieldError("fieldName", "errName", "Name is required.");
    valid = false;
  }
  if (!type) {
    showFieldError("fieldType", "errType", "Please choose a type.");
    valid = false;
  }
  if (isNaN(age) || age < 0 || age > 200) {
    showFieldError("fieldAge", "errAge", "Enter a valid age (0–200).");
    valid = false;
  }
  if (!valid) return;

  const animalData = {
    name, type, age,
    habitat: habit || null,
    diet: diet || null,
    description: desc || null,
    emoji: emoji || "🐾"
  };

  if (state.editingId !== null) {
    const idx = state.animals.findIndex(x => x.id === state.editingId);
    if (idx !== -1) {
      state.animals[idx] = { ...state.animals[idx], ...animalData };
    }
    showToast(`✅ "${name}" updated!`);
  } else {
    state.animals.unshift({ id: generateId(), ...animalData });
    showToast(`🎉 "${name}" added!`);
  }

  saveToLS();
  closeModal();
  applyFilters();
  renderAll();

  if (state.currentDetailId !== null && state.editingId === state.currentDetailId) {
    openDetail(state.currentDetailId);
  }
}

function showFieldError(inputId, errId, msg) {
  document.getElementById(inputId).classList.add("error");
  document.getElementById(errId).textContent = msg;
}

/* ──────────────────────────────────────────
   8. DELETE FLOW
────────────────────────────────────────── */
function openConfirmDelete(id) {
  state.deletingId = id;
  const a = state.animals.find(x => x.id === id);
  document.getElementById("confirmMsg").textContent =
    a ? `"${a.name}" will be permanently removed.` : "This cannot be undone.";
  showModal("confirmOverlay");
}

function confirmDeleteAnimal() {
  if (state.deletingId === null) return;
  const a = state.animals.find(x => x.id === state.deletingId);
  state.animals = state.animals.filter(x => x.id !== state.deletingId);
  saveToLS();
  hideModal("confirmOverlay");
  showToast(`🗑️ "${a?.name ?? "Animal"}" deleted.`, true);

  if (state.currentDetailId === state.deletingId) {
    closeDetail();
  }

  state.deletingId = null;
  applyFilters();
  renderAll();
}

/* ──────────────────────────────────────────
   9. MODAL HELPERS
────────────────────────────────────────── */
function showModal(id) {
  document.getElementById(id).classList.remove("hidden");
  document.body.style.overflow = "hidden";
}
function hideModal(id) {
  document.getElementById(id).classList.add("hidden");
  document.body.style.overflow = "";
}

/* ──────────────────────────────────────────
   10. TOAST
────────────────────────────────────────── */
let toastTimer;
function showToast(msg, isError = false) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.toggle("error-toast", isError);
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

/* ──────────────────────────────────────────
   11. ESCAPE HTML
────────────────────────────────────────── */
function escHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ──────────────────────────────────────────
   12. BIND ALL EVENTS
────────────────────────────────────────── */
function bindEvents() {

  /* ── Search input (debounced) ── */
  let searchTimer;
  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", e => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.searchQuery = e.target.value;
      applyFilters();
      renderAll();
      saveSettingsToLS();
      document.getElementById("searchClear").style.display = e.target.value ? "block" : "none";
    }, 260);
  });

  document.getElementById("searchClear").addEventListener("click", () => {
    searchInput.value = "";
    searchInput.dispatchEvent(new Event("input"));
    searchInput.focus();
  });
  document.getElementById("searchClear").style.display = "none";

  /* ── Type filter chips (Multi-select) ── */
  document.getElementById("typeFilters").addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;

    const val = chip.dataset.value;

    if (val === "all") {
      state.activeTypes = [];
      document.querySelectorAll("#typeFilters .chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
    } else {
      chip.classList.toggle("active");
      document.querySelector('#typeFilters .chip[data-value="all"]').classList.remove("active");

      if (chip.classList.contains("active")) {
        state.activeTypes.push(val);
      } else {
        state.activeTypes = state.activeTypes.filter(v => v !== val);
      }

      if (state.activeTypes.length === 0) {
        document.querySelector('#typeFilters .chip[data-value="all"]').classList.add("active");
      }
    }

    applyFilters();
    renderAll();
    saveSettingsToLS();
  });

  /* ── Habitat filter chips (Multi-select) ── */
  document.getElementById("habitatFilters").addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;

    const val = chip.dataset.value;

    if (val === "all") {
      state.activeHabitats = [];
      document.querySelectorAll("#habitatFilters .chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
    } else {
      chip.classList.toggle("active");
      document.querySelector('#habitatFilters .chip[data-value="all"]').classList.remove("active");

      if (chip.classList.contains("active")) {
        state.activeHabitats.push(val);
      } else {
        state.activeHabitats = state.activeHabitats.filter(v => v !== val);
      }

      if (state.activeHabitats.length === 0) {
        document.querySelector('#habitatFilters .chip[data-value="all"]').classList.add("active");
      }
    }

    applyFilters();
    renderAll();
    saveSettingsToLS();
  });
  /* ── Diet filter chips (Multi-select) ── */
  document.getElementById("dietFilters").addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;

    const val = chip.dataset.value;

    if (val === "all") {
      state.activeDiets = [];
      document.querySelectorAll("#dietFilters .chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
    } else {
      chip.classList.toggle("active");
      document.querySelector('#dietFilters .chip[data-value="all"]').classList.remove("active");

      if (chip.classList.contains("active")) {
        state.activeDiets.push(val);
      } else {
        state.activeDiets = state.activeDiets.filter(v => v !== val);
      }

      if (state.activeDiets.length === 0) {
        document.querySelector('#dietFilters .chip[data-value="all"]').classList.add("active");
      }
    }

    applyFilters();
    renderAll();
    saveSettingsToLS();
  });

  /* ── Sort button ── */
  const sortBtn = document.getElementById("sortBtn");
  if (sortBtn) {
    sortBtn.addEventListener("click", () => {
      state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      sortBtn.setAttribute("data-dir", state.sortDir);
      sortBtn.querySelector(".sort-arrow").textContent = state.sortDir === "asc" ? "↑" : "↓";
      sortBtn.classList.toggle("active", true);
      applyFilters();
      renderAll();
      saveSettingsToLS();
    });
  }

  /* ── Clear all filters ── */
  const clearAllBtn = document.getElementById("clearAllBtn");
  if (clearAllBtn) {
    clearAllBtn.addEventListener("click", () => {
      searchInput.value = "";
      document.getElementById("searchClear").style.display = "none";
      state.searchQuery = "";

      // Reset mảng state
      state.activeTypes = [];
      state.activeHabitats = [];
      state.activeDiets = [];

      // Reset giao diện chip (chỉ bật chip All)
      document.querySelectorAll("#typeFilters .chip, #habitatFilters .chip, #dietFilters .chip").forEach(c => {
        c.classList.remove("active");
        if (c.dataset.value === "all") c.classList.add("active");
      });

      // Nếu có nút sort thì reset luôn nút sort
      state.sortDir = "asc";
      if (sortBtn) {
        sortBtn.setAttribute("data-dir", "asc");
        sortBtn.querySelector(".sort-arrow").textContent = "↑";
        sortBtn.classList.remove("active");
      }

      applyFilters();
      renderAll();
      saveSettingsToLS();
    });
  }

  /* ── Add animal buttons ── */
  document.getElementById("btnOpenAddModal").addEventListener("click", openAddModal);
  document.getElementById("btnOpenAddModalMobile")?.addEventListener("click", openAddModal);

  /* ── Modal close ── */
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("btnCancel").addEventListener("click", closeModal);
  document.getElementById("btnSave").addEventListener("click", saveAnimal);

  document.getElementById("modalOverlay").addEventListener("click", e => {
    if (e.target === document.getElementById("modalOverlay")) closeModal();
  });

  /* ── Confirm delete ── */
  document.getElementById("confirmCancel").addEventListener("click", () => {
    hideModal("confirmOverlay");
    state.deletingId = null;
  });
  document.getElementById("confirmDelete").addEventListener("click", confirmDeleteAnimal);
  document.getElementById("confirmOverlay").addEventListener("click", e => {
    if (e.target === document.getElementById("confirmOverlay")) {
      hideModal("confirmOverlay");
      state.deletingId = null;
    }
  });

  /* ── Back button (detail view) ── */
  document.getElementById("backBtn").addEventListener("click", closeDetail);

  /* ── Keyboard ESC closes modals / detail ── */
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!document.getElementById("modalOverlay").classList.contains("hidden")) closeModal();
      else if (!document.getElementById("confirmOverlay").classList.contains("hidden")) {
        hideModal("confirmOverlay");
        state.deletingId = null;
      }
      else if (!document.getElementById("detailOverlay").classList.contains("hidden")) closeDetail();
    }
  });

  /* ── Mobile hamburger ── */
  document.getElementById("navHamburger").addEventListener("click", () => {
    document.getElementById("navMobile").classList.toggle("open");
  });

  document.querySelectorAll(".nav-mobile-link").forEach(link => {
    link.addEventListener("click", () => {
      document.getElementById("navMobile").classList.remove("open");
    });
  });

  /* ── Navbar scroll shadow ── */
  window.addEventListener("scroll", () => {
    document.getElementById("navbar").style.boxShadow =
      window.scrollY > 10 ? "0 2px 24px rgba(0,0,0,.3)" : "0 2px 16px rgba(0,0,0,.25)";
  }, { passive: true });
}


function navigateDetail(direction) {
  if (state.currentDetailId === null) return;

  // Tìm vị trí của con vật hiện tại trong mảng đã được lọc (để Next/Prev đúng theo list đang hiển thị)
  const currentIndex = state.filtered.findIndex(x => x.id === state.currentDetailId);
  if (currentIndex === -1) return;

  // Tính toán vị trí tiếp theo (có xoay vòng từ đầu về cuối và ngược lại)
  let nextIndex = currentIndex + direction;
  if (nextIndex < 0) {
    nextIndex = state.filtered.length - 1; // Lùi quá thì quay về con cuối cùng
  } else if (nextIndex >= state.filtered.length) {
    nextIndex = 0; // Tiến quá thì quay về con đầu tiên
  }

  // Lấy ID mới và mở lại modal
  const nextAnimalId = state.filtered[nextIndex].id;
  openDetail(nextAnimalId);
}

/* ──────────────────────────────────────────
   EXPOSE GLOBALS USED IN INLINE HANDLERS
────────────────────────────────────────── */
window.openDetail      = openDetail;
window.openEditModal   = openEditModal;
window.openConfirmDelete = openConfirmDelete;
window.goPage          = goPage;
window.closeDetail       = closeDetail;
window.navigateDetail    = navigateDetail;

/* ──────────────────────────────────────────
   BOOTSTRAP
────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", init);