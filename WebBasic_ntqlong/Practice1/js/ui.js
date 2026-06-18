import { state } from "./store.js";
import { escHtml } from "./utils.js";

export function syncUIWithState() {
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.value = state.searchQuery;
    document.getElementById("searchClear").style.display = state.searchQuery ? "block" : "none";
  }

  const syncChips = (containerId, activeArray) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    if (activeArray.length === 0) {
      const allChip = container.querySelector('.chip[data-value="all"]');
      if (allChip) allChip.classList.add("active");
    } else {
      activeArray.forEach(val => {
        const chip = container.querySelector(`.chip[data-value="${val}"]`);
        if (chip) chip.classList.add("active");
      });
    }
  };

  syncChips("typeFilters", state.activeTypes);
  syncChips("habitatFilters", state.activeHabitats);
  syncChips("dietFilters", state.activeDiets);
  syncChips("ageFilters", state.activeAges)

  // const sortBtn = document.getElementById("sortBtn");
  // if (sortBtn) {
  //   sortBtn.setAttribute("data-dir", state.sortDir);
  //   sortBtn.querySelector(".sort-arrow").textContent = state.sortDir === "asc" ? "↑" : "↓";
  //   sortBtn.classList.toggle("active", state.sortDir === "desc");
  // }

  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) sortSelect.value = state.sortDir;

  const perPageSelect = document.getElementById("perPageSelect");
  if(perPageSelect) perPageSelect.value = state.perPage.toString();
}

export function renderAll() {
  renderGrid();
  renderPagination();
  updateCount();
}

function renderGrid() {
  const grid = document.getElementById("animalGrid");
  const empty = document.getElementById("emptyState");

  if (state.filtered.length === 0) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  const start = (state.currentPage - 1) * state.perPage;
  const page = state.filtered.slice(start, start + state.perPage);
  grid.innerHTML = page.map(animal => createCardHTML(animal)).join("");
}

function createCardHTML(a) {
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

function renderPagination() {
  const pag = document.getElementById("pagination");
  const total = state.filtered.length;
  const totalPages = Math.ceil(total / state.perPage);

  if (totalPages <= 1) { pag.innerHTML = ""; return; }

  const cur = state.currentPage;
  let html = "";
  html += `<button class="page-btn" ${cur === 1 ? "disabled" : ""} onclick="goPage(${cur - 1})">‹ Prev</button>`;

  const pages = buildPageNumbers(cur, totalPages);
  pages.forEach(p => {
    if (p === "…") {
      html += `<button class="page-btn dots" disabled>…</button>`;
    } else {
      html += `<button class="page-btn ${p === cur ? "active" : ""}" onclick="goPage(${p})">${p}</button>`;
    }
  });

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

function updateCount() {
  const total = state.filtered.length;
  document.getElementById("totalItemsText").textContent = `${total} item${total !== 1 ? "s" : ""}`;

}