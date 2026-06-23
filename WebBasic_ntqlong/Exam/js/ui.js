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

    const statLastest = qs('#statLatest');
    if (statLastest) {
        if (state.plants.length > 0) {
            const latestPlant = state.plants.reduce((max, p) => p.id > max.id ? p : max, state.plants[0]);
            statLastest.textContent = latestPlant.name;
            statLastest.title = latestPlant.name;

        } else {
            statLastest.textContent = "-"
        }
    }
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

function renderPagination() {
    const container = qs('#pagination');
    const total = state.filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
    const cur = state.currentPage;
    const pages = buildPageRange(cur, totalPages);

    let html = `<button data-page="prev" ${cur === 1 ? 'disabled' : ''}>← Trước</button>`;
    pages.forEach(p => {
        if (p === '…') {
            html += `<span class="page-info" style="margin:0 .15rem;">…</span>`;
        } else {
            html += `<button data-page="${p}" class="${p === cur ? 'active' : ''}">${p}</button>`;
        }
    });
    html += `<span class="page-info">Trang ${cur}/${totalPages} · ${total} cây</span>`;
    html += `<button data-page="next" ${cur === totalPages ? 'disabled' : ''}>Tiếp →</button>`;

    container.innerHTML = html;
}

function buildPageRange(cur, total) {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const pages = [];
    if (cur <= 4) {
        for (let i = 1; i <= 5; i++) pages.push(i);
        pages.push('…'); pages.push(total);
    } else if (cur >= total - 3) {
        pages.push(1); pages.push('…');
        for (let i = total - 4; i <= total; i++) pages.push(i);
    } else {
        pages.push(1); pages.push('…');
        pages.push(cur - 1); pages.push(cur); pages.push(cur + 1);
        pages.push('…'); pages.push(total);
    }
    return pages;
}

function setView(mode, options = {}) {
    state.viewMode = mode;
    saveToStorage();
    const btnTable = qs('#btnTableView');
    const btnGrid = qs('#btnGridView');
    const tableWrap = qs('#tableView');
    const gridWrap = qs('#gridView');
    const gridEmpty = qs('#gridEmpty');

    if (mode === 'table') {
        btnTable.classList.add('active');
        btnGrid.classList.remove('active');
        btnTable.setAttribute('aria-pressed', 'true');
        btnGrid.setAttribute('aria-pressed', 'false');
        tableWrap.style.display = '';
        gridWrap.style.display = 'none';
        gridEmpty.style.display = 'none';
    } else {
        btnGrid.classList.add('active');
        btnTable.classList.remove('active');
        btnGrid.setAttribute('aria-pressed', 'true');
        btnTable.setAttribute('aria-pressed', 'false');
        tableWrap.style.display = 'none';
    }
    if (options.render !== false) {
        renderAllWithFeedback({ retainScroll: true });
    }
}

/* ══════════════════════════════════════════════
   MODALS
   ══════════════════════════════════════════════ */
function openDetailModal(id) {
    const plant = findPlant(id);
    if (!plant) return;

    const img = qs('#detailImg');
    if (plant.image) {
        img.src = plant.image;
        img.alt = plant.name;
        img.style.display = 'block';
        img.onerror = () => { img.style.display = 'none'; };
    } else {
        img.style.display = 'none';
    }

    qs('#detailRows').innerHTML = `
    <div class="detail-row"><span class="detail-label">Tên cây</span><span class="detail-value">${escHtml(plant.name)}</span></div>
    <div class="detail-row"><span class="detail-label">Danh mục</span><span class="detail-value">${badgeHtml(plant.category)}</span></div>
    <div class="detail-row"><span class="detail-label">Giá</span><span class="detail-value" style="color:var(--accent)">${formatPrice(plant.price)} VNĐ</span></div>
    <div class="detail-row"><span class="detail-label">Ngày trồng</span><span class="detail-value">${formatDate(plant.datePlanted)}</span></div>
    ${plant.description ? `<div class="detail-row"><span class="detail-label">Mô tả</span><span class="detail-value">${escHtml(plant.description)}</span></div>` : ''}
  `;

    qs('#detailEditBtn').dataset.id = id;
    qs('#detailDeleteBtn').dataset.id = id;

    openModal('detailModal');
}

function openAddModal() {
    state.editingId = null;
    qs('#formModalTitle').textContent = '➕ Thêm cây mới';
    resetForm();
    openModal('formModal');
    qs('#fieldName').focus();
}

function openEditModal(id) {
    const plant = findPlant(id);
    if (!plant) return;

    state.editingId = id;
    qs('#formModalTitle').textContent = '✏️ Chỉnh sửa cây';
    qs('#fieldName').value = plant.name;
    qs('#fieldCat').value = plant.category;
    qs('#fieldPrice').value = formatCurrencyInput(plant.price);
    qs('#fieldDate').value = plant.datePlanted;
    qs('#fieldDesc').value = plant.description || '';
    qs('#fieldImg').value = plant.image || '';

    updateImgPreview(plant.image || '');
    clearFormErrors();
    openModal('formModal');
    qs('#fieldName').focus();
}

