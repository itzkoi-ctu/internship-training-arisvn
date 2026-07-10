/* ══════════════════════════════════════════════
   RENDER HTML
   ══════════════════════════════════════════════ */
const LIST_LOADING_MS = 200;
let renderFeedbackTimer = null;
let myChartInstance = null;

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
    if (state.viewMode === 'table') {
        renderTable();
    } else {
        renderGrid();
    }
    renderPagination();
}

function renderResultInfo() {
    const el = qs('#resultInfo');
    const total = state.totalElements;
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
function renderCartBadge() {
    const badge = qs('#cartBadge');
    if (!badge) return;
    const total = state.cartData.totalItems || 0;
    if (total > 0) {
        badge.textContent = total;
        badge.style.display = 'inline-block';
    } else {
        badge.style.display = 'none';
    }
}

function renderCartModal() {
    const container = qs('#cartItemsContainer');
    const totalEl = qs('#cartTotalPrice');
    if (!container || !totalEl) return;

    if (!state.cartData.items || state.cartData.items.length === 0) {
        container.innerHTML = `<div class="table-empty"><span>🛒</span><p>Giỏ hàng đang trống.</p></div>`;
        totalEl.textContent = '0 VNĐ';
        return;
    }

    container.innerHTML = state.cartData.items.map(item => `
        <div class="cart-item">
            <img class="cart-item-img" src="${item.imageUrl || ''}" alt="${item.plantName}">
            <div class="cart-item-info">
                <span class="cart-item-name">${item.plantName}</span>
                <span class="cart-item-price">${formatPrice(item.price)} VNĐ</span>
            </div>
            <div class="cart-item-actions">
                <button class="qty-btn btn-minus" data-id="${item.itemId}">-</button>
                <span class="cart-item-qty">${item.quantity}</span>
                <button class="qty-btn btn-plus" data-id="${item.itemId}">+</button>
                <button class="cart-remove-btn" data-id="${item.itemId}" title="Xóa">🗑️</button>
            </div>
        </div>
    `).join('');

    totalEl.textContent = `${formatPrice(state.cartData.totalPrice)} VNĐ`;
}
function renderStats() {
    qs('#statTotal').textContent = state.stat.totalPlants;


    const statLastest = qs('#statLatest');
    if (statLastest) {
        if (state.stat.newestPlant) {
            statLastest.textContent = state.stat.newestPlant.name;
            statLastest.title = state.stat.newestPlant.name;

        } else {
            statLastest.textContent = "-"
        }
    }

    const container = qs('#dynamicCategoryStats');
    if (container) {
        if (state.stat.categoryDistribution.length === 0) {
            container.innerHTML = '';
            return;
        }

        container.innerHTML = state.stat.categoryDistribution.map(cat => `
            <div class="stat-item">
                <span class="stat-num">${cat.plantCount}</span>
                <span class="stat-label">${escHtml(cat.categoryName)}</span>
            </div>
        `).join('');

    }
}

function renderTable() {
    const tbody = qs('#tableBody');
    const items = currentPageItems();

    const isAdminView = state.isAdmin;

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
        <td>${p.quantity}</td>

        <td>${formatDate(p.plantedDate)}</td>
        ${isAdminView ? `<td class="actions">
            
          <button class="btn btn-sm btn-outline" data-action="edit" data-id="${p.id}" title="Chỉnh sửa">✏️ Sửa</button>
          <button class="btn btn-sm btn-danger" data-action="delete" data-id="${p.id}" title="Xóa">🗑️ Xóa</button>
        </td>` : `    <td> <button class="btn btn-primary" data-action="buy" data-id="${p.id}">Mua ngay</button>
        </td>      
`}

       
        
      </tr>
    `).join('');
    }
}

function renderGrid() {
    const grid = qs('#gridView');
    const items = currentPageItems();
    const isAdminView = state.isAdmin;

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
            <div class="card-date">🗓 ${formatDate(p.plantedDate)}</div>

            ${isAdminView ? `
                <div class="card-actions">
              <button class="btn btn-sm btn-outline" data-action="edit" data-id="${p.id}">✏️ Sửa</button>
              <button class="btn btn-sm btn-danger" data-action="delete" data-id="${p.id}">🗑️ Xóa</button>
            </div>
                ` : ` <td> <button class="btn btn-primary" data-action="buy" data-id="${p.id}">Mua ngay</button>
        </td>`}
            
          </div>
        </article>
      `;
        }).join('');
    }
}

