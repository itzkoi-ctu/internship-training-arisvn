(function initAdminUI(window) {
    'use strict';

    var Store = window.AdminStore;
    var Utils = window.AdminUtils;
    var dom = {};
    var loadingState = {
        owners: false,
        pets: false,
        boarding: false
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
        var statValues = Utils.qsAll('#page-dashboard .stat-grid .stat-card .stat-value');
        var panels = Utils.qsAll('#page-dashboard .side-col .panel');
        var subtitle = Utils.qs('#page-dashboard .page-subtitle');

        if (subtitle && !subtitle.id) {
            subtitle.id = 'dashboardSubtitle';
        }

        if (statValues[3] && !statValues[3].id) {
            statValues[3].id = 'dashboardTotalRevenue';
        }

        if (panels[0]) {
            if (Utils.qs('.panel-title', panels[0]) && !Utils.qs('.panel-title', panels[0]).id) {
                Utils.qs('.panel-title', panels[0]).id = 'dashboardRevenueTitle';
            }

            if (Utils.qs('.panel-total', panels[0]) && !Utils.qs('.panel-total', panels[0]).id) {
                Utils.qs('.panel-total', panels[0]).id = 'dashboardRevenuePanelTotal';
            }

            if (Utils.qs('.bar-chart-bars', panels[0]) && !Utils.qs('.bar-chart-bars', panels[0]).id) {
                Utils.qs('.bar-chart-bars', panels[0]).id = 'dashboardRevenueBars';
            }

            if (Utils.qs('.bar-chart-labels', panels[0]) && !Utils.qs('.bar-chart-labels', panels[0]).id) {
                Utils.qs('.bar-chart-labels', panels[0]).id = 'dashboardRevenueLabels';
            }
        }

        if (panels[1] && Utils.qs('.dist-list', panels[1]) && !Utils.qs('.dist-list', panels[1]).id) {
            Utils.qs('.dist-list', panels[1]).id = 'dashboardDistributionList';
        }
    }

    function ensureReportsTargets() {
        var subtitle = Utils.qs('#page-reports .page-subtitle');
        var statValues = Utils.qsAll('#page-reports .stat-grid--4 .stat-card .stat-value');
        var panels = Utils.qsAll('#page-reports .dash-grid > .panel');

        if (subtitle && !subtitle.id) {
            subtitle.id = 'reportsSubtitle';
        }

        if (statValues[0] && !statValues[0].id) {
            statValues[0].id = 'reportsTotalRevenue';
        }

        if (statValues[1] && !statValues[1].id) {
            statValues[1].id = 'reportsTotalRecords';
        }

        if (statValues[2] && !statValues[2].id) {
            statValues[2].id = 'reportsTopPet';
        }

        if (statValues[3] && !statValues[3].id) {
            statValues[3].id = 'reportsLateReturns';
        }

        if (panels[0]) {
            if (Utils.qs('.panel-title', panels[0]) && !Utils.qs('.panel-title', panels[0]).id) {
                Utils.qs('.panel-title', panels[0]).id = 'reportsRevenueTitle';
            }

            if (Utils.qs('.bar-chart-bars', panels[0]) && !Utils.qs('.bar-chart-bars', panels[0]).id) {
                Utils.qs('.bar-chart-bars', panels[0]).id = 'reportsRevenueBars';
            }

            if (Utils.qs('.bar-chart-labels', panels[0]) && !Utils.qs('.bar-chart-labels', panels[0]).id) {
                Utils.qs('.bar-chart-labels', panels[0]).id = 'reportsRevenueLabels';
            }
        }

        if (panels[1] && Utils.qs('.dist-list', panels[1]) && !Utils.qs('.dist-list', panels[1]).id) {
            Utils.qs('.dist-list', panels[1]).id = 'reportsDistributionList';
        }
    }

    function ensureReportsToolbar() {
        var page = Utils.qs('#page-reports');
        var tabs = Utils.qs('#page-reports .tabs');

        if (!page || !tabs || Utils.qs('#reportsToolbar')) {
            return;
        }

        tabs.insertAdjacentHTML('afterend', [
            '<div class="toolbar toolbar--wrap" id="reportsToolbar">',
            '    <div class="date-field">',
            '        <input type="number" id="reportYearInput" min="2020" max="2100" placeholder="Nam bao cao">',
            '    </div>',
            '    <div class="date-field">',
            '        <select id="reportGroupBySelect">',
            '            <option value="month">Theo thang</option>',
            '            <option value="quarter">Theo quy</option>',
            '        </select>',
            '    </div>',
            '</div>'
        ].join(''));
    }

    function ensureBoardingDetailModal() {
        if (!dom.modalOverlay || Utils.qs('#modal-boarding-detail')) {
            return;
        }

        dom.modalOverlay.insertAdjacentHTML('beforeend', [
            '<div class="modal" id="modal-boarding-detail" role="dialog" aria-modal="true" aria-labelledby="boardingDetailTitle" hidden>',
            '    <div class="modal-header">',
            '        <h3 class="modal-title" id="boardingDetailTitle">Chi tiet phieu gui</h3>',
            '        <button class="modal-close" data-action="close-modal" aria-label="Dong"><svg class="icon"><use href="#i-close" /></svg></button>',
            '    </div>',
            '    <div class="modal-body">',
            '        <input type="hidden" id="boardingDetailRecordId">',
            '        <dl class="detail-list">',
            '            <div class="detail-row"><dt>Thu cung</dt><dd id="boardingDetailPet">-</dd></div>',
            '            <div class="detail-row"><dt>Chu nuoi</dt><dd id="boardingDetailOwner">-</dd></div>',
            '            <div class="detail-row"><dt>Trang thai</dt><dd id="boardingDetailStatus">-</dd></div>',
            '            <div class="detail-row"><dt>Check-in</dt><dd id="boardingDetailCheckIn">-</dd></div>',
            '            <div class="detail-row"><dt>Du kien tra</dt><dd id="boardingDetailExpected">-</dd></div>',
            '            <div class="detail-row"><dt>Tra thuc te</dt><dd id="boardingDetailActual">-</dd></div>',
            '            <div class="detail-row"><dt>Base fee</dt><dd id="boardingDetailBaseFee">-</dd></div>',
            '            <div class="detail-row"><dt>Late fee</dt><dd id="boardingDetailLateFee">-</dd></div>',
            '            <div class="detail-row"><dt>Discount fee</dt><dd id="boardingDetailDiscountFee">-</dd></div>',
            '            <div class="detail-row"><dt>Total fee</dt><dd id="boardingDetailTotalFee">-</dd></div>',
            '            <div class="detail-row"><dt>Ghi chu phieu</dt><dd id="boardingDetailNotesText">-</dd></div>',
            '        </dl>',
            '        <div class="panel panel--flush">',
            '            <div class="panel-header">',
            '                <h4 class="panel-title">Care notes</h4>',
            '                <span class="count-pill" id="boardingDetailNoteCount">0</span>',
            '            </div>',
            '            <div id="boardingDetailNotes"></div>',
            '        </div>',
            '        <div class="field field--full">',
            '            <label for="boardingDetailNoteInput">Them ghi chu cham soc</label>',
            '            <textarea id="boardingDetailNoteInput" rows="3" placeholder="Nhap ghi chu moi..."></textarea>',
            '        </div>',
            '    </div>',
            '    <div class="modal-footer">',
            '        <button class="btn btn-ghost" data-action="close-modal">Dong</button>',
            '        <button class="btn btn-primary" id="boardingDetailSaveNoteBtn" data-action="save-care-note">Luu ghi chu</button>',
            '        <button class="btn btn-primary" id="boardingDetailCheckoutBtn" data-action="open-return-from-detail">Tra thu cung</button>',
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
            '<div class="toast-title">', Utils.escapeHtml(tone === 'error' ? 'Co loi xay ra' : 'Thong bao'), '</div>',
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
        });

        Utils.qsAll('input, select, textarea', form).forEach(function resetValidity(field) {
            field.setCustomValidity('');
        });
    }

    function setFieldError(fieldId, message) {
        var errorNode = Utils.qs('#' + fieldId + 'Error');

        if (!errorNode) {
            return;
        }

        errorNode.textContent = message || '';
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
            ? '<img class="pet-avatar pet-avatar--img" src="' + Utils.escapeHtml(imageUrl) + '" alt="" loading="lazy">'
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
        var currentPage = pageData.currentPage || 1;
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
        var overview = Store.state.dashboard.overview || Store.createEmptyOverview();
        var revenueSeries = Store.state.dashboard.revenue || [];

        renderSegmentedFilters();

        updateText('#dashboardTotalOwners', Utils.formatNumber(overview.totalOwners, '0'));
        updateText('#dashboardTotalPets', Utils.formatNumber(overview.totalPets, '0'));
        updateText('#dashboardCurrentBoardings', Utils.formatNumber(overview.currentBoardingCount, '0'));
        updateText('#dashboardTotalRevenue', Utils.formatCurrency(overview.totalRevenue, '0 VND'));
        updateText('#dashboardTotalCareNotes', Utils.formatNumber(overview.totalCareNotes, '0'));
        updateText('#dashboardRevenueTitle', 'Doanh thu ' + Store.state.dashboard.revenueYear);
        updateText('#dashboardRevenuePanelTotal', Utils.formatCurrency(sumRevenue(revenueSeries), '0 VND'));

        renderRevenueChart('dashboardRevenueBars', 'dashboardRevenueLabels', revenueSeries, 'month');
        renderDistributionList('dashboardDistributionList', overview.petDistribution || []);
        renderDashboardRecentTable();
    }

    function renderDashboardRecentTable() {
        var items = Store.getDashboardRecentBoardings();

        if (!dom.dashboardRecentBody) {
            return;
        }

        if (!items.length) {
            dom.dashboardRecentBody.innerHTML = '<tr><td colspan="6" class="mono">Chưa có phiếu gửi nào.</td></tr>';
            return;
        }

        dom.dashboardRecentBody.innerHTML = items.map(function mapRecent(record) {
            var statusMeta = Utils.getStatusMeta(record.status);
            var feeText = record.totalFee != null ? Utils.formatCurrency(record.totalFee) : '-';

            return [
                '<tr>',
                '    <td data-label="Thú cưng">', buildPetCell(record.petName, record.status === 'RETURNED' ? 'Đã hoàn tất' : 'Đang được chăm sóc', inferPetType(record.petId)), '</td>',
                '    <td data-label="Chủ nuôi">', Utils.escapeHtml(record.ownerName || '-'), '</td>',
                '    <td class="mono" data-label="Check-in">', Utils.formatDate(record.checkInDate), '</td>',
                '    <td data-label="Trạng thái"><span class="', statusMeta.className, '">', statusMeta.label, '</span></td>',
                '    <td class="mono" data-label="Phí">', feeText, '</td>',
                '    <td class="col-actions">', buildActionButton('view-boarding', record.id, 'Xem chi tiết', 'i-eye'), '</td>',
                '</tr>'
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

                return [
                    '<tr>',
                    '    <td class="col-index mono">', rowIndex, '</td>',
                    '    <td data-label="Thú cưng">', buildPetCell(record.petName, inferPetType(record.petId), inferPetType(record.petId)), '</td>',
                    '    <td data-label="Chủ nuôi">', Utils.escapeHtml(record.ownerName || '-'), '</td>',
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
        var metrics = Store.state.reports.metrics;
        var topPetName = overview.topPet && overview.topPet.petName ? overview.topPet.petName : '-';

        updateText('#reportsSubtitle', 'Tong quan nam ' + Store.state.reports.year);
        updateText('#reportsTotalRevenue', Utils.formatCurrency(metrics.totalRevenue, '0 VND'));
        updateText('#reportsTotalRecords', Utils.formatNumber(metrics.totalRecords, '0'));
        updateText('#reportsTopPet', topPetName);
        updateText('#reportsLateReturns', Utils.formatNumber(metrics.lateReturns, '0'));
        updateText('#reportsRevenueTitle', Store.state.reports.groupBy === 'quarter' ? 'Doanh thu theo quy' : 'Doanh thu theo thang');

        renderRevenueChart('reportsRevenueBars', 'reportsRevenueLabels', Store.state.reports.revenue, Store.state.reports.groupBy);
        renderDistributionList('reportsDistributionList', overview.petDistribution || []);
    }

    function renderRevenueChart(barsId, labelsId, revenueSeries, groupBy) {
        var barsNode = Utils.qs('#' + barsId);
        var labelsNode = Utils.qs('#' + labelsId);
        var maxRevenue = Math.max.apply(null, [1].concat((revenueSeries || []).map(function getValue(item) {
            return Utils.asNumber(item.revenue, 0);
        })));

        if (barsNode) {
            barsNode.innerHTML = (revenueSeries || []).map(function mapBar(item) {
                var revenue = Utils.asNumber(item.revenue, 0);
                var height = Math.max(8, Math.round(revenue / maxRevenue * 100));
                var isPeak = revenue === maxRevenue && revenue > 0;

                return '<div class="bar ' + (isPeak ? 'is-peak' : '') + '" style="--h:' + height + '%" title="' + Utils.escapeHtml((groupBy === 'quarter' ? 'Quy ' : 'Thang ') + item.period + ': ' + Utils.formatCurrency(revenue)) + '"></div>';
            }).join('');
        }

        if (labelsNode) {
            labelsNode.innerHTML = (revenueSeries || []).map(function mapLabel(item) {
                return '<span>' + (groupBy === 'quarter' ? 'Q' : 'T') + item.period + '</span>';
            }).join('');
        }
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
            : '<span class="mono">Chua co thu cung</span>');
    }

    function renderOwnerForm(owner) {
        var hasAccount = Boolean(owner && owner.hasAccount);

        clearFormErrors(dom.ownerForm);

        updateText('#ownerFormTitle', owner ? 'Cap nhat chu nuoi' : 'Them chu nuoi');
        setInputValue('#ownerFormId', owner && owner.id || '');
        setInputValue('#ownerFormName', owner && owner.name || '');
        setInputValue('#ownerFormPhone', owner && owner.phone || '');
        setInputValue('#ownerFormEmail', owner && owner.email || '');
        setInputValue('#ownerFormAddress', owner && owner.address || '');
        setInputValue('#ownerAccountUsername', '');
        setInputValue('#ownerAccountPassword', '');

        if (dom.ownerFormHasAccount) {
            dom.ownerFormHasAccount.checked = hasAccount;
            dom.ownerFormHasAccount.disabled = hasAccount;
        }

        if (dom.ownerAccountCheckboxLabel) {
            dom.ownerAccountCheckboxLabel.textContent = hasAccount
                ? 'Chu nuoi da co tai khoan customer'
                : 'Tao tai khoan customer cho chu nuoi';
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

        updateText('#petFormTitle', pet ? 'Cap nhat thu cung' : 'Them thu cung');
        setInputValue('#petFormId', pet && pet.id || '');
        setInputValue('#petFormName', pet && pet.name || '');
        setInputValue('#petFormBreed', pet && pet.breed || '');
        setInputValue('#petFormAge', pet && pet.age != null ? pet.age : '');
        setInputValue('#petFormWeight', pet && pet.weight != null ? pet.weight : '');
        setInputValue('#petFormType', pet && pet.type || 'Dog');
        setInputValue('#petFormImageUrl', pet && pet.imageUrl || '');

        if (dom.petFormStatus) {
            dom.petFormStatus.value = status === 'BOARDING' ? 'boarding' : 'home';
        }
    }

    function renderBoardingForm() {
        var today = Utils.toDateInputValue(new Date());

        clearFormErrors(dom.boardingForm);
        renderBoardingPetOptions();
        updateText('#boardingFormTitle', 'Tao phieu gui');
        setInputValue('#boardingFormCheckin', today);
        setInputValue('#boardingFormExpected', today);
        setInputValue('#boardingFormPrice', '');
        setInputValue('#boardingFormNote', '');
    }

    function renderBoardingPetOptions(selectedPetId) {
        var options = Store.getAvailablePetsForBoarding();

        if (!dom.boardingFormPet) {
            return;
        }

        if (!options.length) {
            dom.boardingFormPet.innerHTML = '<option value="">Khong con thu cung san sang gui</option>';
            return;
        }

        dom.boardingFormPet.innerHTML = ['<option value="">Chon thu cung</option>'].concat(options.map(function mapOption(pet) {
            var selected = String(selectedPetId || '') === String(pet.id) ? ' selected' : '';
            return '<option value="' + pet.id + '"' + selected + '>' + Utils.escapeHtml(pet.name + ' - ' + (pet.ownerName || '')) + '</option>';
        })).join('');
    }

    function renderOwnerSelectOptions(selectedOwnerId) {
        if (!dom.petFormOwner) {
            return;
        }

        dom.petFormOwner.innerHTML = ['<option value="">Chon chu nuoi</option>'].concat((Store.state.owners.all || []).map(function mapOwner(owner) {
            var selected = String(selectedOwnerId || '') === String(owner.id) ? ' selected' : '';
            return '<option value="' + owner.id + '"' + selected + '>' + Utils.escapeHtml(owner.name + ' - ' + (owner.phone || '')) + '</option>';
        })).join('');
    }

    function renderBoardingOwnerFilterOptions() {
        if (!dom.boardingOwnerFilter) {
            return;
        }

        dom.boardingOwnerFilter.innerHTML = ['<option value="">Tat ca chu nuoi</option>'].concat((Store.state.owners.all || []).map(function mapOwner(owner) {
            var selected = String(Store.state.boarding.ownerId || '') === String(owner.id) ? ' selected' : '';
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

    function updateReturnFeePreviewV2(record, actualDate) {
        var feePreview = Utils.calculateBoardingFees(record, actualDate);

        if (dom.returnPetFee) {
            dom.returnPetFee.value = feePreview.totalFee || 0;
            dom.returnPetFee.placeholder = 'He thong se tinh khi xac nhan';
            dom.returnPetFee.title = 'Don gia/ngay: ' + Utils.formatCurrency(record && record.pricePerDay);
        }

        if (dom.lateFee) {
            dom.lateFee.value = feePreview.lateFee || 0;
            dom.lateFee.placeholder = 'He thong se tinh khi xac nhan';
        }

        if (dom.discountFee) {
            dom.discountFee.value = feePreview.discountFee || 0;
            dom.discountFee.placeholder = '0';
        }
    }

    function updateReturnFeePreview(record, actualDate) {

        if (dom.returnPetFee) {
            dom.returnPetFee.value = '';
            dom.returnPetFee.placeholder = 'Hệ thống sẽ tính khi xác nhận';
            dom.returnPetFee.title = 'Đơn giá/ngày: ' + Utils.formatCurrency(record && record.pricePerDay);
        }

        if (dom.lateFee) {
            dom.lateFee.value = '';
            dom.lateFee.placeholder = 'Hệ thống sẽ tính khi xác nhận';
        }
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

        setInputValue('#boardingDetailRecordId', detail && detail.id || '');
        updateText('#boardingDetailTitle', pet ? 'Phiếu gửi - ' + pet.name : 'Chi tiết phiếu gửi');
        updateHtml('#boardingDetailPet', pet ? buildPetCell(pet.name, pet.type, pet.type) : '-');
        updateText('#boardingDetailOwner', owner && owner.name || '-');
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
        setInputValue('#boardingDetailNoteInput', '');

        if (checkoutBtn) {
            checkoutBtn.hidden = !detail || detail.status !== 'BOARDING';
            checkoutBtn.dataset.id = detail && detail.id ? detail.id : '';
        }

        if (notesContainer) {
            notesContainer.innerHTML = careNotes.length
                ? careNotes.map(function mapNote(note) {
                    return [
                        '<div class="detail-row">',
                        '    <dt class="mono">', Utils.formatDateTime(note.createdAt), '</dt>',
                        '    <dd>', Utils.escapeHtml(note.note || ''), '</dd>',
                        '</div>'
                    ].join('');
                }).join('')
                : '<p class="mono">Chua co ghi chu cham soc.</p>';
        }
    }

    function renderDeleteConfirm(config) {
        Store.state.ui.deleteTarget = config || null;
        updateText('#confirmDeleteText', config && config.message || 'Ban co chac chan muon xoa du lieu nay?');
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
        var allPets = Store.state.customer.pets;
        var pets = Store.getFilteredCustomerPets();
        var activeCount = allPets.filter(function isBoarding(pet) {
            return pet.currentStatus === 'BOARDING';
        }).length;

        Utils.qsAll('#petTypeTabs .tab').forEach(function markType(button) {
            button.classList.toggle('is-active', button.dataset.type === Store.state.customer.petType);
        });

        updateText('#customerPetCount', Utils.formatNumber(allPets.length, '0'));
        updateText('#customerPetTabCount', Utils.formatNumber(allPets.length, '0'));
        updateText('#customerActiveCount', Utils.formatNumber(activeCount, '0'));
        updateText('#customerTotalStays', Utils.formatNumber(Store.state.customer.boarding.all.length, '0'));

        if (!dom.myPetsTableBody) {
            return;
        }

        if (!pets.length) {
            dom.myPetsTableBody.innerHTML = '<tr><td colspan="8" class="mono">Không tìm thấy thú cưng phù hợp.</td></tr>';
            return;
        }

        dom.myPetsTableBody.innerHTML = pets.map(function mapPet(pet, index) {
            var statusMeta = Utils.getStatusMeta(pet.currentStatus);

            return [
                '<tr>',
                '    <td class="col-index mono">', index + 1, '</td>',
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
    }

    function renderCustomerCurrentBoarding() {
        var records = Store.getCustomerActiveBoardings();

        updateText('#currentBoardingCount', Utils.formatNumber(records.length, '0'));

        if (!dom.currentBoardingList) {
            return;
        }

        if (!records.length) {
            dom.currentBoardingList.innerHTML = '<p class="mono">Hien khong co thu cung nao dang gui.</p>';
            return;
        }

        dom.currentBoardingList.innerHTML = records.map(function mapRecord(record) {
            var pet = Store.findCustomerPetById(record.petId);
            var typeLabel = pet ? pet.type : '';
            var noteCount = (Store.state.customer.careNotesCache[record.id] || []).length;

            return [
                '<div class="boarding-card" data-id="', record.id, '">',
                '    <div class="boarding-card-head">',
                '        <span class="boarding-card-avatar">', Utils.getPetEmoji(typeLabel), '</span>',
                '        <div class="boarding-card-name">',
                '            <strong>', Utils.escapeHtml(record.petName || '-'), '</strong>',
                typeLabel ? '<span class="tag tag--type">' + Utils.escapeHtml(typeLabel) + '</span>' : '',
                '            <span class="tag tag--coral">Dang gui</span>',
                '        </div>',
                '    </div>',
                '    <div class="boarding-card-meta">',
                '        <svg class="icon"><use href="#i-calendar" /></svg>',
                '        <span>Check-in: <span class="mono">', Utils.formatDate(record.checkInDate), '</span></span>',
                '    </div>',
                record.notes ? [
                    '    <div class="pinned-note">',
                    '        <svg class="icon icon-sm"><use href="#i-pin" /></svg>',
                    '        <span>', Utils.escapeHtml(record.notes), '</span>',
                    '    </div>'
                ].join('') : '',
                '    <button class="care-note-toggle" data-action="view-boarding-detail" data-id="', record.id, '">',
                '        <svg class="icon icon-sm"><use href="#i-note" /></svg>',
                '        Xem ghi chu cham soc (', noteCount, ')',
                '    </button>',
                '</div>'
            ].join('');
        }).join('');
    }

    function renderCustomerHistory() {
        var records = Store.getCustomerHistoryBoardings();

        updateText('#historyCount', Utils.formatNumber(records.length, '0'));

        if (!dom.historyTableBody) {
            return;
        }

        if (!records.length) {
            dom.historyTableBody.innerHTML = '<tr><td colspan="8" class="mono">Chưa có lịch sử gửi nào.</td></tr>';
            return;
        }

        dom.historyTableBody.innerHTML = records.map(function mapRecord(record, index) {
            var pet = Store.findCustomerPetById(record.petId);
            var days = Utils.daysBetween(record.checkInDate, record.actualCheckOut);
            var lateFee = Utils.asNumber(record.lateFee, 0);

            return [
                '<tr>',
                '    <td class="col-index mono">', index + 1, '</td>',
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
        updateText('#bdNote', (record && record.notes) || 'Khong co ghi chu.');

        if (listNode) {
            listNode.innerHTML = (careNotes && careNotes.length)
                ? careNotes.map(function mapNote(note) {
                    return [
                        '<div class="care-note-item">',
                        '    <div class="care-note-text">', Utils.escapeHtml(note.note || ''), '</div>',
                        '    <div class="care-note-time"><svg class="icon"><use href="#i-clock" /></svg>', Utils.formatDateTime(note.createdAt), '</div>',
                        '</div>'
                    ].join('');
                }).join('')
                : '<p class="mono">Chua co ghi chu cham soc.</p>';
        }
    }

    function renderCustomerPetDetail(pet) {
        var records = pet ? Store.getCustomerBoardingsByPet(pet.id) : [];
        var statusMeta = Utils.getStatusMeta(pet && pet.currentStatus);
        var lastRecord = records.slice().sort(function sortByCheckIn(left, right) {
            return new Date(right.checkInDate) - new Date(left.checkInDate);
        })[0];

        updateText('#petDetailTitle', Utils.getPetEmoji(pet && pet.type) + ' ' + ((pet && pet.name) || '-'));
        updateText('#pdType', (pet && pet.type) || '-');
        updateText('#pdBreed', (pet && pet.breed) || '-');
        updateText('#pdAge', pet && pet.age != null ? pet.age + ' tuoi' : '-');
        updateText('#pdWeight', pet && pet.weight != null ? pet.weight + ' kg' : '-');
        updateHtml('#pdStatus', '<span class="' + statusMeta.className + '">' + statusMeta.label + '</span>');
        updateText('#pdLastStay', lastRecord
            ? Utils.formatDate(lastRecord.checkInDate) + ' \u2192 ' + (lastRecord.actualCheckOut ? Utils.formatDate(lastRecord.actualCheckOut) : Utils.formatDate(lastRecord.expectedCheckOutDate))
            : '-');
        updateText('#pdTotalStays', records.length + ' lan');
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

        // Customer
        renderCustomerAll: renderCustomerAll,
        renderCustomerMyPets: renderCustomerMyPets,
        renderCustomerCurrentBoarding: renderCustomerCurrentBoarding,
        renderCustomerHistory: renderCustomerHistory,
        renderCustomerBoardingDetail: renderCustomerBoardingDetail,
        renderCustomerPetDetail: renderCustomerPetDetail
    };
}(window));
