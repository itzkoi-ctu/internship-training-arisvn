function initEvents() {
  /* Search */
  qs('#searchInput').addEventListener('input', e => {
    state.search = e.target.value;
    state.currentPage = 1;
    qs('#searchClear').style.display = state.search ? '' : 'none';
    applyFilters();
  });
  qs('#searchClear').addEventListener('click', () => {
    qs('#searchInput').value = '';
    state.search = '';
    qs('#searchClear').style.display = 'none';
    state.currentPage = 1;
    applyFilters();
    qs('#searchInput').focus();
  });

  /* Sort */
  qs('#sortSelect').addEventListener('change', e => {
    state.sort = e.target.value;
    state.currentPage = 1;
    applyFilters();
  });

  /* View toggle */
  qs('#btnTableView').addEventListener('click', () => setView('table'));
  qs('#btnGridView').addEventListener('click',  () => setView('grid'));

  /* Filter pills */
  qs('.filter-pills').addEventListener('click', e => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    qsAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    state.category    = pill.dataset.cat;
    state.currentPage = 1;
    applyFilters();
  });

  /* Add plant buttons */
  qs('#openAddModal').addEventListener('click', openAddModal);
  qs('#navAddBtn').addEventListener('click', e => {
    e.preventDefault();
    openAddModal();
    closeNavMenu();
  });
  qs('#openAddModalSection')?.addEventListener('click', openAddModal);

  /* Table & Grid click delegation */
  qs('#tableBody').addEventListener('click', onListClick);
  qs('#gridView').addEventListener('click',  onListClick);

  /* Pagination */
  

  /* Detail modal buttons */
  qs('#closeDetailModal').addEventListener('click', () => closeModal('detailModal'));
  qs('#detailEditBtn').addEventListener('click', e => {
    const id = +e.currentTarget.dataset.id;
    closeModal('detailModal');
    openEditModal(id);
  });
  qs('#detailDeleteBtn').addEventListener('click', e => {
    openDeleteConfirm(+e.currentTarget.dataset.id);
  });


  /* Image URL input preview */
  qs('#fieldImg').addEventListener('input', e => {
    updateImgPreview(e.target.value.trim());
  });



  /* Navbar hamburger */
  qs('#navHamburger').addEventListener('click', () => {
    qs('#navLinks').classList.toggle('open');
  });

  /* Close nav on link click (mobile) */
  qsAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeNavMenu);
  });

  /* Keyboard Shortcuts */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      ['confirmModal','formModal','detailModal'].forEach(id => {
        const el = qs(`#${id}`);
        if (el && el.style.display !== 'none') closeModal(id);
      });
    }
  });

  /* Enter key in form */
  qs('#fieldName').addEventListener('keydown',  e => { if (e.key === 'Enter') qs('#fieldCat').focus(); });
  qs('#fieldPrice').addEventListener('keydown', e => { if (e.key === 'Enter') qs('#fieldDate').focus(); });
}
function onListClick(e) {
  const action = e.target.closest('[data-action]');
  const nameEl = e.target.closest('[data-id]:not([data-action])');

  if (action) {
    const id = +action.dataset.id;
    if (action.dataset.action === 'edit')   openEditModal(id);
    if (action.dataset.action === 'delete') openDeleteConfirm(id);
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

  qsAll('.pill').forEach(p => p.classList.remove('active'));
  const activePill = qs(`.pill[data-cat="${state.category}"]`);
  if (activePill) activePill.classList.add('active');
}

function closeNavMenu() {
  qs('#navLinks').classList.remove('open');
}


function init() {
  loadFromStorage();
  syncUIWithState();
  initEvents();
}

// Khởi chạy ứng dụng
document.addEventListener('DOMContentLoaded', init);