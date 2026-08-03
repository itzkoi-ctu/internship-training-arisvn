(function initAdminUI(window) {
    'use strict';

    var Store = window.AdminStore;
    var Utils = window.AdminUtils;
    var dom = {};
    var chartInstances = {};
    var loadingState = {
        owners: false,
        pets: false,
        boarding: false,
        customerActive: false,
        customerHistory: false
    };

    function setLoadingState(target, isLoading) {
        if (Object.prototype.hasOwnProperty.call(loadingState, target)) {
            loadingState[target] = Boolean(isLoading);
        }
    }

    function buildSkeletonRows(columnCount, rowCount, extraCellFactory) {
        var rows = [];
        var totalRows = rowCount || 5;

        for (var rowIndex = 0; rowIndex < totalRows; rowIndex += 1) {
            var cells = [];

            for (var columnIndex = 0; columnIndex < columnCount; columnIndex += 1) {
                if (typeof extraCellFactory === 'function') {
                    cells.push(extraCellFactory(rowIndex, columnIndex));
                } else {
                    cells.push('<td class="skeleton-cell"><div class="skeleton-line' + (columnIndex === 0 ? ' skeleton-line--lg skeleton-line--mid' : columnIndex === 1 ? ' skeleton-line--mid' : ' skeleton-line--short') + '"></div></td>');
                }
            }

            rows.push('<tr class="skeleton-row">' + cells.join('') + '</tr>');
        }

        return rows.join('');
    }

    function buildEmptyStateRow(config) {
        var options = config || {};
        var iconId = options.iconId || 'i-paw';
        var title = options.title || 'Chua co du lieu';
        var message = options.message || '';
        var actionLabel = options.actionLabel || '';
        var action = options.action || '';
        var actionClass = options.actionClass || 'btn btn-primary';

        return [
            '<tr>',
            '    <td colspan="' + (options.colspan || 1) + '">',
            '        <div class="empty-state">',
            '            <div class="empty-state__art"><svg class="icon"><use href="#' + iconId + '"/></svg></div>',
            '            <div class="empty-state__title">' + Utils.escapeHtml(title) + '</div>',
            message ? '            <div class="empty-state__text">' + Utils.escapeHtml(message) + '</div>' : '',
            action ? '            <div class="empty-state__actions"><button class="' + actionClass + '" type="button" data-action="' + action + '">' + Utils.escapeHtml(actionLabel) + '</button></div>' : '',
            '        </div>',
            '    </td>',
            '</tr>'
        ].join('');
    }

    function cacheDom() {
        dom.sidebar = Utils.qs('#sidebar');
        dom.sidebarScrim = Utils.qs('#sidebarScrim');
        dom.mobileMenuBtn = Utils.qs('#mobileMenuBtn');
        dom.navButtons = Utils.qsAll('.sidebar .nav-btn[data-page]');
        dom.pages = Utils.qsAll('.page[data-page]');
        dom.modalOverlay = Utils.qs('#modalOverlay');
        dom.toastStack = Utils.qs('#toastStack');

        dom.ownersTableBody = Utils.qs('#ownersTableBody');
        dom.petsTableBody = Utils.qs('#petsTableBody');
        dom.boardingTableBody = Utils.qs('#boardingTableBody');
        dom.dashboardRecentBody = Utils.qs('#dashboardRecentBody');

        dom.ownersPagination = Utils.qs('#ownersPagination');
        dom.petsPagination = Utils.qs('#petsPagination');
        dom.boardingPagination = Utils.qs('#boardingPagination');

        dom.ownerSearchInput = Utils.qs('#ownerSearchInput');
        dom.petSearchInput = Utils.qs('#petSearchInput');
        dom.petOwnerFilter = Utils.qs('#petOwnerFilter');
        dom.boardingSearchInput = Utils.qs('#boardingSearchInput');
        dom.boardingDateFrom = Utils.qs('#boardingDateFrom');
        dom.boardingDateTo = Utils.qs('#boardingDateTo');

        dom.ownerForm = Utils.qs('#ownerForm');
        dom.petForm = Utils.qs('#petForm');
        dom.boardingForm = Utils.qs('#boardingForm');
        dom.returnPetForm = Utils.qs('#returnPetForm');
        dom.confirmDeleteBtn = Utils.qs('#confirmDeleteBtn');

        dom.ownerFormHasAccount = Utils.qs('#ownerFormHasAccount');
        dom.ownerAccountUsernameField = Utils.qs('#ownerAccountUsernameField');
        dom.ownerAccountPasswordField = Utils.qs('#ownerAccountPasswordField');
        dom.ownerAccountCheckboxLabel = Utils.qs('#modal-owner-form .checkbox-label span');
        dom.petFormOwner = Utils.qs('#petFormOwner');

        dom.petFormStatus = Utils.qs('#petFormStatus');
        dom.petFormImageUrl = Utils.qs('#petFormImageUrl');
        dom.boardingFormPet = Utils.qs('#boardingFormPet');
        dom.boardingDays = Utils.qs('#boardingDays');
        dom.baseFee = Utils.qs('#baseFee');
        dom.returnPetFee = Utils.qs('#returnPetFee');
        dom.lateFee = Utils.qs('#lateFee');
        dom.discountFee = Utils.qs('#discountFee');

        dom.reportYearInput = Utils.qs('#reportYearInput');
        dom.reportGroupBySelect = Utils.qs('#reportGroupBySelect');

        dom.myPetsTableBody = Utils.qs('#myPetsTableBody');
        dom.currentBoardingList = Utils.qs('#currentBoardingList');
        dom.historyTableBody = Utils.qs('#historyTableBody');
        dom.customerPetsPagination = Utils.qs('#customerPetsPagination');
        dom.customerActivePagination = Utils.qs('#customerActivePagination');
        dom.customerHistoryPagination = Utils.qs('#customerHistoryPagination');

        dom.boardingOwnerFilter = Utils.qs('#boardingOwnerFilter')
    }

    function ensureRuntimeScaffold() {
        ensurePetImageField();
        ensureDashboardTargets();
        ensureReportsTargets();
        ensureReportsToolbar();
        ensureBoardingDetailModal();

        if (Utils.qs('#petFormStatus')) {
            Utils.qs('#petFormStatus').disabled = true;
            Utils.qs('#petFormStatus').title = 'Trạng thái được tính từ phiếu gửi đang mở';
        }

        if (Utils.qs('#returnPetFee')) {
            Utils.qs('#returnPetFee').readOnly = true;
            Utils.qs('#returnPetFee').tabIndex = -1;
        }

        if (Utils.qs('#boardingDays')) {
            Utils.qs('#boardingDays').readOnly = true;
            Utils.qs('#boardingDays').tabIndex = -1;
        }

        if (Utils.qs('#baseFee')) {
            Utils.qs('#baseFee').readOnly = true;
            Utils.qs('#baseFee').tabIndex = -1;
        }

        if (Utils.qs('#lateFee')) {
            Utils.qs('#lateFee').readOnly = true;
            Utils.qs('#lateFee').tabIndex = -1;
        }

        if (Utils.qs('#discountFee')) {
            Utils.qs('#discountFee').readOnly = true;
            Utils.qs('#discountFee').tabIndex = -1;
        }
    }

    function ensurePetImageField() {
        var petForm = Utils.qs('#petForm');
        var statusField;

        if (!petForm || Utils.qs('#petFormImageUrl')) {
            return;
        }

        statusField = Utils.qs('#petFormStatus', petForm);

        if (!statusField || !statusField.closest('.field')) {
            return;
        }

        statusField.closest('.field').insertAdjacentHTML('beforebegin', [
            '<div class="field field--full" id="petFormImageField">',
            '    <label for="petFormImageUrl">Image URL</label>',
            '    <input type="url" id="petFormImageUrl" placeholder="https://example.com/pet.jpg">',
            '</div>'
        ].join(''));
    }

    function ensureDashboardTargets() {
        // All dashboard element IDs are defined directly in HTML — no runtime injection needed
    }

    function ensureReportsTargets() {
        // All reports element IDs are defined directly in HTML — no runtime injection needed
    }

    function ensureReportsToolbar() {
        // Reports toolbar is defined directly in HTML — no runtime injection needed
    }

    function ensureBoardingDetailModal() {
        if (!dom.modalOverlay || Utils.qs('#modal-boarding-detail')) {
            return;
        }

        dom.modalOverlay.insertAdjacentHTML('beforeend', [
            '<div class="modal" id="modal-boarding-detail" role="dialog" aria-modal="true" aria-labelledby="boardingDetailTitle" hidden>',
            '    <div class="modal-header">',
            '        <h3 class="modal-title" id="boardingDetailTitle">Chi tiết phiếu gửi</h3>',
            '        <button class="modal-close" data-action="close-modal" aria-label="Đóng"><svg class="icon"><use href="#i-close" /></svg></button>',
            '    </div>',
            '    <div class="modal-body">',
            '        <input type="hidden" id="boardingDetailRecordId">',
            '        <dl class="detail-list">',
            '            <div class="detail-row"><dt>Thú cưng</dt><dd id="boardingDetailPet">-</dd></div>',
            '            <div class="detail-row"><dt>Chủ nuôi</dt><dd id="boardingDetailOwner">-</dd></div>',
            '            <div class="detail-row"><dt>Trạng thái</dt><dd id="boardingDetailStatus">-</dd></div>',
            '            <div class="detail-row"><dt>Check-in</dt><dd id="boardingDetailCheckIn">-</dd></div>',
            '            <div class="detail-row"><dt>Dự kiến trả</dt><dd id="boardingDetailExpected">-</dd></div>',
            '            <div class="detail-row"><dt>Trả thực tế</dt><dd id="boardingDetailActual">-</dd></div>',
            '            <div class="detail-row"><dt>Base fee</dt><dd id="boardingDetailBaseFee">-</dd></div>',
            '            <div class="detail-row"><dt>Late fee</dt><dd id="boardingDetailLateFee">-</dd></div>',
            '            <div class="detail-row"><dt>Discount fee</dt><dd id="boardingDetailDiscountFee">-</dd></div>',
            '            <div class="detail-row"><dt>Total fee</dt><dd id="boardingDetailTotalFee">-</dd></div>',
            '            <div class="detail-row"><dt>Ghi chú phiếu</dt><dd id="boardingDetailNotesText">-</dd></div>',
            '        </dl>',
            '        <div class="panel panel--flush">',
            '            <div class="panel-header">',
            '                <h4 class="panel-title">Care notes</h4>',
            '                <span class="count-pill" id="boardingDetailNoteCount">0</span>',
            '            </div>',
            '            <div id="boardingDetailNotes"></div>',
            '        </div>',
            '        <div class="field field--full">',
            '            <label for="boardingDetailNoteInput">Thêm ghi chú chăm sóc</label>',
            '            <textarea id="boardingDetailNoteInput" rows="3" placeholder="Nhập ghi chú mới..."></textarea>',
            '        </div>',
            '    </div>',
            '    <div class="modal-footer">',
            '        <button class="btn btn-ghost" data-action="close-modal">Đóng</button>',
            '        <button class="btn btn-primary" id="boardingDetailSaveNoteBtn" data-action="save-care-note">Lưu ghi chú</button>',
            '        <button class="btn btn-primary" id="boardingDetailCheckoutBtn" data-action="open-return-from-detail">Trả thú cưng</button>',
            '    </div>',
            '</div>'
        ].join(''));
    }

    function syncFilterInputs() {
        var state = Store.state;

        if (dom.ownerSearchInput) {
            dom.ownerSearchInput.value = state.owners.search;
        }

        if (dom.petSearchInput) {
            dom.petSearchInput.value = state.pets.search;
        }

        if (dom.petOwnerFilter) {
            dom.petOwnerFilter.value = state.pets.ownerFilterId == null ? '' : String(state.pets.ownerFilterId);
        }

        if (dom.boardingSearchInput) {
            dom.boardingSearchInput.value = state.boarding.keyword;
        }

        if (dom.boardingTypeFilter) {
            dom.boardingTypeFilter.value = state.boarding.type;
        }

        if (dom.boardingOwnerFilter) {
            dom.boardingOwnerFilter.value = state.boarding.ownerId == null ? '' : String(state.boarding.ownerId);
        }

        if (dom.boardingDateFrom) {
            dom.boardingDateFrom.value = state.boarding.fromDate;
        }

        if (dom.boardingDateTo) {
            dom.boardingDateTo.value = state.boarding.toDate;
        }

        if (dom.reportYearInput) {
            dom.reportYearInput.value = state.reports.year;
        }

        if (dom.reportGroupBySelect) {
            dom.reportGroupBySelect.value = state.reports.groupBy;
        }
    }

    function init() {
        cacheDom();
        ensureRuntimeScaffold();
        cacheDom();
        syncFilterInputs();
        closeModal();
        closeSidebar();
    }

    function setSidebarOpen(isOpen) {
        if (dom.sidebar) {
            dom.sidebar.classList.toggle('is-open', isOpen);
        }

        if (dom.sidebarScrim) {
            dom.sidebarScrim.classList.toggle('is-active', isOpen);
            dom.sidebarScrim.hidden = !isOpen;
        }

        document.body.classList.toggle('is-sidebar-open', isOpen);
    }

    function toggleSidebar() {
        setSidebarOpen(!(dom.sidebar && dom.sidebar.classList.contains('is-open')));
    }

    function closeSidebar() {
        setSidebarOpen(false);
    }

    function openModal(modalId) {
        var target = Utils.qs('#' + modalId);
        if (!dom.modalOverlay || !target) return;

        // Đảm bảo chỉ 1 modal hiển thị
        Utils.qsAll('.modal', dom.modalOverlay).forEach(modal => {
            modal.hidden = modal.id !== modalId;
        });

        dom.modalOverlay.hidden = false;
        Store.state.ui.activeModal = modalId;

        // Focus
        setTimeout(() => {
            const first = Utils.qs('input, select, textarea, button:not([data-action="close-modal"])', target);
            if (first) first.focus();
        }, 10);
    }

    function closeModal() {
        if (!dom.modalOverlay) return;

        Utils.qsAll('.modal', dom.modalOverlay).forEach(modal => {
            modal.hidden = true;
        });

        dom.modalOverlay.hidden = true;
        Store.state.ui.activeModal = null;
    }

    function showToast(message, type) {
        var toast = document.createElement('div');
        var tone = type || 'success';

        if (!dom.toastStack) {
            return;
        }

        toast.className = 'toast toast--' + tone;
        toast.innerHTML = [
            '<div class="toast-title">', Utils.escapeHtml(tone === 'error' ? 'Có lỗi xảy ra' : 'Thông báo'), '</div>',
            '<div class="toast-body">', Utils.escapeHtml(message || ''), '</div>'
        ].join('');

        dom.toastStack.appendChild(toast);

        window.setTimeout(function removeToast() {
            toast.remove();
        }, 3200);
    }

    function clearFormErrors(form) {
        if (!form) {
            return;
        }

        Utils.qsAll('.field-error', form).forEach(function resetError(errorNode) {
            errorNode.textContent = '';
            errorNode.classList.remove('is-visible');
        });

        Utils.qsAll('input, select, textarea', form).forEach(function resetValidity(field) {
            field.setCustomValidity('');
            field.classList.remove('is-invalid');
        });
    }

    function setFieldError(fieldId, message) {
        var errorNode = Utils.qs('#' + fieldId + 'Error');
        var inputNode = Utils.qs('#' + fieldId);

        if (errorNode) {
            errorNode.textContent = message || '';
            if (message) {
                errorNode.classList.add('is-visible');
            } else {
                errorNode.classList.remove('is-visible');
            }
        }

        if (inputNode) {
            if (message) {
                inputNode.classList.add('is-invalid');
            } else {
                inputNode.classList.remove('is-invalid');
            }
        }
    }

    function renderNavigation() {
        var activePage = Utils.qs('#page-my-pets') ? Store.state.customerActivePage : Store.state.activePage;

        dom.navButtons.forEach(function markButton(button) {
            button.classList.toggle('is-active', button.dataset.page === activePage);
        });

        dom.pages.forEach(function markPage(page) {
            var isActive = page.dataset.page === activePage;

            page.hidden = !isActive;
            page.classList.toggle('is-active', isActive);
        });
    }

    function renderSegmentedFilters() {
        Utils.qsAll('[data-role="dash-filter"] .segmented-btn').forEach(function markButton(button) {
            button.classList.toggle('is-active', button.dataset.filter === Store.state.dashboard.recentFilter);
        });

        Utils.qsAll('#petTypeTabs .tab').forEach(function markPetType(button) {
            button.classList.toggle('is-active', button.dataset.type === Store.state.pets.type);
        });

        Utils.qsAll('#boardingTabs .tab').forEach(function markBoardingTab(button) {
            button.classList.toggle('is-active', button.dataset.status === Store.state.boarding.status);
        });
    }

    function buildPetCell(name, subtitle, type, imageUrl) {
        var avatar = imageUrl
            ? '<img class="pet-avatar pet-avatar--img" src="' + Utils.escapeHtml(imageUrl) + '" alt="" loading="lazy" onerror="this.onerror=null; this.outerHTML=\'<span class=\\\'pet-avatar\\\'>' + Utils.escapeHtml(Utils.getPetEmoji(type)) + '</span>\';">'
            : '<span class="pet-avatar">' + Utils.getPetEmoji(type) + '</span>';

        return [
            '<div class="pet-cell">',
            avatar,
            '    <div>',
            '        <strong>', Utils.escapeHtml(name || '-'), '</strong>',
            subtitle ? '<span class="cell-sub">' + Utils.escapeHtml(subtitle) + '</span>' : '',
            '    </div>',
            '</div>'
        ].join('');
    }

    function buildActionButton(action, id, title, iconId, extraClass) {
        return [
            '<button class="icon-btn', extraClass ? ' ' + extraClass : '', '" data-action="', action, '" data-id="', id, '" title="', Utils.escapeHtml(title), '">',
            '    <svg class="icon"><use href="#', iconId, '" /></svg>',
            '</button>'
        ].join('');
    }

    function renderPagination(container, pageData, target) {
        var currentPage = pageData.currentPage || pageData.page || 1;
        var totalPages = Math.max(1, pageData.totalPages || 1);
        var visiblePages = Utils.getVisiblePages(currentPage, totalPages, 5);

        if (!container) {
            return;
        }

        container.innerHTML = [
            '<button class="page-btn" data-action="change-page" data-target="', target, '" data-page="', Math.max(1, currentPage - 1), '" ', currentPage === 1 ? 'disabled' : '', '>',
            '    <svg class="icon"><use href="#i-chevron-left" /></svg>',
            '</button>',
            visiblePages.map(function pageButton(page) {
                return '<button class="page-num ' + (page === currentPage ? 'is-active' : '') + '" data-action="change-page" data-target="' + target + '" data-page="' + page + '">' + page + '</button>';
            }).join(''),
            '<span class="page-info mono">', currentPage, '/', totalPages, '</span>',
            '<button class="page-btn" data-action="change-page" data-target="', target, '" data-page="', Math.min(totalPages, currentPage + 1), '" ', currentPage === totalPages ? 'disabled' : '', '>',
            '    <svg class="icon"><use href="#i-chevron-right" /></svg>',
            '</button>'
        ].join('');
    }

    function renderDashboard() {
        var data = Store.state.dashboard.data || Store.createEmptyDashboard();

        renderSegmentedFilters();

        updateText('#dashboardCurrentBoarding', Utils.formatNumber(data.currentBoardingCount, '0'));
        updateText('#dashboardCheckInsToday', Utils.formatNumber(data.checkInsToday, '0'));
        updateText('#dashboardCheckOutsToday', Utils.formatNumber(data.checkOutsToday, '0'));
        updateText('#dashboardLateCheckOuts', Utils.formatNumber(data.lateCheckOuts, '0'));

        // Highlight cảnh báo trả trễ
        var lateCard = Utils.qs('#dashboardLateCard');
        if (lateCard) {
            lateCard.classList.toggle('stat-card--warning', data.lateCheckOuts > 0);
        }

        updateText('#dashboardCareNoteCount', Utils.formatNumber((data.todayCareNotes || []).length, '0'));

        renderDashboardRecentTable();
        renderTodayCareNotes();
    }

    function renderDashboardRecentTable() {
        var items = Store.getDashboardRecentBoardings();

        if (!dom.dashboardRecentBody) {
            return;
        }

        if (!items.length) {
            dom.dashboardRecentBody.innerHTML = '<tr><td colspan="6" class="mono">Chưa có hoạt động nào.</td></tr>';
            return;
        }

        dom.dashboardRecentBody.innerHTML = items.map(function mapRecent(record) {
            var statusMeta = Utils.getStatusMeta(record.status);
            var feeText = record.totalFee != null ? Utils.formatCurrency(record.totalFee) : '—';
            var petDisplayName = record.petName || '—';
            if (record.isPetDeleted) {
                petDisplayName += ' (Đã xóa)';
            }
            var ownerDisplayName = record.ownerName || '—';
            if (record.isOwnerDeleted) {
                ownerDisplayName += ' (Đã xóa)';
            }

            return [
                '<tr>',
                '    <td data-label="Thú cưng">', buildPetCell(petDisplayName, record.status === 'RETURNED' ? 'Đã hoàn tất' : 'Đang được chăm sóc', record.petType || 'Other'), '</td>',
                '    <td data-label="Chủ nuôi">', Utils.escapeHtml(ownerDisplayName), '</td>',
                '    <td class="mono" data-label="Check-in">', Utils.formatDate(record.checkInDate), '</td>',
                '    <td data-label="Trạng thái"><span class="', statusMeta.className, '">', statusMeta.label, '</span></td>',
                '    <td class="mono" data-label="Phí">', feeText, '</td>',
                '    <td class="col-actions">', buildActionButton('view-boarding', record.recordId, 'Xem chi tiết', 'i-eye'), '</td>',
                '</tr>'
            ].join('');
        }).join('');
    }

    function renderTodayCareNotes() {
        var data = Store.state.dashboard.data || Store.createEmptyDashboard();
        var notes = data.todayCareNotes || [];
        var listNode = Utils.qs('#dashboardCareNotesList');

        if (!listNode) {
            return;
        }

        if (!notes.length) {
            listNode.innerHTML = '<li class="care-note-empty">Chưa có ghi chú nào hôm nay.</li>';
            return;
        }

        listNode.innerHTML = notes.map(function mapNote(note) {
            var timeStr = note.createdAt ? Utils.formatDate(note.createdAt, 'HH:mm') : '';
            return [
                '<li class="care-note-item">',
                '    <div class="care-note-header">',
                '        <span class="care-note-pet">', Utils.escapeHtml(note.petName || '—'), '</span>',
                '        <span class="care-note-time mono">', timeStr, '</span>',
                '    </div>',
                '    <p class="care-note-text">', Utils.escapeHtml(note.note || ''), '</p>',
                '</li>'
            ].join('');
        }).join('');
    }

    function renderOwners() {
        var pageData = Store.getOwnersPageData();
        var petCountMap = Store.getOwnerPetCountMap();

        updateText('#ownersCount', Utils.formatNumber(pageData.totalElements, '0'));

        if (!dom.ownersTableBody) {
            return;
        }

        if (loadingState.owners) {
            dom.ownersTableBody.innerHTML = buildSkeletonRows(7, 5);
        } else if (!pageData.items.length) {
            dom.ownersTableBody.innerHTML = buildEmptyStateRow({
                colspan: 7,
                iconId: 'i-user',
                title: 'Chưa có chủ nuôi',
                message: Store.state.owners.search
                    ? 'Không tìm thấy chủ nuôi phù hợp với bộ lọc hiện tại.'
                    : 'Hãy thêm chủ nuôi đầu tiên để bắt đầu quản lý hồ sơ.',
                action: Store.state.owners.search ? 'clear-owner-search' : 'add-owner',
                actionLabel: Store.state.owners.search ? 'Xóa tìm kiếm' : 'Thêm chủ nuôi đầu tiên'
            });
        } else {
            dom.ownersTableBody.innerHTML = pageData.items.map(function mapOwner(owner, index) {
                var accountMeta = Utils.getAccountMeta(Boolean(owner.hasAccount));
                var rowIndex = (pageData.currentPage - 1) * Store.state.owners.pageSize + index + 1;
                var petCount = owner.petCount != null ? owner.petCount : (petCountMap[owner.id] || 0);

                return [
                    '<tr>',
                    '    <td class="col-index mono">', rowIndex, '</td>',
                    '    <td data-label="Họ tên"><strong>', Utils.escapeHtml(owner.name || '-'), '</strong></td>',
                    '    <td class="mono" data-label="Điện thoại">', Utils.escapeHtml(owner.phone || '-'), '</td>',
                    '    <td data-label="Email">', Utils.escapeHtml(owner.email || '-'), '</td>',
                    '    <td data-label="Thú cưng"><span class="pet-count"><svg class="icon icon-sm"><use href="#i-paw" /></svg>', petCount, '</span></td>',
                    '    <td data-label="Tài khoản"><span class="', accountMeta.className, '">', accountMeta.label, '</span></td>',
                    '    <td class="col-actions">',
                    buildActionButton('view-owner', owner.id, 'Xem chi tiết', 'i-eye'),
                    buildActionButton('edit-owner', owner.id, 'Chỉnh sửa', 'i-edit'),
                    buildActionButton('delete-owner', owner.id, 'Xóa', 'i-trash', 'icon-btn--danger'),
                    '    </td>',
                    '</tr>'
                ].join('');
            }).join('');
        }

        renderPagination(dom.ownersPagination, pageData, 'owners');
    }

    function renderPets() {
        var pageData = Store.getPetsPageData();
        var subtitle = Utils.qs('#page-pets .page-subtitle');
        var hasOwnerFilter = Boolean(Store.state.pets.ownerFilterId);
        var hasSearchOrType = Boolean((Store.state.pets.search || '').trim()) || Store.state.pets.type !== 'all';

        renderSegmentedFilters();
        renderPetOwnerFilterOptions();

        if (subtitle) {
            subtitle.textContent = hasOwnerFilter
                ? 'Đang lọc theo chủ nuôi: ' + Store.state.pets.ownerFilterName
                : 'Hồ sơ thú cưng đang theo dõi';
        }

        if (!dom.petsTableBody) {
            return;
        }

        if (loadingState.pets) {
            dom.petsTableBody.innerHTML = buildSkeletonRows(9, 5, function petSkeletonCell(rowIndex, columnIndex) {
                if (columnIndex === 1) {
                    return '<td class="skeleton-cell"><div style="display:flex;align-items:center;gap:12px"><span class="skeleton-avatar"></span><div style="display:flex;flex-direction:column;gap:8px;width:100%"><span class="skeleton-line skeleton-line--lg skeleton-line--mid"></span><span class="skeleton-line skeleton-line--short"></span></div></div></td>';
                }

                if (columnIndex === 7) {
                    return '<td class="skeleton-cell"><span class="skeleton-chip"></span></td>';
                }

                return '<td class="skeleton-cell"><div class="skeleton-line' + (columnIndex === 2 ? ' skeleton-line--mid' : ' skeleton-line--short') + '"></div></td>';
            });
        } else if (!pageData.items.length) {
            dom.petsTableBody.innerHTML = buildEmptyStateRow({
                colspan: 9,
                iconId: 'i-paw',
                title: 'Chưa có thú cưng',
                message: hasSearchOrType || hasOwnerFilter
                    ? 'Không tìm thấy thú cưng phù hợp với bộ lọc hiện tại.'
                    : 'Hãy thêm thú cưng đầu tiên để bắt đầu theo dõi hồ sơ.',
                action: hasSearchOrType || hasOwnerFilter ? 'clear-pet-search' : 'add-pet',
                actionLabel: hasSearchOrType || hasOwnerFilter ? 'Xóa bộ lọc' : 'Thêm thú cưng đầu tiên'
            });
        } else {
            dom.petsTableBody.innerHTML = pageData.items.map(function mapPet(pet, index) {
                var rowIndex = (pageData.currentPage - 1) * Store.state.pets.pageSize + index + 1;
                var statusMeta = Utils.getStatusMeta(Store.getPetCurrentStatus(pet.id));

                return [
                    '<tr>',
                    '    <td class="col-index mono">', rowIndex, '</td>',
                    '    <td data-label="Thú cưng">', buildPetCell(pet.name, '', pet.type, pet.imageUrl), '</td>',
                    '    <td data-label="Loại"><span class="tag tag--type">', Utils.escapeHtml(pet.type || '-'), '</span></td>',
                    '    <td data-label="Giống">', Utils.escapeHtml(pet.breed || '-'), '</td>',
                    '    <td class="mono" data-label="Tuổi">', pet.age != null ? Utils.escapeHtml(String(pet.age)) + ' tuổi' : '-', '</td>',
                    '    <td class="mono" data-label="Cân nặng">', pet.weight != null ? Utils.escapeHtml(String(pet.weight)) + ' kg' : '-', '</td>',
                    '    <td data-label="Chủ nuôi">', Utils.escapeHtml(pet.ownerName || '-'), '</td>',
                    '    <td data-label="Trạng thái"><span class="', statusMeta.className, '">', statusMeta.label, '</span></td>',
                    '    <td class="col-actions">',
                    buildActionButton('edit-pet', pet.id, 'Chỉnh sửa', 'i-edit'),
                    buildActionButton('delete-pet', pet.id, 'Xóa', 'i-trash', 'icon-btn--danger'),
                    '    </td>',
                    '</tr>'
                ].join('');
            }).join('');
        }

        renderPagination(dom.petsPagination, pageData, 'pets');
        renderOwnerSelectOptions();
        renderBoardingPetOptions();
    }

    function renderBoarding() {
        var counts = Store.getBoardingStatusCounts();
        var state = Store.state.boarding;
        var pageData = {
            currentPage: state.page,
            totalPages: state.totalPages
        };
        var hasFilters = Boolean((state.keyword || '').trim()) || state.status !== 'all' || state.type !== 'all' || state.ownerId || state.fromDate || state.toDate;

        renderSegmentedFilters();
        renderBoardingOwnerFilterOptions();

        updateBoardingTabLabel('all', counts.all);
        updateBoardingTabLabel('active', counts.active);
        updateBoardingTabLabel('returned', counts.returned);

        if (!dom.boardingTableBody) {
            return;
        }

        if (loadingState.boarding) {
            dom.boardingTableBody.innerHTML = buildSkeletonRows(8, 5, function boardingSkeletonCell(rowIndex, columnIndex) {
                if (columnIndex === 1) {
                    return '<td class="skeleton-cell"><div style="display:flex;align-items:center;gap:12px"><span class="skeleton-avatar"></span><div style="display:flex;flex-direction:column;gap:8px;width:100%"><span class="skeleton-line skeleton-line--lg skeleton-line--mid"></span><span class="skeleton-line skeleton-line--short"></span></div></div></td>';
                }

                if (columnIndex === 6) {
                    return '<td class="skeleton-cell"><span class="skeleton-chip"></span></td>';
                }

                return '<td class="skeleton-cell"><div class="skeleton-line' + (columnIndex === 2 ? ' skeleton-line--mid' : ' skeleton-line--short') + '"></div></td>';
            });
        } else if (!state.items.length) {
            dom.boardingTableBody.innerHTML = buildEmptyStateRow({
                colspan: 8,
                iconId: 'i-clipboard',
                title: 'Chưa có phiếu gửi',
                message: hasFilters
                    ? 'Không tìm thấy phiếu gửi phù hợp với bộ lọc hiện tại.'
                    : 'Hãy tạo phiếu gửi đầu tiên để bắt đầu theo dõi.',
                action: hasFilters ? 'clear-boarding-filters' : 'add-boarding',
                actionLabel: hasFilters ? 'Xóa bộ lọc' : 'Tạo phiếu gửi đầu tiên'
            });
        } else {
            dom.boardingTableBody.innerHTML = state.items.map(function mapRecord(record, index) {
                var rowIndex = (state.page - 1) * state.pageSize + index + 1;
                var statusMeta = Utils.getStatusMeta(record.status);
                var petDisplayName = record.petName || '-';
                if (record.isPetDeleted) {
                    petDisplayName += ' (Đã xóa)';
                }
                var ownerDisplayName = record.ownerName || '-';
                if (record.isOwnerDeleted) {
                    ownerDisplayName += ' (Đã xóa)';
                }

                return [
                    '<tr>',
                    '    <td class="col-index mono">', rowIndex, '</td>',
                    '    <td data-label="Thú cưng">', buildPetCell(petDisplayName, inferPetType(record.petId), inferPetType(record.petId)), '</td>',
                    '    <td data-label="Chủ nuôi">', Utils.escapeHtml(ownerDisplayName), '</td>',
                    '    <td class="mono" data-label="Check-in">', Utils.formatDate(record.checkInDate), '</td>',
                    '    <td class="mono" data-label="Thực tế trả">', Utils.formatDate(record.actualCheckOut), '</td>',
                    '    <td class="mono" data-label="Tổng phí">', Utils.formatCurrency(record.totalFee), '</td>',
                    '    <td data-label="Trạng thái"><span class="', statusMeta.className, '">', statusMeta.label, '</span></td>',
                    '    <td class="col-actions">',
                    buildActionButton('view-boarding', record.id, 'Xem chi tiết', 'i-eye'),
                    record.status === 'BOARDING'
                        ? buildActionButton('return-boarding', record.id, 'Trả thú cưng', 'i-check-circle', 'icon-btn--success')
                        : '',
                    '    </td>',
                    '</tr>'
                ].join('');
            }).join('');
        }

        renderPagination(dom.boardingPagination, pageData, 'boarding');
    }

    function renderReports() {
        var overview = Store.getReportOverview();

        updateText('#reportsSubtitle', 'Phân tích dữ liệu năm ' + Store.state.reports.year);
        updateText('#reportsTotalRevenue', Utils.formatCurrency(overview.totalRevenue, '0 VND'));
        updateText('#reportsTotalBoardings', Utils.formatNumber(overview.totalBoardings, '0'));
        updateText('#reportsAvgStay', (overview.averageLengthOfStay || 0).toFixed(1) + ' ngày');
        updateText('#reportsLateRate', (overview.lateReturnRate || 0).toFixed(1) + '%');
        updateText('#reportsRevenueTitle', Store.state.reports.groupBy === 'quarter' ? 'Doanh thu theo quý' : 'Doanh thu theo tháng');

        updateText('#reportsAiSummaryText', Store.state.reports.aiSummary || 'Nhan nut "Tom tat bang AI" de tao mot doan dien giai ngan tu so lieu hien co.');
        updateText('#reportsAiSummaryStatus', Store.state.reports.aiSummary ? 'Da tao' : 'San sang');
        renderRevenueChart('reportsRevenueChart', 'reportsRevenue', Store.state.reports.revenue, Store.state.reports.groupBy);
        renderDistributionList('reportsDistributionList', overview.petDistribution || []);
        renderTopOwners(overview.topOwners || []);
        renderTopPets(overview.topPets || []);
    }

    function renderTopOwners(owners) {
        var tbody = Utils.qs('#reportsTopOwnersBody');

        if (!tbody) {
            return;
        }

        if (!owners.length) {
            tbody.innerHTML = '<tr><td colspan="4" class="mono">Chưa có dữ liệu.</td></tr>';
            return;
        }

        tbody.innerHTML = owners.map(function mapOwner(owner, index) {
            return [
                '<tr>',
                '    <td class="mono">', (index + 1), '</td>',
                '    <td>', Utils.escapeHtml(owner.ownerName || '—'), '</td>',
                '    <td class="mono">', Utils.formatNumber(owner.totalBoardings, '0'), '</td>',
                '    <td class="mono">', Utils.formatCurrency(owner.totalRevenue, '0 VND'), '</td>',
                '</tr>'
            ].join('');
        }).join('');
    }

    function renderTopPets(pets) {
        var tbody = Utils.qs('#reportsTopPetsBody');

        if (!tbody) {
            return;
        }

        if (!pets.length) {
            tbody.innerHTML = '<tr><td colspan="4" class="mono">Chưa có dữ liệu.</td></tr>';
            return;
        }

        tbody.innerHTML = pets.map(function mapPet(pet, index) {
            return [
                '<tr>',
                '    <td class="mono">', (index + 1), '</td>',
                '    <td>', buildPetCell(pet.petName || '—', pet.breed || '', pet.type || 'Other'), '</td>',
                '    <td>', Utils.escapeHtml(Utils.getTypeLabel(pet.type)), '</td>',
                '    <td class="mono">', Utils.formatNumber(pet.totalBoardings, '0'), '</td>',
                '</tr>'
            ].join('');
        }).join('');
    }

    function renderRevenueChart(canvasId, chartKey, revenueSeries, groupBy) {
        var canvas = Utils.qs('#' + canvasId);
        var series = revenueSeries || [];

        if (!canvas || typeof Chart === 'undefined') {
            return;
        }

        var maxRevenue = Math.max.apply(null, [1].concat(series.map(function getValue(item) {
            return Utils.asNumber(item.revenue, 0);
        })));

        var labels = series.map(function mapLabel(item) {
            return (groupBy === 'quarter' ? 'Q' : 'T') + item.period;
        });

        var values = series.map(function mapValue(item) {
            return Utils.asNumber(item.revenue, 0);
        });

        var barColors = series.map(function mapColor(item) {
            var revenue = Utils.asNumber(item.revenue, 0);
            return (revenue === maxRevenue && revenue > 0) ? '#c68a34' : '#d2dbd7';
        });

        var hoverColors = series.map(function mapHoverColor(item) {
            var revenue = Utils.asNumber(item.revenue, 0);
            return (revenue === maxRevenue && revenue > 0) ? '#ad7529' : '#3d6d63';
        });

        var existingChart = chartInstances[chartKey];

        if (existingChart) {
            existingChart.seriesData = series;
            existingChart.groupByType = groupBy;
            existingChart.data.labels = labels;
            existingChart.data.datasets[0].data = values;
            existingChart.data.datasets[0].backgroundColor = barColors;
            existingChart.data.datasets[0].hoverBackgroundColor = hoverColors;
            existingChart.update();
            return;
        }

        var chart = new Chart(canvas.getContext('2d'), {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    data: values,
                    backgroundColor: barColors,
                    hoverBackgroundColor: hoverColors,
                    borderRadius: {topLeft: 5, topRight: 5, bottomLeft: 2, bottomRight: 2},
                    borderSkipped: false,
                    minBarLength: 6,
                    categoryPercentage: 0.9,
                    barPercentage: 0.9
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {duration: 220},
                plugins: {
                    legend: {display: false},
                    tooltip: {
                        backgroundColor: '#12211d',
                        padding: 8,
                        displayColors: false,
                        callbacks: {
                            title: function buildTitle(items) {
                                var chartInstance = chartInstances[chartKey];
                                var currentSeries = (chartInstance && chartInstance.seriesData) ? chartInstance.seriesData : series;
                                var currentGroupBy = (chartInstance && chartInstance.groupByType) ? chartInstance.groupByType : groupBy;
                                var item = currentSeries[items[0].dataIndex] || {};
                                return (currentGroupBy === 'quarter' ? 'Quý ' : 'Tháng ') + (item.period != null ? item.period : '');
                            },
                            label: function buildLabel(item) {
                                return Utils.formatCurrency(item.parsed.y);
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {display: false},
                        border: {display: false},
                        ticks: {font: {family: "'IBM Plex Mono', monospace", size: 10.5}, color: '#8a9994'}
                    },
                    y: {
                        display: false,
                        beginAtZero: true
                    }
                }
            }
        });
        chart.seriesData = series;
        chart.groupByType = groupBy;
        chartInstances[chartKey] = chart;
    }

    function renderDistributionList(listId, items) {
        var listNode = Utils.qs('#' + listId);

        if (!listNode) {
            return;
        }

        if (!items.length) {
            listNode.innerHTML = '<li><span class="dist-label">Chua co du lieu</span><span class="dist-value mono">0</span></li>';
            return;
        }

        listNode.innerHTML = items.map(function mapDistribution(item) {
            var label = Utils.getPetEmoji(item.type) + ' ' + Utils.getTypeLabel(item.type);
            var percent = Math.round(Utils.asNumber(item.percentage, 0));

            return [
                '<li>',
                '    <span class="dist-label">', Utils.escapeHtml(label), '</span>',
                '    <span class="dist-track"><span class="dist-fill" style="--w:', percent, '%"></span></span>',
                '    <span class="dist-value mono">', Utils.formatNumber(item.count, '0'), ' <em>', percent, '%</em></span>',
                '</li>'
            ].join('');
        }).join('');
    }

    function renderOwnerDetail(detail) {
        var pets = detail && detail.pets ? detail.pets : [];
        var accountMeta = Utils.getAccountMeta(Boolean(detail && detail.hasAccount));

        updateHtml('#ownerDetailName', Utils.escapeHtml(detail && detail.name || '-'));
        updateHtml('#ownerDetailPhone', Utils.escapeHtml(detail && detail.phone || '-'));
        updateHtml('#ownerDetailEmail', Utils.escapeHtml(detail && detail.email || '-'));
        updateHtml('#ownerDetailAddress', Utils.escapeHtml(detail && detail.address || '-'));
        updateHtml('#ownerDetailAccount', '<span class="' + accountMeta.className + '">' + accountMeta.label + '</span>');
        updateHtml('#ownerDetailPets', pets.length
            ? pets.map(function mapPet(pet) {
                return '<span class="pet-chip">' + Utils.escapeHtml(Utils.getPetEmoji(pet.type) + ' ' + pet.name) + '</span>';
            }).join('')
            : '<span class="mono">Chưa có thú cưng</span>');
    }

    function renderOwnerForm(owner) {
        var hasAccount = Boolean(owner && owner.hasAccount);

        clearFormErrors(dom.ownerForm);

        updateText('#ownerFormTitle', owner ? 'Cập nhật chủ nuôi' : 'Thêm chủ nuôi');
        setInputValue('#ownerFormId', owner && owner.id || '');

        if (!owner) {
            var draft = null;
            try {
                var draftJson = localStorage.getItem('draft_ownerForm');
                if (draftJson) draft = JSON.parse(draftJson);
            } catch (e) {
            }

            if (draft) {
                setInputValue('#ownerFormName', draft.name || '');
                setInputValue('#ownerFormPhone', draft.phone || '');
                setInputValue('#ownerFormEmail', draft.email || '');
                setInputValue('#ownerFormAddress', draft.address || '');
                setInputValue('#ownerAccountUsername', '');
                setInputValue('#ownerAccountPassword', '');
                hasAccount = Boolean(draft.createAccount);
            } else {
                setInputValue('#ownerFormName', '');
                setInputValue('#ownerFormPhone', '');
                setInputValue('#ownerFormEmail', '');
                setInputValue('#ownerFormAddress', '');
                setInputValue('#ownerAccountUsername', '');
                setInputValue('#ownerAccountPassword', '');
            }
        } else {
            setInputValue('#ownerFormName', owner.name || '');
            setInputValue('#ownerFormPhone', owner.phone || '');
            setInputValue('#ownerFormEmail', owner.email || '');
            setInputValue('#ownerFormAddress', owner.address || '');
            setInputValue('#ownerAccountUsername', '');
            setInputValue('#ownerAccountPassword', '');
        }

        if (dom.ownerFormHasAccount) {
            dom.ownerFormHasAccount.checked = hasAccount;
            dom.ownerFormHasAccount.disabled = hasAccount;

        }

        if (dom.ownerAccountCheckboxLabel) {
            dom.ownerAccountCheckboxLabel.textContent = hasAccount
                ? 'Chủ nuôi đã có tài khoản customer'
                : 'Tạo tài khoản customer cho chủ nuôi';
        }

        toggleOwnerAccountFields(hasAccount, hasAccount);
    }

    function toggleOwnerAccountFields(isChecked, accountAlreadyExists) {
        if (dom.ownerAccountUsernameField) {
            dom.ownerAccountUsernameField.hidden = accountAlreadyExists || !isChecked;
        }

        if (dom.ownerAccountPasswordField) {
            dom.ownerAccountPasswordField.hidden = accountAlreadyExists || !isChecked;
        }
    }

    function renderPetForm(pet) {
        var status = pet ? Store.getPetCurrentStatus(pet.id) : 'AT_HOME';

        clearFormErrors(dom.petForm);
        renderOwnerSelectOptions(pet && pet.ownerId);

        updateText('#petFormTitle', pet ? 'Cập nhật thú cưng' : 'Thêm thú cưng');
        setInputValue('#petFormId', pet && pet.id || '');

        if (!pet) {
            var draft = null;
            try {
                var draftJson = localStorage.getItem('draft_petForm');
                if (draftJson) draft = JSON.parse(draftJson);
            } catch (e) {
            }

            if (draft) {
                setInputValue('#petFormName', draft.name || '');
                setInputValue('#petFormBreed', draft.breed || '');
                setInputValue('#petFormAge', draft.age != null ? draft.age : '');
                setInputValue('#petFormWeight', draft.weight != null ? draft.weight : '');
                setInputValue('#petFormType', draft.type || 'Dog');
                setInputValue('#petFormImageUrl', draft.imageUrl || '');
            } else {
                setInputValue('#petFormName', '');
                setInputValue('#petFormBreed', '');
                setInputValue('#petFormAge', '');
                setInputValue('#petFormWeight', '');
                setInputValue('#petFormType', 'Dog');
                setInputValue('#petFormImageUrl', '');
            }
        } else {
            setInputValue('#petFormName', pet.name || '');
            setInputValue('#petFormBreed', pet.breed || '');
            setInputValue('#petFormAge', pet.age != null ? pet.age : '');
            setInputValue('#petFormWeight', pet.weight != null ? pet.weight : '');
            setInputValue('#petFormType', pet.type || 'Dog');
            setInputValue('#petFormImageUrl', pet.imageUrl || '');
        }

        if (dom.petFormStatus) {
            dom.petFormStatus.value = status === 'BOARDING' ? 'boarding' : 'home';
        }
    }

    function renderBoardingForm() {
        var today = Utils.toDateInputValue(new Date());

        clearFormErrors(dom.boardingForm);

        var draft = null;
        try {
            var draftJson = localStorage.getItem('draft_boardingForm');
            if (draftJson) draft = JSON.parse(draftJson);
        } catch (e) {
        }

        if (draft) {
            renderBoardingPetOptions(draft.petId);
            updateText('#boardingFormTitle', 'Tạo phiếu gửi');
            setInputValue('#boardingFormCheckin', today);
            setInputValue('#boardingFormExpected', today);
            setInputValue('#boardingFormPrice', draft.pricePerDay || '');
            setInputValue('#boardingFormNote', draft.notes || '');
        } else {
            renderBoardingPetOptions();
            updateText('#boardingFormTitle', 'Tạo phiếu gửi');
            setInputValue('#boardingFormCheckin', today);
            setInputValue('#boardingFormExpected', today);
            setInputValue('#boardingFormPrice', '');
            setInputValue('#boardingFormNote', '');
        }
    }

    function renderBoardingPetOptions(selectedPetId) {
        var options = Store.getAvailablePetsForBoarding();

        if (!dom.boardingFormPet) {
            return;
        }

        if (!options.length) {
            dom.boardingFormPet.innerHTML = '<option value="">Không còn thú cưng sẵn sàng gửi</option>';
            return;
        }

        dom.boardingFormPet.innerHTML = ['<option value="">Chọn thú cưng</option>'].concat(options.map(function mapOption(pet) {
            var selected = String(selectedPetId || '') === String(pet.id) ? ' selected' : '';
            return '<option value="' + pet.id + '"' + selected + '>' + Utils.escapeHtml(pet.name + ' - ' + (pet.ownerName || '')) + '</option>';
        })).join('');
    }

    function renderOwnerSelectOptions(selectedOwnerId) {
        if (!dom.petFormOwner) {
            return;
        }

        dom.petFormOwner.innerHTML = ['<option value="">Chọn chủ nuôi</option>'].concat((Store.state.owners.all || []).map(function mapOwner(owner) {
            var selected = String(selectedOwnerId || '') === String(owner.id) ? ' selected' : '';
            return '<option value="' + owner.id + '"' + selected + '>' + Utils.escapeHtml(owner.name + ' - ' + (owner.phone || '')) + '</option>';
        })).join('');
    }

    function renderBoardingOwnerFilterOptions() {
        if (!dom.boardingOwnerFilter) {
            return;
        }

        dom.boardingOwnerFilter.innerHTML = ['<option value="">Tất cả chủ nuôi</option>'].concat((Store.state.owners.all || []).map(function mapOwner(owner) {
            var selected = String(Store.state.boarding.ownerId || '') === String(owner.id) ? ' selected' : '';
            return '<option value="' + owner.id + '"' + selected + '>' + Utils.escapeHtml(owner.name + ' - ' + (owner.phone || '')) + '</option>';
        })).join('');
    }

    function renderPetOwnerFilterOptions() {
        if (!dom.petOwnerFilter) {
            return;
        }

        dom.petOwnerFilter.innerHTML = ['<option value="">Tất cả chủ nuôi</option>'].concat((Store.state.owners.all || []).map(function mapOwner(owner) {
            var selected = String(Store.state.pets.ownerFilterId || '') === String(owner.id) ? ' selected' : '';
            return '<option value="' + owner.id + '"' + selected + '>' + Utils.escapeHtml(owner.name + ' - ' + (owner.phone || '')) + '</option>';
        })).join('');
    }

    function renderReturnModal(record) {
        var defaultDate = Utils.toDateInputValue(new Date());

        setInputValue('#returnPetRecordId', record.id);
        updateText('#returnPetSummary', (record.petName || '-') + ' - ' + (record.ownerName || '-'));
        setInputValue('#returnPetDate', defaultDate);
        clearReturnPreview();
    }


    function clearReturnPreview() {
        setNumberValue(dom.boardingDays, '');
        setNumberValue(dom.baseFee, '');
        setNumberValue(dom.lateFee, '');
        setNumberValue(dom.discountFee, '');
        setNumberValue(dom.returnPetFee, '');
        setFieldPlaceholder(dom.boardingDays, '-');
        setFieldPlaceholder(dom.baseFee, '-');
        setFieldPlaceholder(dom.lateFee, '-');
        setFieldPlaceholder(dom.discountFee, '-');
        setFieldPlaceholder(dom.returnPetFee, '-');
    }

    function setReturnPreviewLoading() {
        clearReturnPreview();
        setFieldPlaceholder(dom.boardingDays, 'Dang tinh...');
        setFieldPlaceholder(dom.baseFee, 'Dang tinh...');
        setFieldPlaceholder(dom.lateFee, 'Dang tinh...');
        setFieldPlaceholder(dom.discountFee, 'Dang tinh...');
        setFieldPlaceholder(dom.returnPetFee, 'Dang tinh...');
    }

    function renderReturnPreview(preview) {
        setNumberValue(dom.boardingDays, preview && preview.boardingDays);
        setNumberValue(dom.baseFee, preview && preview.baseFee);
        setNumberValue(dom.lateFee, preview && preview.lateFee);
        setNumberValue(dom.discountFee, preview && preview.discountFee);
        setNumberValue(dom.returnPetFee, preview && preview.totalFee);
    }

    function setNumberValue(field, value) {
        if (!field) {
            return;
        }

        field.value = value == null || value === '' ? '' : value;
    }

    function setFieldPlaceholder(field, placeholder) {
        if (!field) {
            return;
        }

        field.placeholder = placeholder || '';
    }

    function renderBoardingDetail(detail) {
        var careNotes = detail && detail.careNotes ? detail.careNotes : [];
        var owner = detail && detail.pet && detail.pet.owner ? detail.pet.owner : null;
        var pet = detail && detail.pet ? detail.pet : null;
        var statusMeta = Utils.getStatusMeta(detail && detail.status);
        var notesContainer = Utils.qs('#boardingDetailNotes');
        var checkoutBtn = Utils.qs('#boardingDetailCheckoutBtn');

        var petName = pet ? pet.name : '';
        if (detail && detail.isPetDeleted && petName) {
            petName += ' (Đã xóa)';
        }
        var ownerName = owner ? owner.name : '';
        if (detail && detail.isOwnerDeleted && ownerName) {
            ownerName += ' (Đã xóa)';
        }

        setInputValue('#boardingDetailRecordId', detail && detail.id || '');
        updateText('#boardingDetailTitle', pet ? 'Phiếu gửi - ' + petName : 'Chi tiết phiếu gửi');
        updateHtml('#boardingDetailPet', pet ? buildPetCell(petName, pet.type, pet.type) : '-');
        updateText('#boardingDetailOwner', ownerName || '-');
        updateHtml('#boardingDetailStatus', '<span class="' + statusMeta.className + '">' + statusMeta.label + '</span>');
        updateText('#boardingDetailCheckIn', Utils.formatDate(detail && detail.checkInDate));
        updateText('#boardingDetailExpected', Utils.formatDate(detail && detail.expectedCheckOutDate));
        updateText('#boardingDetailActual', Utils.formatDate(detail && detail.actualCheckOut));
        updateText('#boardingDetailBaseFee', Utils.formatCurrency(detail && detail.baseFee));
        updateText('#boardingDetailLateFee', Utils.formatCurrency(detail && detail.lateFee));
        updateText('#boardingDetailDiscountFee', Utils.formatCurrency(detail && detail.discountFee));
        updateText('#boardingDetailTotalFee', Utils.formatCurrency(detail && detail.totalFee));
        updateText('#boardingDetailNotesText', detail && detail.notes || '-');
        updateText('#boardingDetailNoteCount', Utils.formatNumber(careNotes.length, '0'));
        var isReturned = detail && detail.status === 'RETURNED';
        var saveNoteBtn = Utils.qs('#boardingDetailSaveNoteBtn');
        var noteInput = Utils.qs('#boardingDetailNoteInput');

        if (saveNoteBtn) {
            saveNoteBtn.disabled = isReturned;
        }
        if (noteInput) {
            noteInput.value = '';
            noteInput.disabled = isReturned;
            noteInput.placeholder = isReturned ? 'Không thể thêm ghi chú cho phiếu đã trả.' : 'Nhập ghi chú mới...';
        }

        if (checkoutBtn) {
            checkoutBtn.disabled = isReturned;
            checkoutBtn.hidden = !detail || detail.status !== 'BOARDING';
            checkoutBtn.dataset.id = detail && detail.id ? detail.id : '';
        }

        if (notesContainer) {
            notesContainer.innerHTML = careNotes.length
                ? '<div class="care-timeline">' + careNotes.map(function mapNote(note) {
                var activity = Utils.detectCareActivity(note.note);
                return [
                    '<div class="care-timeline-item">',
                    '    <div class="care-timeline-icon" title="', Utils.escapeHtml(activity.label), '">', activity.emoji, '</div>',
                    '    <div class="care-timeline-content">',
                    '        <div class="care-timeline-activity">', Utils.escapeHtml(activity.label), '</div>',
                    '        <div class="care-timeline-text">', Utils.escapeHtml(note.note || ''), '</div>',
                    '        <div class="care-timeline-time">',
                    '            <svg class="icon" style="width: 12px; height: 12px;"><use href="#i-clock" /></svg>',
                    '            ', Utils.formatDateTime(note.createdAt),
                    '        </div>',
                    '    </div>',
                    '</div>'
                ].join('');
            }).join('') + '</div>'
                : '<p class="mono">Chưa có ghi chú chăm sóc.</p>';
        }
    }

    function renderDeleteConfirm(config) {
        Store.state.ui.deleteTarget = config || null;
        updateText('#confirmDeleteText', config && config.message || 'Bạn có chắc chắn muốn xóa dữ liệu này?');
    }

    function exportReportsExcel() {
        var overview = Store.getReportOverview();
        var year = Store.state.reports.year;
        var csvRows = [];

        // Header
        csvRows.push('Báo cáo năm ' + year);
        csvRows.push('');

        // Tổng quan
        csvRows.push('Tổng doanh thu,' + (overview.totalRevenue || 0));
        csvRows.push('Tổng lượt lưu trú,' + (overview.totalBoardings || 0));
        csvRows.push('Lưu trú trung bình (ngày),' + (overview.averageLengthOfStay || 0));
        csvRows.push('Tỷ lệ trả trễ (%),' + (overview.lateReturnRate || 0));
        csvRows.push('');

        // Doanh thu
        csvRows.push('Doanh thu theo ' + (Store.state.reports.groupBy === 'quarter' ? 'quý' : 'tháng'));
        csvRows.push('Kỳ,Doanh thu');
        (Store.state.reports.revenue || []).forEach(function addRevRow(item) {
            csvRows.push(item.period + ',' + (item.revenue || 0));
        });
        csvRows.push('');

        // Top chủ nuôi
        csvRows.push('Top khách hàng thân thiết');
        csvRows.push('Tên,Lượt gửi,Doanh thu');
        (overview.topOwners || []).forEach(function addOwnerRow(owner) {
            csvRows.push(owner.ownerName + ',' + owner.totalBoardings + ',' + owner.totalRevenue);
        });
        csvRows.push('');

        // Top pet
        csvRows.push('Top thú cưng gửi nhiều nhất');
        csvRows.push('Tên,Loại,Lượt gửi');
        (overview.topPets || []).forEach(function addPetRow(pet) {
            csvRows.push(pet.petName + ',' + (pet.type || '') + ',' + pet.totalBoardings);
        });

        var csvContent = '\uFEFF' + csvRows.join('\n');
        var blob = new Blob([csvContent], {type: 'text/csv;charset=utf-8;'});
        var link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'bao-cao-' + year + '.csv';
        link.click();
        URL.revokeObjectURL(link.href);
    }

    function exportReportsPdf() {
        window.print();
    }

    function renderAll() {
        syncFilterInputs();
        renderNavigation();
        renderSegmentedFilters();
        renderDashboard();
        renderOwners();
        renderPets();
        renderBoarding();
        renderReports();
    }

    function updateText(selector, value) {
        var node = Utils.qs(selector);

        if (node) {
            node.textContent = value == null ? '' : value;
        }
    }

    function updateHtml(selector, html) {
        var node = Utils.qs(selector);

        if (node) {
            node.innerHTML = html == null ? '' : html;
        }
    }

    function setInputValue(selector, value) {
        var node = Utils.qs(selector);

        if (node) {
            node.value = value == null ? '' : value;
        }
    }

    function updateBoardingTabLabel(status, count) {
        var tab = Utils.qs('#boardingTabs .tab[data-status="' + status + '"]');
        var labelMap = {
            all: 'Tất cả',
            active: 'Đang gửi',
            returned: 'Đã trả'
        };

        if (tab) {
            tab.innerHTML = labelMap[status] + ' <span class="count-pill">' + count + '</span>';
        }
    }

    function inferPetType(petId) {
        var pet = Store.findPetById(petId);
        return pet && pet.type ? pet.type : 'Other';
    }

    function sumRevenue(items) {
        return (items || []).reduce(function sum(total, item) {
            return total + Utils.asNumber(item.revenue, 0);
        }, 0);
    }

    /*
       CUSTOMER — render
     */

    function renderCustomerAll() {
        renderNavigation();
        renderCustomerMyPets();
        renderCustomerCurrentBoarding();
        renderCustomerHistory();
    }

    function renderCustomerMyPets() {
        var pageData = Store.getCustomerPetsPageData();
        var pets = pageData.items;
        var stats = Store.getCustomerOverviewStats();

        Utils.qsAll('#petTypeTabs .tab').forEach(function markType(button) {
            button.classList.toggle('is-active', button.dataset.type === Store.state.customer.pets.type);
        });

        updateText('#customerPetCount', Utils.formatNumber(stats.totalPets, '0'));
        updateText('#customerPetTabCount', Utils.formatNumber(stats.totalPets, '0'));
        updateText('#customerActiveCount', Utils.formatNumber(stats.activeBoardingCount, '0'));
        updateText('#customerTotalStays', Utils.formatNumber(stats.totalStays, '0'));

        if (!dom.myPetsTableBody) {
            return;
        }

        if (!pets.length) {
            dom.myPetsTableBody.innerHTML = '<tr><td colspan="8" class="mono">Không tìm thấy thú cưng phù hợp.</td></tr>';
            if (dom.customerPetsPagination) dom.customerPetsPagination.innerHTML = '';
            return;
        }

        dom.myPetsTableBody.innerHTML = pets.map(function mapPet(pet, index) {
            var rowIndex = (pageData.currentPage - 1) * pageData.pageSize + index + 1;
            var statusMeta = Utils.getStatusMeta(pet.currentStatus);

            return [
                '<tr>',
                '    <td class="col-index mono">', rowIndex, '</td>',
                '    <td data-label="Thú cưng">', buildPetCell(pet.name, '', pet.type, pet.imageUrl), '</td>',
                '    <td data-label="Loại"><span class="tag tag--type">', Utils.escapeHtml(pet.type || '-'), '</span></td>',
                '    <td data-label="Giống">', Utils.escapeHtml(pet.breed || '-'), '</td>',
                '    <td class="mono" data-label="Tuổi">', pet.age != null ? Utils.escapeHtml(String(pet.age)) + ' tuổi' : '-', '</td>',
                '    <td class="mono" data-label="Cân nặng">', pet.weight != null ? Utils.escapeHtml(String(pet.weight)) + ' kg' : '-', '</td>',
                '    <td data-label="Trạng thái"><span class="', statusMeta.className, '">', statusMeta.label, '</span></td>',
                '    <td class="col-actions">', buildActionButton('view-pet', pet.id, 'Xem chi tiết', 'i-eye'), '</td>',
                '</tr>'
            ].join('');
        }).join('');

        renderPagination(dom.customerPetsPagination, pageData, 'customer-pets');
    }

    function renderCustomerCurrentBoarding() {
        var records = Store.getCustomerActiveBoardings();
        var pageData = Store.state.customer.boarding.active;

        updateText('#currentBoardingCount', Utils.formatNumber(pageData.totalElements, '0'));

        if (!dom.currentBoardingList) {
            return;
        }

        if (!records.length) {
            dom.currentBoardingList.innerHTML = '<p class="mono">Hiện không có thú cưng nào đang gửi.</p>';
            if (dom.customerActivePagination) dom.customerActivePagination.innerHTML = '';
            return;
        }

        dom.currentBoardingList.innerHTML = records.map(function mapRecord(record) {
            var pet = Store.findCustomerPetById(record.petId);
            var typeLabel = pet ? pet.type : '';
            var noteCount = (Store.state.customer.careNotesCache[record.id] || []).length;

            var daysBoarded = record.daysBoardedSoFar != null ? record.daysBoardedSoFar : 0;
            var remainingDays = record.remainingDays != null ? record.remainingDays : 0;
            var estimatedCost = record.estimatedTotalCost != null ? Utils.formatCurrency(record.estimatedTotalCost) : '0 VND';
            var discount = record.discountFee != null ? Utils.formatCurrency(record.discountFee) : '0 VND';

            return [
                '<div class="boarding-card" data-id="', record.id, '">',
                '    <div class="boarding-card-head">',
                '        <span class="boarding-card-avatar">', Utils.getPetEmoji(typeLabel), '</span>',
                '        <div class="boarding-card-name">',
                '            <strong>', Utils.escapeHtml(record.petName || '-'), '</strong>',
                typeLabel ? '<span class="tag tag--type">' + Utils.escapeHtml(typeLabel) + '</span>' : '',
                '            <span class="tag tag--coral">Đang gửi</span>',
                '        </div>',
                '    </div>',
                '    <div class="boarding-card-meta">',
                '        <svg class="icon"><use href="#i-calendar" /></svg>',
                '        <span>Check-in: <span class="mono">', Utils.formatDate(record.checkInDate), '</span></span>',
                '    </div>',
                '    <div class="boarding-card-details">',
                '        <div class="boarding-card-detail-item">',
                '            <span class="label">Đã gửi</span>',
                '            <span class="value mono">', daysBoarded, ' ngày</span>',
                '        </div>',
                '        <div class="boarding-card-detail-item">',
                '            <span class="label">Còn lại</span>',
                '            <span class="value mono">', remainingDays, ' ngày</span>',
                '        </div>',
                '        <div class="boarding-card-detail-item">',
                '            <span class="label">Phí dự kiến</span>',
                '            <span class="value mono">', estimatedCost, '</span>',
                '        </div>',
                '        <div class="boarding-card-detail-item">',
                '            <span class="label">Giảm giá</span>',
                '            <span class="value mono">', discount, '</span>',
                '        </div>',
                '    </div>',
                record.notes ? [
                    '    <div class="pinned-note">',
                    '        <svg class="icon icon-sm"><use href="#i-pin" /></svg>',
                    '        <span>', Utils.escapeHtml(record.notes), '</span>',
                    '    </div>'
                ].join('') : '',
                '    <button class="care-note-toggle" data-action="view-boarding-detail" data-id="', record.id, '">',
                '        <svg class="icon icon-sm"><use href="#i-note" /></svg>',
                '        Xem ghi chú chăm sóc (', noteCount, ')',
                '    </button>',
                '</div>'
            ].join('');
        }).join('');

        renderPagination(dom.customerActivePagination, pageData, 'customerActive');
    }

    function renderCustomerHistory() {
        var records = Store.getCustomerHistoryBoardings();
        var pageData = Store.state.customer.boarding.history;

        updateText('#historyCount', Utils.formatNumber(pageData.totalElements, '0'));

        if (!dom.historyTableBody) {
            return;
        }

        if (!records.length) {
            dom.historyTableBody.innerHTML = '<tr><td colspan="8" class="mono">Chưa có lịch sử gửi nào.</td></tr>';
            if (dom.customerHistoryPagination) dom.customerHistoryPagination.innerHTML = '';
            return;
        }

        dom.historyTableBody.innerHTML = records.map(function mapRecord(record, index) {
            var pet = Store.findCustomerPetById(record.petId);
            var days = Utils.daysBetween(record.checkInDate, record.actualCheckOut);
            var lateFee = Utils.asNumber(record.lateFee, 0);
            var actualIndex = (pageData.page - 1) * pageData.pageSize + index + 1;

            return [
                '<tr>',
                '    <td class="col-index mono">', actualIndex, '</td>',
                '    <td data-label="Thú cưng">', buildPetCell(record.petName, '', pet ? pet.type : ''), '</td>',
                '    <td class="mono" data-label="Check-in">', Utils.formatDate(record.checkInDate), '</td>',
                '    <td class="mono" data-label="Ngày trả">', Utils.formatDate(record.actualCheckOut), '</td>',
                '    <td class="mono" data-label="Số ngày">', days != null ? days + ' ngày' : '-', '</td>',
                '    <td class="mono" data-label="Tổng phí">', Utils.formatCurrency(record.totalFee), '</td>',
                '    <td class="mono" data-label="Phụ thu trễ">', lateFee > 0 ? '+' + Utils.formatCurrency(lateFee) : '-', '</td>',
                '    <td class="col-actions">', buildActionButton('view-boarding-detail', record.id, 'Xem chi tiết', 'i-eye'), '</td>',
                '</tr>'
            ].join('');
        }).join('');

        renderPagination(dom.customerHistoryPagination, pageData, 'customerHistory');
    }

    function renderCustomerBoardingDetail(record, careNotes) {
        var pet = record ? Store.findCustomerPetById(record.petId) : null;
        var statusMeta = Utils.getStatusMeta(record && record.status);
        var days = record ? Utils.daysBetween(record.checkInDate, record.actualCheckOut) : null;
        var lateFee = Utils.asNumber(record && record.lateFee, 0);
        var feeText;
        var listNode = Utils.qs('#bdCareNotes');

        if (!record || record.status === 'BOARDING') {
            feeText = 'Chua tinh';
        } else {
            feeText = Utils.formatCurrency(record.totalFee);
            if (lateFee > 0) {
                feeText += ' (gom phu thu tre ' + Utils.formatCurrency(lateFee) + ')';
            }
        }

        updateText('#bdPet', (record ? record.petName : '-') + (pet ? ' (' + pet.type + ')' : ''));
        updateText('#bdCheckin', Utils.formatDate(record && record.checkInDate));
        updateText('#bdActual', Utils.formatDate(record && record.actualCheckOut));
        updateText('#bdDays', days != null ? days + ' ngay' : '-');
        updateText('#bdFee', feeText);
        updateHtml('#bdStatus', '<span class="' + statusMeta.className + '">' + statusMeta.label + '</span>');
        updateText('#bdNote', (record && record.notes) || 'Không có ghi chú.');
        updateText('#bdDailyPrice', Utils.asNumber(record.pricePerDay))

        if (listNode) {
            listNode.innerHTML = (careNotes && careNotes.length)
                ? '<div class="care-timeline">' + careNotes.map(function mapNote(note) {
                var activity = Utils.detectCareActivity(note.note);
                return [
                    '<div class="care-timeline-item">',
                    '    <div class="care-timeline-icon" title="', Utils.escapeHtml(activity.label), '">', activity.emoji, '</div>',
                    '    <div class="care-timeline-content">',
                    '        <div class="care-timeline-activity">', Utils.escapeHtml(activity.label), '</div>',
                    '        <div class="care-timeline-text">', Utils.escapeHtml(note.note || ''), '</div>',
                    '        <div class="care-timeline-time">',
                    '            <svg class="icon" style="width: 12px; height: 12px;"><use href="#i-clock" /></svg>',
                    '            ', Utils.formatDateTime(note.createdAt),
                    '        </div>',
                    '    </div>',
                    '</div>'
                ].join('');
            }).join('') + '</div>'
                : '<p class="mono">Chưa có ghi chú chăm sóc.</p>';
        }
    }

    function renderCustomerPetDetail(pet, records) {
        records = records || [];
        var statusMeta = Utils.getStatusMeta(pet && pet.currentStatus);
        var lastRecord = records.slice().sort(function sortByCheckIn(left, right) {
            return new Date(right.checkInDate) - new Date(left.checkInDate);
        })[0];

        updateText('#petDetailTitle', Utils.getPetEmoji(pet && pet.type) + ' ' + ((pet && pet.name) || '-'));
        updateText('#pdType', (pet && pet.type) || '-');
        updateText('#pdBreed', (pet && pet.breed) || '-');
        updateText('#pdAge', pet && pet.age != null ? pet.age + ' tuổi' : '-');
        updateText('#pdWeight', pet && pet.weight != null ? pet.weight + ' kg' : '-');
        updateHtml('#pdStatus', '<span class="' + statusMeta.className + '">' + statusMeta.label + '</span>');
        updateText('#pdLastStay', lastRecord
            ? Utils.formatDate(lastRecord.checkInDate) + ' → ' + (lastRecord.actualCheckOut ? Utils.formatDate(lastRecord.actualCheckOut) : Utils.formatDate(lastRecord.expectedCheckOutDate))
            : '-');
        updateText('#pdTotalStays', records.length + ' lần');
    }

    window.AdminUI = {
        init: init,
        cacheDom: cacheDom,
        setLoadingState: setLoadingState,
        renderAll: renderAll,
        renderNavigation: renderNavigation,
        renderSegmentedFilters: renderSegmentedFilters,
        renderDashboard: renderDashboard,
        renderOwners: renderOwners,
        renderPets: renderPets,
        renderBoarding: renderBoarding,
        renderReports: renderReports,
        renderOwnerDetail: renderOwnerDetail,
        renderOwnerForm: renderOwnerForm,
        renderPetForm: renderPetForm,
        renderBoardingForm: renderBoardingForm,
        renderReturnModal: renderReturnModal,
        clearReturnPreview: clearReturnPreview,
        setReturnPreviewLoading: setReturnPreviewLoading,
        renderReturnPreview: renderReturnPreview,
        renderBoardingDetail: renderBoardingDetail,
        renderDeleteConfirm: renderDeleteConfirm,
        toggleOwnerAccountFields: toggleOwnerAccountFields,
        openModal: openModal,
        closeModal: closeModal,
        showToast: showToast,
        clearFormErrors: clearFormErrors,
        setFieldError: setFieldError,
        setSidebarOpen: setSidebarOpen,
        toggleSidebar: toggleSidebar,
        closeSidebar: closeSidebar,
        exportReportsExcel: exportReportsExcel,
        exportReportsPdf: exportReportsPdf,

        // Customer
        renderCustomerAll: renderCustomerAll,
        renderCustomerMyPets: renderCustomerMyPets,
        renderCustomerCurrentBoarding: renderCustomerCurrentBoarding,
        renderCustomerHistory: renderCustomerHistory,
        renderCustomerBoardingDetail: renderCustomerBoardingDetail,
        renderCustomerPetDetail: renderCustomerPetDetail
    };
}(window));
