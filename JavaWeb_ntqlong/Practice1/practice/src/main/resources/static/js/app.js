


/* 
   EVENT LISTENERS & INIT
    */
function initEvents() {
  const track = qs('#heroTrack');
  const dots = qsAll('.hero-dots .dot');
  const prevBtn = qs('#heroPrev');
  const nextBtn = qs('#heroNext');
  if (track) {
    let currentSlide = 0;
    const totalSlides = 2; // Chúng ta có 2 slides
    let slideInterval;

    const goToSlide = (index) => {
      currentSlide = index;
      track.style.transform = `translateX(-${currentSlide * 50}%)`;

      dots.forEach(dot => dot.classList.remove('active'));
      if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    };

    const nextSlide = () => goToSlide((currentSlide + 1) % totalSlides);
    const prevSlide = () => goToSlide((currentSlide - 1 + totalSlides) % totalSlides);

    nextBtn?.addEventListener('click', () => { nextSlide(); resetInterval(); });
    prevBtn?.addEventListener('click', () => { prevSlide(); resetInterval(); });

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        goToSlide(index);
        resetInterval();
      });
    });

    const startInterval = () => { slideInterval = setInterval(nextSlide, 15000); };
    const resetInterval = () => { clearInterval(slideInterval); startInterval(); };

    startInterval();
  }
  const debouncedSearch = debounce(async () => {
    applyFilters({ retainScroll: true });
  }, 300);

  /* Search */
  qs('#searchInput').addEventListener('input', e => {
    state.search = e.target.value;
    state.currentPage = 1;
    qs('#searchClear').style.display = state.search ? '' : 'none';
    debouncedSearch();
  });
  qs('#searchClear').addEventListener('click', () => {
    debouncedSearch.cancel();
    qs('#searchInput').value = '';
    state.search = '';
    qs('#searchClear').style.display = 'none';
    state.currentPage = 1;
    applyFilters({ retainScroll: true });
    qs('#searchInput').focus();
  });

  /* Sort */
  qs('#sortSelect').addEventListener('change', async e => {
    state.sort = e.target.value;
    state.currentPage = 1;

    await applyFilters();
    renderAllWithFeedback({ retainScroll: true })
  });

  const toggleFilterBtn = qs('#toggleFilterBtn');
  const advancedFilters = qs('#advancedFilters');
  const clearAdvancedFilters = qs('#clearAdvancedFilters');

  toggleFilterBtn?.addEventListener('click', () => {
    if (advancedFilters.style.display === 'none') {
      advancedFilters.style.display = 'flex';
      toggleFilterBtn.classList.add('active');
    } else {
      advancedFilters.style.display = 'none';
      toggleFilterBtn.classList.remove('active')
    }

    clearAdvancedFilters?.addEventListener('click', () => {
      qs('#filterDateFrom').value = '';
      qs('#filterDateTo').value = '';
      qs('#filterPriceMin').value = '';
      qs('#filterPriceMax').value = '';

      state.dateFrom = '';
      state.dateTo = '';
      state.priceMin = '';
      state.priceMax = '';
      state.currentPage = 1;

      applyFilters({ retainScroll: true });
    })
  });

  /* View toggle */
  qs('#btnTableView').addEventListener('click', () => setView('table'));
  qs('#btnGridView').addEventListener('click', () => setView('grid'));

  /* Filter pills */
  qs('.filter-pills').addEventListener('click', e => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    qsAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    state.category = pill.dataset.cat;
    state.currentPage = 1;
    applyFilters({ retainScroll: true });
  });

  qs('#filterDateFrom').addEventListener('change', e => {
    state.dateFrom = e.target.value;
    state.currentPage = 1;
    applyFilters({ retainScroll: true })
  })
  qs('#filterDateTo').addEventListener('change', e => {
    state.dateTo = e.target.value;
    state.currentPage = 1;
    applyFilters({ retainScroll: true })
  })


  qs('#filterPriceMin').addEventListener('input', e => {
    formatCurrencyField(e.target);
    state.priceMin = e.target.value;
    state.currentPage = 1;
    debouncedSearch();
  });

  qs('#filterPriceMax').addEventListener('input', e => {
    formatCurrencyField(e.target);
    state.priceMax = e.target.value;
    state.currentPage = 1;
    debouncedSearch();
  });

  /* Add plant buttons */
  qs('#openAddModal')?.addEventListener('click', openAddModal);
  qs('#openAddModalSection')?.addEventListener('click', openAddModal);
  qs('#navSearchBtn').addEventListener('click', e => {
    e.preventDefault();

    closeNavMenu();

    qs('#danh-sach').scrollIntoView({ behavior: 'smooth', block: 'start' });

    setTimeout(() => {
      qs('#searchInput').focus();
    }, 300);
  });
  /* Table & Grid click delegation */
  qs('#tableBody').addEventListener('click', onListClick);
  qs('#gridView').addEventListener('click', onListClick);

  /* Pagination */

  qs('#pagination').addEventListener('click', async e => {
    const btn = e.target.closest('button[data-page]');
    if (!btn || btn.disabled) return;
    const val = btn.dataset.page;
    const totalPages = state.totalPages;
    if (val === 'prev') state.currentPage = Math.max(1, state.currentPage - 1);
    else if (val === 'next') state.currentPage = Math.min(totalPages, state.currentPage + 1);
    else state.currentPage = +val;

    saveToStorage();
    await applyFilters({
      retainScroll: false,
      afterRender: () => qs('#danh-sach').scrollIntoView({ behavior: 'smooth', block: 'start' })
    });
  });


  qs('#navCartBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    fetchCart();
    openModal("cartModal")
  })
  qs('#closeCartModal')?.addEventListener('click', () => closeModal('cartModal'));


  //#ADD TO CART BTN
  qs('#addToCartBtn')?.addEventListener('click', async e => {
    const btn = e.currentTarget; 
    
    const id = +btn.dataset.id;
    if (!id || Number.isNaN(id)) {
      showToast('Lỗi: Không tìm thấy ID của cây cảnh này!', 'error');
      return;
    }
    const quantityToBuy = parseInt(qs('#buyQuantity').value, 10);
    const plant = findPlant(id);

    if (quantityToBuy < 1 || (plant && quantityToBuy > plant.quantity)) {
      showToast('Số lượng không hợp lệ hoặc vượt quá tồn kho', 'error');
      return;
    }

    try {
      btn.disabled = true;
      btn.textContent = 'Đang xử lý...';
      
      const url = `${BASE_URL}/carts/add/item`; 

      const response = await api(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plantId: id, quantity: quantityToBuy })
      });
      
      if (!response.ok) throw new Error("Lỗi kết nối đến máy chủ");
      const result = await response.json();
      
      if (result.status === 200) {
        showToast(`Đã thêm thành công vào giỏ hàng!`, 'success');
        closeModal('detailModal');
        if (typeof fetchCart === 'function') await fetchCart();
      } else {
        throw new Error(result.message || "Thêm thất bại");
      }

    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = '🛒 Thêm vào giỏ'; 
      }
    }
  });

  qs('#checkoutBtn')?.addEventListener('click', async e => {
          const url = `${BASE_URL}/carts/checkout`; 

    const response = await api(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }      });

      if (!response.ok) throw new Error("Lỗi kết nối đến máy chủ");

      const result = await response.json();
      if(result.status === 200) {
        showToast("Đã thanh toán thành công số tiền "+ result.data , 'success')
      }
  })

  qs('#cartItemsContainer')?.addEventListener('click', async e => {
      const target = e.target;
      const itemId = target.dataset.id;
      if (!itemId) return;

      if (target.classList.contains('cart-remove-btn')) {
          if (!confirm('Bỏ cây này khỏi giỏ?')) return;
          await callCartApi(`${BASE_URL}/carts/delete/item/${itemId}`, 'DELETE');
      }
      
      if (target.classList.contains('btn-plus')) {
          const currentQty = parseInt(target.previousElementSibling.textContent);
          await callCartApi(`${BASE_URL}/carts/update/item/${itemId}`, 'PUT', { quantity: currentQty + 1 });
      }

      if (target.classList.contains('btn-minus')) {
          const currentQty = parseInt(target.nextElementSibling.textContent);
          if (currentQty <= 1) {
              if (confirm('Bỏ cây này khỏi giỏ?')) {
                  await callCartApi(`${BASE_URL}/carts/delete/item/${itemId}`, 'DELETE');
              }
          } else {
              await callCartApi(`${BASE_URL}/carts/update/item/${itemId}`, 'PUT', { quantity: currentQty - 1 });
          }
      }
  });

  async function callCartApi(url, method, bodyObj = null) {
      try {
          const options = { method, headers: { 'Content-Type': 'application/json' } };
          if (bodyObj) options.body = JSON.stringify(bodyObj);
          
          const res = await api(url, options);
          if(res.status === 409) throw new Error("Số lượng trong giỏ vượt quá tồn kho")
          if (!res.ok) throw new Error("Lỗi xử lý giỏ hàng");
          
          await fetchCart(); 
      } catch (err) {
          showToast(err.message, "error");
      }
  }

  //BUY PLANTS
  // qs('#buyPlantBtn')?.addEventListener('click', async e => {
  //   const id = +e.currentTarget.dataset.id;
  //   const plant = findPlant(id);
  //   const quantityToBuy = parseInt(qs('#buyQuantity').value, 10);
  //   if (quantityToBuy < 1 || quantityToBuy > plant.quantity) {
  //     showToast('Số lượng không hợp lệ hoặc vượt quá tồn kho', 'error');
  //     return;
  //   }

  //   try {
  //     e.currentTarget.disabled = true;
  //     e.currentTarget.textContent = 'Đang xử lý...'
  //     const url = `${BASE_URL}/plants/${encodeURIComponent(plant.name)}/sell?quantity=${quantityToBuy}`;

  //     const response = await api(url, {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json'
  //       }
  //     });
  //     if (!response.ok) throw new Error("Lỗi kết nối đến máy chủ");
  //     const result = await response.json();
  //     if (response.status === 200) {
  //       showToast(`Đã mua thành công ${quantityToBuy} cây "${plant.name}"`, 'success');
  //       closeModal('detailModal');

  //       if (typeof fetchStat === 'function') await fetchStat();

  //       await applyFilters({ retainScroll: true })
  //     } else {
  //       throw new Error(result.message || "Mua cây thất bại");
  //     }

  //   } catch (error) {
  //     showToast(error.message, 'error');
  //   } finally {
  //     if (e.currentTarget) {
  //       e.currentTarget.disabled = false;
  //       e.currentTarget.textContent = 'Mua ngay'
  //     }
  //   }
  // })

  qs('#closeConfirmModal')?.addEventListener('click', () => closeModal('confirmModal'));
  qs('#cancelDeleteBtn')?.addEventListener('click', () => closeModal('confirmModal'));
  qs('#confirmDeleteBtn')?.addEventListener('click', confirmDelete);
  /* Detail modal buttons */
  qs('#closeDetailModal')?.addEventListener('click', () => closeModal('detailModal'));
  qs('#detailEditBtn')?.addEventListener('click', e => {
    const id = +e.currentTarget.dataset.id;
    closeModal('detailModal');
    openEditModal(id);
  });
  qs('#detailDeleteBtn')?.addEventListener('click', e => {
    openDeleteConfirm(+e.currentTarget.dataset.id);
  });

  /* Form modal */
  qs('#closeFormModal')?.addEventListener('click', () => closeModal('formModal'));
  qs('#cancelFormBtn')?.addEventListener('click', () => closeModal('formModal'));
  qs('#saveFormBtn')?.addEventListener('click', savePlant);

  qs('#fieldPrice')?.addEventListener('input', e => {
    formatCurrencyField(e.target);
  });

  /* Image URL input preview */
  qs('#fieldImg')?.addEventListener('input', e => {
    updateImgPreview(e.target.value.trim());
  });



  /* Navbar hamburger */
  qs('#navHamburger').addEventListener('click', () => {
    qs('#navLinks').classList.toggle('open');
  });

  /* Close nav on link click  */
  qsAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeNavMenu);
  });

  /* Keyboard Shortcuts */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      ['confirmModal', 'formModal', 'detailModal'].forEach(id => {
        const el = qs(`#${id}`);
        if (el && el.style.display !== 'none') closeModal(id);
      });
    }
  });

  /* Enter key in form */
  qs('#fieldName')?.addEventListener('keydown', e => { if (e.key === 'Enter') qs('#fieldCat').focus(); });
  qs('#fieldPrice')?.addEventListener('keydown', e => { if (e.key === 'Enter') qs('#fieldDate').focus(); });
}

