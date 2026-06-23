/* ══════════════════════════════════════════════
   RENDER HTML
   ══════════════════════════════════════════════ */
const LIST_LOADING_MS = 200;
let renderFeedbackTimer = null;

function renderAllWithFeedback(options = {}) {
    const {
        loading = true,
        retainScroll = true,
        afterRender = null
    } = options;
    const scrollY = window.scrollY;
    const listSection = qs('#danh-sach');

    clearTimeout(renderFeedbackTimer);

    const finishRender = () => {
        renderAll();
        listSection?.classList.remove('is-loading');
        if (retainScroll) {
            window.scrollTo({ top: scrollY, left: 0, behavior: 'auto' });
        }
        if (typeof afterRender === 'function') afterRender();
    };

    if (!loading) {
        finishRender();
        return;
    }

    listSection?.classList.add('is-loading');
    renderFeedbackTimer = setTimeout(finishRender, LIST_LOADING_MS);
}

function renderAll() {
    renderResultInfo();
    renderStats();
    if (state.viewMode === 'table') {
        renderTable();
    } else {
        renderGrid();
    }
    renderPagination();
}

function renderResultInfo() {
    const el = qs('#resultInfo');
    const total = state.filtered.length;
    const q = state.search.trim();
    const catLbl = state.category !== 'all' ? ` trong "${categoryLabel(state.category)}"` : '';
    if (q) {
        el.textContent = `Tìm thấy ${total} cây${catLbl} với từ khóa "${q}"`;
    } else if (state.category !== 'all') {
        el.textContent = `Hiển thị ${total} cây${catLbl}`;
    } else {
        el.textContent = `Tổng cộng ${total} cây`;
    }
}

function renderStats() {
    qs('#statTotal').textContent = state.plants.length;
    qs('#statIndoor').textContent = state.plants.filter(p => p.category === 'indoor').length;
    qs('#statOutdoor').textContent = state.plants.filter(p => p.category === 'outdoor').length;
    qs('#statFruit').textContent = state.plants.filter(p => p.category === 'fruit').length;
}

function renderTable() {
    const tbody = qs('#tableBody');
    const items = currentPageItems();

    if (items.length === 0) {
        tbody.innerHTML = '';
        show('#tableEmpty');
    } else {
        hide('#tableEmpty');
        const startIdx = (state.currentPage - 1) * state.pageSize;
        tbody.innerHTML = items.map((p, i) => `
      <tr>
        <td>${startIdx + i + 1}</td>
        <td><span class="plant-name-cell" data-id="${p.id}" title="Xem chi tiết">${escHtml(p.name)}</span></td>
        <td>${badgeHtml(p.category)}</td>
        <td class="price-cell">${formatPrice(p.price)}</td>
        <td>${formatDate(p.datePlanted)}</td>
        <td class="actions">
          <button class="btn btn-sm btn-outline" data-action="edit" data-id="${p.id}" title="Chỉnh sửa">✏️ Sửa</button>
          <button class="btn btn-sm btn-danger" data-action="delete" data-id="${p.id}" title="Xóa">🗑️ Xóa</button>
        </td>
      </tr>
    `).join('');
    }
}

function renderGrid() {
    const grid = qs('#gridView');
    const items = currentPageItems();

    if (items.length === 0) {
        grid.innerHTML = '';
        grid.style.display = 'none';
        show('#gridEmpty');
    } else {
        hide('#gridEmpty');
        grid.style.display = 'grid';
        grid.innerHTML = items.map(p => {
            const imgEl = p.image
                ? `<img class="card-img" src="${escHtml(p.image)}" alt="${escHtml(p.name)}" data-id="${p.id}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="card-img-placeholder" style="display:none;" data-id="${p.id}">🌿</div>`
                : `<div class="card-img-placeholder" data-id="${p.id}">🌿</div>`;
            return `
        <article class="plant-card">
          <div class="card-img-wrap" data-id="${p.id}">${imgEl}</div>
          <div class="card-body">
            <div class="card-name" data-id="${p.id}">${escHtml(p.name)}</div>
            ${badgeHtml(p.category)}
            <div class="card-price">${formatPrice(p.price)} VNĐ</div>
            <div class="card-date">🗓 ${formatDate(p.datePlanted)}</div>
            <div class="card-actions">
              <button class="btn btn-sm btn-outline" data-action="edit" data-id="${p.id}">✏️ Sửa</button>
              <button class="btn btn-sm btn-danger" data-action="delete" data-id="${p.id}">🗑️ Xóa</button>
            </div>
          </div>
        </article>
      `;
        }).join('');
    }
}

