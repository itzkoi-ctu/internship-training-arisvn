import { DEFAULT_ANIMALS } from "./data/initialData.js";
import { state, loadFromLS, saveToLS, loadSettingsFromLS, saveSettingsToLS } from "./js/store.js";
import { generateId, escHtml, showToast, showModal, hideModal } from "./js/utils.js";
import { renderAll, syncUIWithState } from "./js/ui.js";

/* ──────────────────────────────────────────
   1. KHỞI TẠO VÀ BỘ LỌC (CORE LOGIC)
────────────────────────────────────────── */
function init() {
  const storedAnimals = loadFromLS();
  state.animals = storedAnimals ?? JSON.parse(JSON.stringify(DEFAULT_ANIMALS));
  
  loadSettingsFromLS();
  syncUIWithState();
  applyFilters();
  renderAll();
  bindEvents();
}

function applyFilters(resetPage = true) {
  const q = state.searchQuery.toLowerCase().trim();
  let result = state.animals.filter(a => {
    if (state.activeTypes.length > 0 && !state.activeTypes.includes(a.type)) return false;
    if (state.activeHabitats.length > 0 && !state.activeHabitats.includes(a.habitat)) return false;
    if (state.activeDiets.length > 0 && !state.activeDiets.includes(a.diet)) return false;
    
    if (state.activeAges.length > 0){
      const matchAge = state.activeAges.some(range => {
        if(range === "0-5") return a.age >= 0 && a.age <= 5;
        if(range === "6-15") return a.age >= 6 && a.age <= 15;
        if (range === "16-50") return a.age >= 16 && a.age <= 50;
        if (range === "51+")  return a.age > 50;
        return false;
      });
      if (!matchAge) return false;
    }

    if (q) {
      const searchable = [a.name, a.type, a.habitat ?? "", a.diet ?? "", a.description ?? ""].join(" ").toLowerCase();
      if (!searchable.includes(q)) return false;
    }
    return true;
  });

  result.sort((a, b) => {
    const cmp = a.name.localeCompare(b.name);
    return state.sortDir === "asc" ? cmp : -cmp;
  });

  state.filtered = result;
  if(resetPage) {
    state.currentPage = 1; 
  }
}