function resetForm() {
    qs('#fieldName').value = '';
    qs('#fieldCat').value = '';
    qs('#fieldPrice').value = '';
    qs('#fieldDate').value = '';
    qs('#fieldDesc').value = '';
    qs('#fieldImg').value = '';
    updateImgPreview('');
    clearFormErrors();
}

function clearFormErrors() {
    ['errName', 'errCat', 'errPrice', 'errDate'].forEach(id => {
        const el = qs(`#${id}`);
        if (el) el.textContent = '';
    });
    ['fieldName', 'fieldCat', 'fieldPrice', 'fieldDate'].forEach(id => {
        qs(`#${id}`)?.classList.remove('invalid');
    });
}

function validateForm() {
    clearFormErrors();
    let valid = true;
    const name = qs('#fieldName').value.trim();
    const cat = qs('#fieldCat').value;
    const price = parseCurrencyInput(qs('#fieldPrice').value);
    const date = qs('#fieldDate').value;

    if (!name) { setError('errName', 'fieldName', 'Tên cây không được để trống.'); valid = false; }
    if (!cat) { setError('errCat', 'fieldCat', 'Vui lòng chọn danh mục.'); valid = false; }
    if (!price || Number.isNaN(price) || price < 1000) { setError('errPrice', 'fieldPrice', 'Giá phải từ 1.000 trở lên.'); valid = false; }
    if (!date) { setError('errDate', 'fieldDate', 'Ngày trồng không được để trống.'); valid = false; }
    return valid;
}

function setError(errId, fieldId, msg) {
    const errEl = qs(`#${errId}`);
    const fieldEl = qs(`#${fieldId}`);
    if (errEl) errEl.textContent = msg;
    if (fieldEl) fieldEl.classList.add('invalid');
}

function savePlant() {
    if (!validateForm()) return;
    const name = qs('#fieldName').value.trim();
    const cat = qs('#fieldCat').value;
    const price = Math.round(parseCurrencyInput(qs('#fieldPrice').value));
    const date = qs('#fieldDate').value;
    const desc = qs('#fieldDesc').value.trim();
    const image = qs('#fieldImg').value.trim();

    if (state.editingId !== null) {
        const idx = state.plants.findIndex(p => p.id === state.editingId);
        if (idx !== -1) {
            state.plants[idx] = { ...state.plants[idx], name, category: cat, price, datePlanted: date, description: desc, image };
        }
        showToast('✅ Đã cập nhật cây thành công!');
    } else {
        const newPlant = { id: state.nextId++, name, category: cat, price, datePlanted: date, description: desc, image };
        state.plants.push(newPlant);
        state.currentPage = Math.ceil(state.plants.length / state.pageSize);
        showToast('🌱 Đã thêm cây mới thành công!');
    }
    saveToStorage();
    closeModal('formModal');
    applyFilters({ retainScroll: true });
}

function openDeleteConfirm(id) {
    const plant = findPlant(id);
    if (!plant) return;
    state.deletingId = id;
    qs('#confirmMsg').textContent = `Bạn có chắc muốn xóa cây "${plant.name}"? Hành động này không thể hoàn tác.`;
    closeModal('detailModal');
    openModal('confirmModal');
}

function confirmDelete() {
    if (state.deletingId === null) return;
    const plant = findPlant(state.deletingId);
    const name = plant ? plant.name : 'cây';
    state.plants = state.plants.filter(p => p.id !== state.deletingId);
    saveToStorage();
    state.deletingId = null;
    closeModal('confirmModal');
    applyFilters({ retainScroll: true });
    showToast(`🗑️ Đã xóa "${name}".`, 'warn');
}

function openModal(id) {
    const el = qs(`#${id}`);
    el.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    el.addEventListener('click', onOverlayClick);
}

function closeModal(id) {
    const el = qs(`#${id}`);
    el.style.display = 'none';
    el.removeEventListener('click', onOverlayClick);
    const anyOpen = document.querySelector('.modal-overlay[style*="flex"]');
    if (!anyOpen) document.body.style.overflow = '';
}

function onOverlayClick(e) {
    return;
}

function updateImgPreview(url) {
    const img = qs('#imgPreview');
    const ph = qs('#imgPlaceholder');
    if (url) {
        img.src = url;
        img.style.display = 'block';
        ph.style.display = 'none';
        img.onerror = () => { img.style.display = 'none'; ph.style.display = 'flex'; };
    } else {
        img.src = '';
        img.style.display = 'none';
        ph.style.display = 'flex';
    }
}

function showToast(msg, type = 'success') {
    const container = qs('#toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast${type === 'warn' ? ' toast-warn' : type === 'error' ? ' toast-error' : ''}`;
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('removing');
        toast.addEventListener('animationend', () => toast.remove());
    }, 2800);
}