function onListClick(e) {
  const action = e.target.closest('[data-action]');
  const nameEl = e.target.closest('[data-id]:not([data-action])');


  if (action) {
    const id = +action.dataset.id;
    if (action.dataset.action === 'edit') openEditModal(id);
    if (action.dataset.action === 'delete') openDeleteConfirm(id);
    if (action.dataset.action == 'buy') openDetailModal(id);
    return;
  }
  if (nameEl && nameEl.dataset.id) {
    openDetailModal(+nameEl.dataset.id);
  }
}
function syncUIWithState() {
  qs('#searchInput').value = state.search;
  qs('#searchClear').style.display = state.search ? '' : 'none';

  qs('#sortSelect').value = state.sort;

  qs('#filterDateFrom').value = state.dateFrom;
  qs('#filterDateTo').value = state.dateTo;

  qs('#filterPriceMin').value = state.priceMin || '';
  qs('#filterPriceMax').value = state.priceMax || '';



  qsAll('.pill').forEach(p => p.classList.remove('active'));
  const activePill = qs(`.pill[data-cat="${state.category}"]`);
  if (activePill) activePill.classList.add('active');
}

function closeNavMenu() {
  qs('#navLinks').classList.remove('open');
}

async function getAuth() {
  const response = await api(`${BASE_URL}/auth/me`, {
    method: 'GET'
  });

  const result = await response.json();

  state.isAdmin = result.data.roles.includes("ROLE_ADMIN");
  state.username = result.data.username;

}

async function init() {
  await getAuth();
  renderUser();
  await fetchCategories();
  if (typeof renderCategoryDropdown === 'function') renderCategoryDropdown();

  loadFromStorage();
  syncUIWithState();
  initEvents();

  const listSection = qs('#danh-sach');
  if (listSection) {
    listSection.classList.add('is-loading');
  }

  // await fetchCategories();
  // if (typeof renderCategoryDropdown === 'function') renderCategoryDropdown();
  await fetchStat();

  await fetchCart();
  setView(state.viewMode, { render: false });
  applyFilters({ loading: false, retainScroll: false });
}

document.addEventListener('DOMContentLoaded', init);