function goPage(n) {
  state.currentPage = n;
  renderAll();
  document.getElementById("list-section").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ──────────────────────────────────────────
   2. DETAIL MODAL LOGIC
────────────────────────────────────────── */
let mapInstance = null;
function openDetail(id) {
  const currentIndex = state.filtered.findIndex(x => x.id ===id);
  if(currentIndex === -1 ) return;
  
  const a = state.filtered[currentIndex];
  state.currentDetailId = id;

  let prevIndex = currentIndex - 1;
  if(prevIndex < 0 ) prevIndex = state.filtered.length -1;
  let nextIndex = currentIndex + 1;
  if(nextIndex >= state.filtered.length) nextIndex = 0;

  const prevA = state.filtered[prevIndex]
  const nextA = state.filtered[nextIndex]


  const defaultImg = "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80";
  const imgSrc = a.image || defaultImg;
  const prevImgSrc = prevA.image || defaultImg;
  const nextImgSrc = nextA.image || defaultImg;

  const detailCard = document.getElementById("detailCard")
  const navHtml = state.filtered.length > 1 ? `
    <button class="detail-nav-btn prev-btn" onclick="navigateDetail(-1)">❮</button>
    <button class="detail-nav-btn next-btn" onclick="navigateDetail(1)">❯</button>
  ` : "";
  const coords = a.coordinates || [-1.2921, 36.8219];
  detailCard.innerHTML = `
    <button class="detail-close-btn" onclick="closeDetail()">✕</button>
    
    <div class="detail-img-wrap">
      ${state.filtered.length > 1 ? `
        <div class="side-preview prev-preview" onclick="navigateDetail(-1)">
          <img src="${prevImgSrc}" alt="Previous" draggable="false" />
        </div>
        <div class="side-preview next-preview" onclick="navigateDetail(1)">
          <img src="${nextImgSrc}" alt="Next" draggable="false" />
        </div>
      ` : ""}

      ${navHtml}
      
      <div class="detail-img-inner">
        <img src="${imgSrc}" alt="${escHtml(a.name)}" class="zoomable-image" draggable="false" />
      </div>
    </div>

    <div class="detail-body">
      <h2 class="detail-name">${escHtml(a.name)}</h2>
      <p class="detail-desc-text">${escHtml(a.description || "No description available.")}</p>
      <div class="detail-info-grid">
        <div class="info-row"><span class="info-label">Habitat:</span><span class="info-value">${escHtml(a.habitat || "N/A")}</span></div>
        <div class="info-row"><span class="info-label">Diet:</span><span class="info-value">${escHtml(a.diet || "N/A")}</span></div>
        <div class="info-row"><span class="info-label">Type:</span><span class="info-value">${escHtml(a.type)}</span></div>
        <div class="info-row"><span class="info-label">Age:</span><span class="info-value">${a.age} years</span></div>
      </div>
      <div style="margin-bottom: 24px;">
        <span class="info-label" style="display: block; margin-bottom: 10px;">Habitat Map:</span>
        <div id="detailMap" style="height: 220px; width: 100%; border-radius: 12px; z-index: 1; border: 1px solid #E5E7EB;"></div>
      </div>
      <div class="detail-actions">
        <button class="btn-edit-detail" onclick="openEditModal(${a.id})">Edit</button>
        <button class="btn-delete-detail" onclick="openConfirmDelete(${a.id})">Delete</button>
      </div>
    </div>`;
  showModal("detailOverlay");
  if (mapInstance) {
    mapInstance.remove()
  }

  mapInstance = L.map('detailMap').setView(coords, 4);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(mapInstance);

  L.marker(coords).addTo(mapInstance)
    .bindPopup(`<b>${escHtml(a.name)}</b><br>Habitat: ${escHtml(a.habitat)}`)
    .openPopup();

    setTimeout(() => {
    mapInstance.invalidateSize();
  }, 150);

  const imageInner = detailCard.querySelector('.detail-img-inner')
  const zoomImg = detailCard.querySelector('.zoomable-image')
  let isZooming = false;

  if(imageInner && zoomImg) {
    const startZoom = (e) => {
      isZooming = true;
      zoomImg.style.transition = ' transform 0.2s ease-out';
      zoomImg.style.transform = 'scale(2.5)'
      moveZoom(e);

      setTimeout(() => {
        if(isZooming){
          zoomImg.style.transition = 'none';
        }
      },200)
    };
    const moveZoom = (e) => {
      if(!isZooming) return;
      const rect = imageInner.getBoundingClientRect();
      const clientX = e.touches ? e.touch[0].clientX : e.clientX
      const clientY = e.touches ? e.touch[0].clientX : e.clientY

      let x = clientX - rect.left;
      let y = clientY - rect.top;

      const xPercent = (x / rect.width) * 100;
      const yPercent = (y/ rect.height) * 100;

      zoomImg.style.transformOrigin = `${xPercent}% ${yPercent}%`;


    };

    const stopZoom = () => {
      isZooming = false;
      zoomImg.style.transition = 'transform 0.2s ease-out';
      zoomImg.style.transform = 'scale(1)';

      setTimeout(() => {
        if(!isZooming) zoomImg.style.transformOrigin = 'center 20%';
      },250)
    }


    imageInner.addEventListener('mousedown', startZoom);
    imageInner.addEventListener('mousemove', moveZoom);
    imageInner.addEventListener('mouseup', stopZoom);
    imageInner.addEventListener('mouseleave', stopZoom);

    imageInner.addEventListener('touchstart', (e) => {
      e.preventDefault();
      startZoom(e);
    });
    imageInner.addEventListener('touchmove', (e) => {
      e.preventDefault();
      moveZoom(e);

    })
    imageInner.addEventListener('touchend', stopZoom);
  }

}

function closeDetail() {
  hideModal("detailOverlay");
  state.currentDetailId = null;
}

function navigateDetail(direction) {
  if (state.currentDetailId === null) return;
  const currentIndex = state.filtered.findIndex(x => x.id === state.currentDetailId);
  if (currentIndex === -1) return;
  let nextIndex = currentIndex + direction;
  if (nextIndex < 0) nextIndex = state.filtered.length - 1; 
  else if (nextIndex >= state.filtered.length) nextIndex = 0; 
  openDetail(state.filtered[nextIndex].id);
}

/* ──────────────────────────────────────────
   3. ADD/EDIT MODAL FORM LOGIC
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
  document.getElementById("fieldImg").value   = a.image ?? "";
  clearFieldErrors();
  showModal("modalOverlay");
}

function closeModal() {
  hideModal("modalOverlay");
  state.editingId = null;
}

function clearModalForm() {
  ["fieldName","fieldType","fieldAge","fieldHabitat","fieldDiet","fieldDesc","fieldImg"].forEach(id => { document.getElementById(id).value = ""; });
  clearFieldErrors();
}

function clearFieldErrors() {
  ["errName","errType","errAge"].forEach(id => { document.getElementById(id).textContent = ""; });
  ["fieldName","fieldType","fieldAge"].forEach(id => { document.getElementById(id).classList.remove("error"); });
}

function saveAnimal() {
  const name  = document.getElementById("fieldName").value.trim();
  const type  = document.getElementById("fieldType").value;
  const age   = parseInt(document.getElementById("fieldAge").value, 10);
  const habit = document.getElementById("fieldHabitat").value;
  const diet  = document.getElementById("fieldDiet").value;
  const desc  = document.getElementById("fieldDesc").value.trim();
  const image = document.getElementById("fieldImg").value.trim();

  let valid = true;
  clearFieldErrors();

  if (!name) { showFieldError("fieldName", "errName", "Name is required."); valid = false; }
  if (!type) { showFieldError("fieldType", "errType", "Please choose a type."); valid = false; }
  if (isNaN(age) || age < 0 || age > 200) { showFieldError("fieldAge", "errAge", "Enter a valid age (0–200)."); valid = false; }
  if (!valid) return;

  const animalData = { name, type, age, habitat: habit || null, diet: diet || null, description: desc || null, image: image || "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80" };
  let savedId = null;

  if (state.editingId !== null) {
    const idx = state.animals.findIndex(x => x.id === state.editingId);
    if (idx !== -1) state.animals[idx] = { ...state.animals[idx], ...animalData };
    savedId = state.editingId;
    showToast(` "${name}" updated!`);
  } else {
    savedId = generateId();
    state.animals.unshift({ id: generateId(), ...animalData });
    showToast(` "${name}" added!`);
  }

  saveToLS();
  closeModal();
  applyFilters(false);
  renderAll();

  if (state.currentDetailId !== null && savedId === state.currentDetailId) {
    openDetail(state.currentDetailId);
  }
}

function showFieldError(inputId, errId, msg) {
  document.getElementById(inputId).classList.add("error");
  document.getElementById(errId).textContent = msg;
}

/* ──────────────────────────────────────────
   4. DELETE CONFIRMATION LOGIC
────────────────────────────────────────── */
function openConfirmDelete(id) {
  state.deletingId = id;
  const a = state.animals.find(x => x.id === id);
  document.getElementById("confirmMsg").textContent = a ? `"${a.name}" will be permanently removed.` : "This cannot be undone.";
  showModal("confirmOverlay");
}

function confirmDeleteAnimal() {
  if (state.deletingId === null) return;
  const a = state.animals.find(x => x.id === state.deletingId);
  state.animals = state.animals.filter(x => x.id !== state.deletingId);
  saveToLS();
  hideModal("confirmOverlay");
  showToast(` "${a?.name ?? "Animal"}" deleted.`, true);

  if (state.currentDetailId === state.deletingId) closeDetail();
  state.deletingId = null;
  applyFilters(false);
  renderAll();
}

/* 
   5. BIND ALL EVENT LISTENERS
────────────────────────────────────────── */
function bindEvents() {
  // Search logic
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

  // Filter Chips Logic
  const setupFilterChips = (containerId, stateArrayKey) => {
    document.getElementById(containerId).addEventListener("click", e => {
      const chip = e.target.closest(".chip");
      if (!chip) return;

      const val = chip.dataset.value;
      if (val === "all") {
        state[stateArrayKey] = [];
        document.querySelectorAll(`#${containerId} .chip`).forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
      } else {
        chip.classList.toggle("active");
        document.querySelector(`#${containerId} .chip[data-value="all"]`).classList.remove("active");

        if (chip.classList.contains("active")) state[stateArrayKey].push(val);
        else state[stateArrayKey] = state[stateArrayKey].filter(v => v !== val);

        if (state[stateArrayKey].length === 0) {
          document.querySelector(`#${containerId} .chip[data-value="all"]`).classList.add("active");
        }
      }
      applyFilters();
      renderAll();
      saveSettingsToLS();
    });
  };

  setupFilterChips("typeFilters", "activeTypes");
  setupFilterChips("habitatFilters", "activeHabitats");
  setupFilterChips("dietFilters", "activeDiets");
  setupFilterChips("ageFilters","activeAges");

  // Sort & Clear
  
  const sortSelect = document.getElementById("sortSelect")
  if(sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      state.sortDir = e.target.value;
      applyFilters();
      renderAll();
      saveSettingsToLS();
    })
  }

  const perPageSelect = document.getElementById("perPageSelect");
  if (perPageSelect) {
    perPageSelect.addEventListener("change" , (e) => {
      state.perPage = parseInt(e.target.value, 10);
      state.currentPage = 1;
      applyFilters();
      renderAll();
      saveSettingsToLS();
    })
  }
  const clearAllBtn = document.getElementById("clearAllBtn");
  if (clearAllBtn) {
    clearAllBtn.addEventListener("click", () => {
      searchInput.value = "";
      document.getElementById("searchClear").style.display = "none";
      state.searchQuery = "";
      state.activeTypes = [];
      state.activeHabitats = [];
      state.activeDiets = [];
      state.activeAges = [];
      document.querySelectorAll(".filter-chips .chip").forEach(c => {
        c.classList.remove("active");
        if (c.dataset.value === "all") c.classList.add("active");
      });
      state.sortDir = "asc";
      

      state.sortDir = "asc";
      if(sortSelect) sortSelect.value = "asc";

      applyFilters();
      renderAll();
      saveSettingsToLS();
    });
  }

  // Modals & Navigation
  document.getElementById("btnOpenAddModal").addEventListener("click", openAddModal);
  document.getElementById("btnOpenAddModalMobile")?.addEventListener("click", openAddModal);
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("btnCancel").addEventListener("click", closeModal);
  document.getElementById("btnSave").addEventListener("click", saveAnimal);

  // document.getElementById("modalOverlay").addEventListener("click", e => {
  //   if (e.target === document.getElementById("modalOverlay")) closeModal();
  // });
  // document.getElementById("detailOverlay").addEventListener("click", e => {
  //   if (e.target === document.getElementById("detailOverlay")) closeDetail();
  // });

  document.getElementById("confirmCancel").addEventListener("click", () => { hideModal("confirmOverlay"); state.deletingId = null; });
  document.getElementById("confirmDelete").addEventListener("click", confirmDeleteAnimal);
  document.getElementById("confirmOverlay").addEventListener("click", e => {
    if (e.target === document.getElementById("confirmOverlay")) { hideModal("confirmOverlay"); state.deletingId = null; }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!document.getElementById("modalOverlay").classList.contains("hidden")) closeModal();
      else if (!document.getElementById("confirmOverlay").classList.contains("hidden")) { hideModal("confirmOverlay"); state.deletingId = null; }
      else if (!document.getElementById("detailOverlay").classList.contains("hidden")) closeDetail();
    }
  });

  // Mobile Menu & Scroll behavior
  document.getElementById("navHamburger").addEventListener("click", () => { document.getElementById("navMobile").classList.toggle("open"); });
  document.querySelectorAll(".nav-mobile-link").forEach(link => { link.addEventListener("click", () => { document.getElementById("navMobile").classList.remove("open"); }); });
  document.querySelectorAll('a[href="#search-section"]').forEach(link => {
    link.addEventListener("click", () => {
      setTimeout(() => {
        const input = document.getElementById("searchInput");
        if (input) input.focus({ preventScroll: true });
      }, 300);
    });
  });

  window.addEventListener("scroll", () => {
    document.getElementById("navbar").style.boxShadow = window.scrollY > 10 ? "0 2px 24px rgba(0,0,0,.3)" : "0 2px 16px rgba(0,0,0,.25)";
  }, { passive: true });
}


window.openDetail      = openDetail;
window.closeDetail     = closeDetail;
window.navigateDetail  = navigateDetail;
window.openEditModal   = openEditModal;
window.openConfirmDelete = openConfirmDelete;
window.goPage          = goPage;

document.addEventListener("DOMContentLoaded", init);