function renderUser() {
    qs("#heroSub").textContent = `Xin chào ${state.username}`;
}

function renderPagination() {
    const container = qs('#pagination');
    const total = state.totalElements;
    const totalPages = state.totalPages;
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

function renderChart() {
    const canvas = qs("#categoryChart");
    if (!canvas) return;

    const dataDistribution = state.stat.categoryDistribution || [];
    if (dataDistribution.length === 0) return;

    const labels = dataDistribution.map(item => item.categoryName);
    const dataValues = dataDistribution.map(item => item.plantCount);

    if (myChartInstance != null) {
        myChartInstance.data.labels = labels
        myChartInstance.data.datasets[0].data = dataValues
        myChartInstance.update();
    } else {

        myChartInstance = new Chart(canvas, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Số lượng cây',
                    data: dataValues,
                    backgroundColor: [
                        '#2e7d32',
                        '#fff3e0',
                        '#fa709a',
                        '#f6d365'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#fff',
                            weight: 'bold'
                        }

                    }
                }
            }
        });
    }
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

/* 
   MODALS
   */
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
        <div class="detail-row"><span class="detail-label">Số lượng trong kho</span><span class="detail-value" style="color:var(--accent)">${escHtml(plant.quantity)}</span></div>

    <div class="detail-row"><span class="detail-label">Ngày trồng</span><span class="detail-value">${formatDate(plant.plantedDate)}</span></div>
    ${plant.description ? `<div class="detail-row"><span class="detail-label">Mô tả</span><span class="detail-value">${escHtml(plant.description)}</span></div>` : ''}
  `;

    const editBtn = qs('#detailEditBtn');
    if (editBtn) {
        editBtn.dataset.id = id;
    }

    const deleteBtn = qs('#detailDeleteBtn');
    if (deleteBtn) {
        deleteBtn.dataset.id = id;
    }

    const stockEl = qs('#detailStock')
    const buyBtn = qs('#addToCartBtn');
    const quantityInput = qs('#buyQuantity');
    if (buyBtn) {
        console.log(id)
        buyBtn.dataset.id = id;
    }
    if (stockEl && buyBtn && quantityInput) {
        const stock = plant.quantity;

        let inCartQty = 0;
        if (state.cartData && state.cartData.items) {
            const existingItem = state.cartData.items.find(item => item.plantId === plant.id);
            if (existingItem) {
                inCartQty = existingItem.quantity;
            }
        }

        const availableStock = stock - inCartQty;

        quantityInput.value = 1;
        quantityInput.max = availableStock;

        if (availableStock <= 0) {
            buyBtn.disabled = true;
            buyBtn.textContent = stock <= 0 ? '❌ Đã hết hàng' : 'Đã đạt giới hạn giỏ';
            buyBtn.style.backgroundColor = '#ccc';
            buyBtn.style.borderColor = '#ccc';
            quantityInput.disabled = true;
            stockEl.textContent = stock <= 0 ? "0" : "0 (Đã tối đa trong giỏ)";
        } else {
            buyBtn.disabled = false;
            buyBtn.textContent = '🛒 Thêm vào giỏ';
            buyBtn.style.backgroundColor = '';
            buyBtn.style.borderColor = '';
            quantityInput.disabled = false;
            stockEl.textContent = availableStock;
        }
    }

    openModal('detailModal');
}

function openAddModal() {
    state.editingName = null;
    qs('#formModalTitle').textContent = '➕ Thêm cây';
    resetForm();
    openModal('formModal');
    qs('#fieldName').focus();
}


function renderCategoryDropdown() {
    const fieldCat = qs('#fieldCat');
    const filterPills = qs('#filterPills');

    if (fieldCat) {
        let html = '<option value="">-- Chọn danh mục --</option>';

        state.categories.forEach(cat => {
            html += `
                <option value="${cat.categoryCode}">
                    ${escHtml(cat.categoryName)}
                </option>`;
        });

        fieldCat.innerHTML = html;
    }

    if (filterPills) {
        let htmlCat = `
            <button class="pill active" data-cat="all">
                Tất cả
            </button>`;

        state.categories.forEach(cat => {
            htmlCat += `
                <button class="pill" data-cat="${cat.categoryCode.toLowerCase()}">
                    ${badgeHtml(cat.categoryCode.toLowerCase())}
                </button>`;
        });

        filterPills.innerHTML = htmlCat;
    }
}

function openEditModal(id) {
    const plant = findPlant(id);
    if (!plant) return;

    state.editingName = plant.name;
    qs('#formModalTitle').textContent = '✏️ Chỉnh sửa cây';
    qs('#fieldName').value = plant.name;
    qs('#fieldCat').value = plant.category ? plant.category.toUpperCase() : '';
    qs('#fieldPrice').value = formatCurrencyInput(plant.price);
    qs('#fieldQuantity').value = plant.quantity
    qs('#fieldDate').value = plant.plantedDate;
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

async function savePlant() {
    if (!validateForm()) return;
    const name = qs('#fieldName').value.trim();
    const cat = qs('#fieldCat').value;
    const price = Math.round(parseCurrencyInput(qs('#fieldPrice').value));
    const quantity = parseInt(qs('#fieldQuantity').value, 10) || 0;
    const date = qs('#fieldDate').value;
    const desc = qs('#fieldDesc').value.trim();
    const image = qs('#fieldImg').value.trim();

    const requestBody = {
        name: name,
        categoryCode: cat,
        price: price,
        quantity: quantity,
        plantedDate: date,
        description: desc,
        imageUrl: image
    };

    try {
        const saveBtn = qs('#saveFormBtn')
        saveBtn.disabled = true;
        saveBtn.textContent = 'Đang lưu...'
        if (state.editingName !== null) {
            const response = await api(`${BASE_URL}/admin/plants/${state.editingName}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody)
            })
            if (!response.ok) throw new Error("Lỗi khi cập nhật cây");

            await fetchStat()
            showToast('✅ Đã cập nhật cây thành công!');
        } else {
            const response = await api(`${BASE_URL}/admin/plants`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody)
            });
            if (response.status === 400) throw new Error(`Không thể thêm, cây ${requestBody.name} đã tồn tại`)
            if (!response.ok) throw new Error('Có lỗi xảy ra, không thể thêm cây.')
            await fetchStat();
            showToast(`🌱 Đã thêm cây ${requestBody.name} thành công!`);
            state.currentPage = 1;
        }
    } catch (error) {
        showToast("Thất bại: " + error.message, 'error')
    } finally {
        const saveBtn = qs('#saveFormBtn')
        if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.textContent = "Lưu lại"
        }
    }



    closeModal('formModal');
    applyFilters({ retainScroll: true });
}

function openDeleteConfirm(id) {
    const plant = findPlant(id);
    if (!plant) return;
    state.deletingName = plant.name;
    qs('#confirmMsg').textContent = `Bạn có chắc muốn xóa cây "${plant.name}"? Hành động này không thể hoàn tác.`;
    closeModal('detailModal');
    openModal('confirmModal');
}

async function confirmDelete() {
    if (state.deletingName === null) return;
    const nameToDelete = state.deletingName;

    try {
        const btn = qs("#confirmDeleteBtn")
        if (btn) {
            btn.disabled = true;
            btn.textContent = 'Đang xóa...'
        }

        const response = await api(`${BASE_URL}/admin/plants/${encodeURIComponent(nameToDelete)}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) throw new Error('Không thể xóa cây từ máy chủ.');
        showToast(`Đã xóa "${nameToDelete}".`, 'warm')
        state.deletingName = null;
        closeModal('confirmModal')
        await fetchStat();
        await applyFilters({ retainScroll: true })
    } catch (error) {
        showToast("Xóa thất bại: " + error.message, 'error')
    } finally {
        const btn = qs("#confirmDeleteBtn")
        if (btn) {
            btn.disabled = false;
            btn.textContent = 'Xóa';
        }
    }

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
