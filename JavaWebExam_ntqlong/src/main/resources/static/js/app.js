(function initAdminApp(window) {
    'use strict';

    var Store = window.AdminStore;
    var UI = window.AdminUI;
    var Utils = window.AdminUtils;

    function isBlank(value) {
        return !String(value == null ? '' : value).trim();
    }

    function isCustomerContext() {
        return Boolean(Utils.qs('#page-my-pets'));
    }

    function toInteger(value) {
        return Number.parseInt(value, 10);
    }

    var returnPreviewRequestSeq = 0;

    function validateEmail(email) {
        if (isBlank(email)) {
            return true;
        }

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
    }

    function validatePhone(phone) {
        return /^(0|\+84)\d{8,10}$/.test(String(phone || '').trim());
    }

    function invalidateField(field, isValid, message) {
        if (!field) {
            return Boolean(isValid);
        }

        field.setCustomValidity(isValid ? '' : message);
        return Boolean(isValid);
    }

    function focusFirstInvalid(fields) {
        var invalidField = fields.find(function findInvalid(field) {
            return field && typeof field.checkValidity === 'function' && !field.checkValidity();
        });

        if (invalidField) {
            invalidField.reportValidity();
        }
    }

    function collectOwnerPayload() {
        var accountCheckbox = Utils.qs('#ownerFormHasAccount');

        return {
            id: toInteger(Utils.qs('#ownerFormId').value) || null,
            name: Utils.qs('#ownerFormName').value.trim(),
            phone: Utils.qs('#ownerFormPhone').value.trim(),
            email: Utils.qs('#ownerFormEmail').value.trim(),
            address: Utils.qs('#ownerFormAddress').value.trim(),
            createAccount: Boolean(accountCheckbox && accountCheckbox.checked && !accountCheckbox.disabled),
            username: Utils.qs('#ownerAccountUsername').value.trim(),
            password: Utils.qs('#ownerAccountPassword').value
        };
    }

    function validateOwnerPayload(payload) {
        var isValid = true;

        UI.clearFormErrors(Utils.qs('#ownerForm'));

        if (isBlank(payload.name)) {
            UI.setFieldError('ownerFormName', 'Ten chu nuoi khong duoc de trong.');
            isValid = false;
        }

        if (isBlank(payload.phone)) {
            UI.setFieldError('ownerFormPhone', 'So dien thoai khong duoc de trong.');
            isValid = false;
        } else if (!validatePhone(payload.phone)) {
            UI.setFieldError('ownerFormPhone', 'So dien thoai chua dung dinh dang.');
            isValid = false;
        }

        if (!validateEmail(payload.email)) {
            UI.setFieldError('ownerFormEmail', 'Email chua dung dinh dang.');
            isValid = false;
        }

        if (payload.createAccount && isBlank(payload.username)) {
            UI.setFieldError('ownerAccountUsername', 'Username customer khong duoc de trong.');
            isValid = false;
        }

        if (payload.createAccount && isBlank(payload.password)) {
            UI.setFieldError('ownerAccountPassword', 'Mat khau customer khong duoc de trong.');
            isValid = false;
        }

        if (!isValid) {
            UI.showToast('Vui long kiem tra lai thong tin chu nuoi.', 'error');
        }

        return isValid;
    }

    function collectPetPayload() {
        return {
            id: toInteger(Utils.qs('#petFormId').value) || null,
            name: Utils.qs('#petFormName').value.trim(),
            type: Utils.qs('#petFormType').value,
            breed: Utils.qs('#petFormBreed').value.trim(),
            ownerId: toInteger(Utils.qs('#petFormOwner').value),
            age: Number(Utils.qs('#petFormAge').value),
            weight: Number(Utils.qs('#petFormWeight').value),
            imageUrl: Utils.qs('#petFormImageUrl') ? Utils.qs('#petFormImageUrl').value.trim() : ''
        };
    }

    function validatePetPayload(payload) {
        var fields = [
            Utils.qs('#petFormName'),
            Utils.qs('#petFormType'),
            Utils.qs('#petFormBreed'),
            Utils.qs('#petFormOwner'),
            Utils.qs('#petFormAge'),
            Utils.qs('#petFormWeight'),
            Utils.qs('#petFormImageUrl')
        ];
        var isValid = true;

        fields.forEach(function clearValidity(field) {
            if (field) {
                field.setCustomValidity('');
            }
        });

        isValid = invalidateField(Utils.qs('#petFormName'), !isBlank(payload.name), 'Ten thu cung khong duoc de trong.') && isValid;
        isValid = invalidateField(Utils.qs('#petFormType'), !isBlank(payload.type), 'Loai thu cung khong duoc de trong.') && isValid;
        isValid = invalidateField(Utils.qs('#petFormBreed'), !isBlank(payload.breed), 'Giong thu cung khong duoc de trong.') && isValid;
        isValid = invalidateField(Utils.qs('#petFormOwner'), Number.isInteger(payload.ownerId) && payload.ownerId > 0, 'Vui long chon chu nuoi.') && isValid;
        isValid = invalidateField(Utils.qs('#petFormAge'), Number.isFinite(payload.age) && payload.age >= 0, 'Tuoi thu cung phai lon hon hoac bang 0.') && isValid;
        isValid = invalidateField(Utils.qs('#petFormWeight'), Number.isFinite(payload.weight) && payload.weight >= 0, 'Can nang phai lon hon hoac bang 0.') && isValid;

        if (!isBlank(payload.imageUrl)) {
            isValid = invalidateField(Utils.qs('#petFormImageUrl'), /^https?:\/\//i.test(payload.imageUrl), 'Image URL can bat dau bang http:// hoac https://.') && isValid;
        }

        if (!isValid) {
            focusFirstInvalid(fields);
        }

        return isValid;
    }

    function collectBoardingPayload() {
        return {
            petId: toInteger(Utils.qs('#boardingFormPet').value),
            checkInDate: Utils.qs('#boardingFormCheckin').value,
            expectedCheckOutDate: Utils.qs('#boardingFormExpected').value,
            pricePerDay: Number(Utils.qs('#boardingFormPrice').value),
            notes: Utils.qs('#boardingFormNote').value.trim()
        };
    }

    function validateBoardingPayload(payload) {
        var petField = Utils.qs('#boardingFormPet');
        var checkInField = Utils.qs('#boardingFormCheckin');
        var expectedField = Utils.qs('#boardingFormExpected');
        var priceField = Utils.qs('#boardingFormPrice');
        var fields = [petField, checkInField, expectedField, priceField];
        var isValid = true;

        fields.forEach(function clearValidity(field) {
            if (field) {
                field.setCustomValidity('');
            }
        });

        isValid = invalidateField(petField, Number.isInteger(payload.petId) && payload.petId > 0, 'Vui long chon thu cung.') && isValid;
        isValid = invalidateField(checkInField, !isBlank(payload.checkInDate), 'Ngay check-in khong duoc de trong.') && isValid;
        isValid = invalidateField(expectedField, !isBlank(payload.expectedCheckOutDate), 'Ngay du kien tra khong duoc de trong.') && isValid;
        isValid = invalidateField(priceField, Number.isFinite(payload.pricePerDay) && payload.pricePerDay >= 0, 'Don gia moi ngay phai lon hon hoac bang 0.') && isValid;

        if (!isBlank(payload.checkInDate) && !isBlank(payload.expectedCheckOutDate)) {
            isValid = invalidateField(expectedField, new Date(payload.expectedCheckOutDate) >= new Date(payload.checkInDate), 'Ngay du kien tra khong duoc truoc ngay check-in.') && isValid;
        }

        if (!isValid) {
            focusFirstInvalid(fields);
        }

        return isValid;
    }

    function collectReturnPayload() {
        return {
            recordId: toInteger(Utils.qs('#returnPetRecordId').value),
            actualCheckoutDate: Utils.qs('#returnPetDate').value
        };
    }

    function validateReturnPayload(payload) {
        var record = Store.findBoardingRecordById(payload.recordId);
        var field = Utils.qs('#returnPetDate');
        var isValid = invalidateField(field, !isBlank(payload.actualCheckoutDate), 'Ngay tra thuc te khong duoc de trong.');

        if (isValid && record) {
            isValid = invalidateField(field, new Date(payload.actualCheckoutDate) >= new Date(record.checkInDate), 'Ngay tra thuc te khong duoc truoc ngay check-in.');
        }

        if (!isValid && field) {
            field.reportValidity();
        }

        return isValid;
    }

    async function reloadData(options) {
        var config = Object.assign({
            owners: false,
            pets: false,
            overview: false,
            dashboardRevenue: false,
            reportsRevenue: false,
            boardingPage: false,
            boardingSnapshot: false
        }, options || {});
        var tasks = [];

        if (config.owners) {
            tasks.push(Store.loadOwners());
        }

        if (config.pets) {
            tasks.push(Store.loadPets());
        }

        if (config.overview) {
            tasks.push(Store.loadOverview());
        }

        if (config.dashboardRevenue) {
            tasks.push(Store.loadDashboardRevenue());
        }

        if (config.reportsRevenue) {
            tasks.push(Store.loadReportsRevenue());
        }

        if (config.boardingPage) {
            tasks.push(Store.loadBoardingPage());
        }

        if (config.boardingSnapshot) {
            tasks.push(Store.loadBoardingSnapshot());
        }

        await Promise.all(tasks);
        UI.renderAll();
    }

    function openOwnerCreateModal() {
        UI.renderOwnerForm(null);
        UI.openModal('modal-owner-form');
    }

    async function openOwnerEditModal(ownerId) {
        var detail = await Store.loadOwnerDetail(ownerId);
        UI.renderOwnerForm(detail);
        UI.openModal('modal-owner-form');
    }

    async function openOwnerDetail(ownerId) {
        var detail = await Store.loadOwnerDetail(ownerId);
        UI.renderOwnerDetail(detail);
        UI.openModal('modal-owner-detail');
    }

    function openPetCreateModal() {
        UI.renderPetForm(null);
        UI.openModal('modal-pet-form');
    }

    function openPetEditModal(petId) {
        var pet = Store.findPetById(petId);

        if (!pet) {
            UI.showToast('Khong tim thay du lieu thu cung.', 'error');
            return;
        }

        UI.renderPetForm(pet);
        UI.openModal('modal-pet-form');
    }

    function openBoardingCreateModal() {
        UI.renderBoardingForm();
        UI.openModal('modal-boarding-form');
    }

    function openReturnModal(recordId) {
        var record = Store.findBoardingRecordById(recordId);

        if (!record) {
            UI.showToast('Khong tim thay phieu gui can checkout.', 'error');
            return;
        }

        UI.renderReturnModal(record);
        UI.openModal('modal-return-pet');
        refreshReturnPreview(record.id, Utils.qs('#returnPetDate').value);
    }

    async function refreshReturnPreview(recordId, actualCheckoutDate) {
        var requestSeq = ++returnPreviewRequestSeq;

        if (!recordId || isBlank(actualCheckoutDate)) {
            UI.clearReturnPreview();
            return;
        }

        UI.setReturnPreviewLoading();

        try {
            var preview = await Store.previewCheckoutBoarding(recordId, actualCheckoutDate);

            if (requestSeq !== returnPreviewRequestSeq) {
                return;
            }

            UI.renderReturnPreview(preview);
        } catch (error) {
            if (requestSeq !== returnPreviewRequestSeq) {
                return;
            }

            UI.clearReturnPreview();
            UI.showToast(error.message || 'Khong the tai preview checkout.', 'error');
        }
    }

    async function openBoardingDetail(recordId) {
        var detail = await Store.loadBoardingDetail(recordId, true);
        UI.renderBoardingDetail(detail);
        UI.openModal('modal-boarding-detail');
    }

    function openCustomerPetDetail(petId) {
        var pet = Store.findCustomerPetById(petId);

        if (!pet) {
            UI.showToast('Khong tim thay thu cung.', 'error');
            return;
        }

        UI.renderCustomerPetDetail(pet);
        UI.openModal('modal-pet-detail');
    }

    async function openCustomerBoardingDetail(recordId) {
        var record = Store.findCustomerBoardingById(recordId);

        if (!record) {
            UI.showToast('Khong tim thay phieu gui.', 'error');
            return;
        }

        var careNotes = await Store.loadCustomerCareNotes(recordId);
        UI.renderCustomerBoardingDetail(record, careNotes);
        UI.openModal('modal-boarding-detail');

        // Cap nhat lai so ghi chu tren the "Dang gui" (khong can goi lai API).
        if (record.status === 'BOARDING') {
            UI.renderCustomerCurrentBoarding();
        }
    }

    function promptDelete(target) {
        Store.state.ui.deleteTarget = target;
        UI.renderDeleteConfirm({
            id: target && target.id ? target.id : null,
            type: target && target.type ? target.type : null,
            message: target && target.message ? target.message : 'Ban co chac chan muon xoa du lieu nay?'
        });

        UI.openModal('modal-confirm-delete');
    }

    async function handleDeleteConfirm() {
        var target = Store.state.ui.deleteTarget;

        if (!target) {
            UI.closeModal();
            return;
        }
        if (target.type === 'owner') {
            await Store.deleteOwner(target.id);
            await reloadData({
                owners: true,
                pets: true,
                overview: true,
                boardingPage: true,
                boardingSnapshot: true
            });
            UI.closeModal();
            UI.showToast('Da xoa chu nuoi thanh cong.');
            return;
        }

        if (target.type === 'pet') {
            await Store.deletePet(target.id);
            await reloadData({
                owners: true,
                pets: true,
                overview: true
            });
            UI.closeModal();
            UI.showToast('Da xoa thu cung thanh cong.');
        }
    }

    async function handleOwnerSubmit(event) {
        var payload;

        event.preventDefault();
        payload = collectOwnerPayload();

        if (payload.createAccount && isBlank(payload.username)) {
            payload.username = payload.phone;
        }

        if (!validateOwnerPayload(payload)) {
            return;
        }

        try {
            await Store.saveOwner(payload);
            await reloadData({
                owners: true,
                pets: true,
                overview: true,
                boardingPage: true,
                boardingSnapshot: true
            });
            UI.closeModal();
            UI.showToast(payload.id ? 'Cap nhat chu nuoi thanh cong.' : 'Them chu nuoi thanh cong.');
        } catch (error) {
            if (error.partialSuccess) {
                await reloadData({
                    owners: true,
                    pets: true,
                    overview: true,
                    boardingPage: true,
                    boardingSnapshot: true
                });
                UI.closeModal();
                UI.showToast(error.partialMessage || error.message || 'Da luu chu nuoi, nhung tao tai khoan that bai.', 'error');
                return;
            }

            UI.showToast(error.message || 'Khong the luu chu nuoi.', 'error');
        }
    }

    async function handlePetSubmit(event) {
        var payload;

        event.preventDefault();
        payload = collectPetPayload();

        if (!validatePetPayload(payload)) {
            return;
        }

        try {
            await Store.savePet(payload);
            await reloadData({
                owners: true,
                pets: true,
                overview: true
            });
            UI.closeModal();
            UI.showToast(payload.id ? 'Cập nhật thú cưng thành công' : 'Thêm thú cưng thành công');
        } catch (error) {
            UI.showToast(error.message || 'Không thể lưu thú cưng', 'error');
        }
    }

    async function handleBoardingSubmit(event) {
        var payload;

        event.preventDefault();
        payload = collectBoardingPayload();

        if (!validateBoardingPayload(payload)) {
            return;
        }

        try {
            await Store.createBoarding(payload);
            await reloadData({
                pets: true,
                overview: true,
                boardingPage: true,
                boardingSnapshot: true
            });
            UI.closeModal();
            UI.showToast('Tạo phiếu gửi thành công');
        } catch (error) {
            UI.showToast(error.message || 'Không thể tạo phiếu gửi.', 'error');
        }
    }

    async function handleReturnSubmit(event) {
        var payload;

        event.preventDefault();
        payload = collectReturnPayload();

        if (!validateReturnPayload(payload)) {
            return;
        }

        try {
            await Store.checkoutBoarding(payload.recordId, payload.actualCheckoutDate);
            await reloadData({
                pets: true,
                overview: true,
                dashboardRevenue: true,
                reportsRevenue: true,
                boardingPage: true,
                boardingSnapshot: true
            });
            UI.closeModal();
            UI.showToast('Checkout thanh cong.');
        } catch (error) {
            UI.showToast(error.message || 'Khong the checkout thu cung.', 'error');
        }
    }

    async function handleSaveCareNote() {
        var recordId = toInteger(Utils.qs('#boardingDetailRecordId').value);
        var note = Utils.qs('#boardingDetailNoteInput').value.trim();
        var detail;

        if (!recordId) {
            UI.showToast('Khong tim thay phieu gui de them ghi chu.', 'error');
            return;
        }

        if (isBlank(note)) {
            UI.showToast('Noi dung ghi chu khong duoc de trong.', 'error');
            return;
        }

        try {
            await Store.createCareNote({
                boardingRecordId: recordId,
                note: note
            });
            await Promise.all([
                Store.loadOverview(),
                Store.loadBoardingDetail(recordId, true)
            ]);
            detail = await Store.loadBoardingDetail(recordId, false);
            UI.renderDashboard();
            UI.renderReports();
            UI.renderBoardingDetail(detail);
            UI.showToast('Da them care note thanh cong.');
        } catch (error) {
            UI.showToast(error.message || 'Khong the them ghi chu cham soc.', 'error');
        }
    }

    async function refreshOwnersSearch() {
        UI.setLoadingState('owners', true);
        UI.renderOwners();

        try {
            await Store.loadOwnersPage();
        } catch (error) {
            UI.showToast(error.message || 'Khong the tim chu nuoi.', 'error');
        } finally {
            UI.setLoadingState('owners', false);
            UI.renderOwners();
        }
    }

    async function refreshPetsTable() {
        UI.setLoadingState('pets', true);
        UI.renderPets();

        try {
            await Store.loadPetsPage();
        } catch (error) {
            UI.showToast(error.message || 'Khong the tai danh sach thu cung.', 'error');
        } finally {
            UI.setLoadingState('pets', false);
            UI.renderPets();
        }
    }

    async function refreshBoardingTable() {
        UI.setLoadingState('boarding', true);
        UI.renderBoarding();

        try {
            await Store.loadBoardingPage();
        } catch (error) {
            UI.showToast(error.message || 'Khong the tai danh sach phieu gui.', 'error');
        } finally {
            UI.setLoadingState('boarding', false);
            UI.renderBoarding();
        }
    }

    async function refreshReports() {
        try {
            await Store.loadReportsRevenue();
            UI.renderReports();
        } catch (error) {
            UI.showToast(error.message || 'Khong the tai du lieu bao cao.', 'error');
        }
    }

    function handleNavigation(pageName) {
        if (isCustomerContext()) {
            Store.setCustomerActivePage(pageName);
            UI.renderNavigation();
            UI.closeSidebar();
            return;
        }

        if (pageName === 'pets') {
            Store.clearPetOwnerFilter();
        }

        Store.setActivePage(pageName);
        UI.renderAll();
        UI.closeSidebar();
    }

    function handleDocumentClick(event) {
        var navButton = event.target.closest('.nav-btn[data-page]');
        var petTypeButton = event.target.closest('#petTypeTabs .tab[data-type]');
        var boardingStatusButton = event.target.closest('#boardingTabs .tab[data-status]');
        var dashboardFilterButton = event.target.closest('[data-role="dash-filter"] .segmented-btn[data-filter]');
        var sortableHeader = event.target.closest('th[data-sort]');
        var actionButton = event.target.closest('[data-action]');

        if (navButton) {
            handleNavigation(navButton.dataset.page);
            return;
        }

        if (event.target.closest('#mobileMenuBtn')) {
            UI.toggleSidebar();
            return;
        }

        if (event.target.id === 'sidebarScrim') {
            UI.closeSidebar();
            return;
        }

        // if (event.target.id === 'modalOverlay') {
        //     UI.closeModal();
        //     return;
        // }

        if (petTypeButton) {
            if (isCustomerContext()) {
                Store.setCustomerPetType(petTypeButton.dataset.type);
                UI.renderCustomerMyPets();
            } else {
                Store.setPetType(petTypeButton.dataset.type);
                UI.renderSegmentedFilters();
                refreshPetsTable();
                UI.renderNavigation();
                UI.renderReports();
            }
            return;
        }

        if (boardingStatusButton) {
            Store.setBoardingStatus(boardingStatusButton.dataset.status);
            UI.renderSegmentedFilters();
            refreshBoardingTable();
            return;
        }

        if (actionButton && actionButton.dataset.action === 'clear-owner-search') {
            Store.setOwnerSearch('');
            if (Utils.qs('#ownerSearchInput')) {
                Utils.qs('#ownerSearchInput').value = '';
            }
            refreshOwnersSearch();
            return;
        }

        if (actionButton && actionButton.dataset.action === 'clear-pet-search') {
            Store.setPetSearch('');
            Store.setPetType('all');
            Store.clearPetOwnerFilter();
            if (Utils.qs('#petSearchInput')) {
                Utils.qs('#petSearchInput').value = '';
            }
            refreshPetsTable();
            return;
        }

        if (actionButton && actionButton.dataset.action === 'clear-boarding-filters') {
            Store.setBoardingKeyword('');
            Store.setBoardingStatus('all');
            Store.setBoardingType('all');
            Store.setBoardingOwner(null);
            Store.setBoardingDates('', '');
            if (Utils.qs('#boardingSearchInput')) {
                Utils.qs('#boardingSearchInput').value = '';
            }
            if (Utils.qs('#boardingTypeFilter')) {
                Utils.qs('#boardingTypeFilter').value = 'all';
            }
            if (Utils.qs('#boardingOwnerFilter')) {
                Utils.qs('#boardingOwnerFilter').value = '';
            }
            if (Utils.qs('#boardingDateFrom')) {
                Utils.qs('#boardingDateFrom').value = '';
            }
            if (Utils.qs('#boardingDateTo')) {
                Utils.qs('#boardingDateTo').value = '';
            }
            refreshBoardingTable();
            return;
        }

        if (dashboardFilterButton) {
            Store.setDashboardRecentFilter(dashboardFilterButton.dataset.filter);
            UI.renderDashboard();
            return;
        }

        if (sortableHeader) {
            if (sortableHeader.closest('#page-owners')) {
                Store.toggleOwnerSort(sortableHeader.dataset.sort);
                refreshOwnersSearch();
            }

            if (sortableHeader.closest('#page-pets')) {
                Store.togglePetSort(sortableHeader.dataset.sort);
                refreshPetsTable();
            }

            return;
        }

        if (event.target.closest('#confirmDeleteBtn')) {
            handleDeleteConfirm().catch(function onDeleteError(error) {
                UI.showToast(error.message || 'Khong the xoa du lieu.', 'error');
            });
            return;
        }

        if (!actionButton) {
            return;
        }

        switch (actionButton.dataset.action) {
            case 'close-modal':
                UI.closeModal();
                break;
            case 'add-owner':
                openOwnerCreateModal();
                break;
            case 'view-owner':
                openOwnerDetail(toInteger(actionButton.dataset.id)).catch(function onError(error) {
                    UI.showToast(error.message || 'Khong the tai chi tiet chu nuoi.', 'error');
                });
                break;
            case 'edit-owner':
                openOwnerEditModal(toInteger(actionButton.dataset.id)).catch(function onError(error) {
                    UI.showToast(error.message || 'Khong the tai form chu nuoi.', 'error');
                });
                break;
            case 'delete-owner':
                promptDelete({
                    type: 'owner',
                    id: toInteger(actionButton.dataset.id),
                    message: 'Ban co chac chan muon xoa chu nuoi nay?'
                });
                break;
            case 'view-owner-pets':
                if (Store.state.owners.detail) {
                    Store.setPetOwnerFilter(Store.state.owners.detail.id, Store.state.owners.detail.name);
                    Store.setActivePage('pets');
                    UI.closeModal();
                    UI.renderAll();
                }
                break;
            case 'edit-from-detail':
                if (Store.state.owners.detail) {
                    UI.renderOwnerForm(Store.state.owners.detail);
                    UI.openModal('modal-owner-form');
                }
                break;
            case 'add-pet':
                openPetCreateModal();
                break;
            case 'edit-pet':
                openPetEditModal(toInteger(actionButton.dataset.id));
                break;
            case 'delete-pet':
                promptDelete({
                    type: 'pet',
                    id: toInteger(actionButton.dataset.id),
                    message: 'Ban co chac chan muon xoa thu cung nay?'
                });
                break;
            case 'add-boarding':
                openBoardingCreateModal();
                break;
            case 'view-boarding':
                openBoardingDetail(toInteger(actionButton.dataset.id)).catch(function onError(error) {
                    UI.showToast(error.message || 'Khong the tai chi tiet phieu gui.', 'error');
                });
                break;
            case 'return-boarding':
                openReturnModal(toInteger(actionButton.dataset.id));
                break;
            case 'open-return-from-detail':
                openReturnModal(toInteger(actionButton.dataset.id || Utils.qs('#boardingDetailRecordId').value));
                break;
            case 'save-care-note':
                handleSaveCareNote();
                break;
            case 'change-page':
                if (actionButton.dataset.target === 'owners') {
                    Store.setOwnerPage(toInteger(actionButton.dataset.page));
                    refreshOwnersSearch();
                }

                if (actionButton.dataset.target === 'pets') {
                    Store.setPetPage(toInteger(actionButton.dataset.page));
                    refreshPetsTable();
                }

                if (actionButton.dataset.target === 'boarding') {
                    Store.setBoardingPage(toInteger(actionButton.dataset.page));
                    refreshBoardingTable();
                }
                break;
            case 'view-pet':
                openCustomerPetDetail(toInteger(actionButton.dataset.id));
                break;
            case 'view-boarding-detail':
                openCustomerBoardingDetail(toInteger(actionButton.dataset.id)).catch(function onError(error) {
                    UI.showToast(error.message || 'Khong the tai ghi chu cham soc.', 'error');
                });
                break;
            default:
                break;
        }
    }

    function handleLogOut() {
        const logoutBtn = Utils.qs('#logoutBtn');
        if (!logoutBtn) return;

        logoutBtn.addEventListener('click', async () => {
            try {
                const response = await fetch('/logout', {
                    method: 'POST',
                    credentials: 'include'
                });

                if (response.ok) {
                    window.location.href = '/login';
                }
            } catch (err) {
                console.error(err);
            }
        });

    }

    function bindEvents() {


        var debouncedOwnerSearch = Utils.debounce(function onOwnerSearch(event) {
            Store.setOwnerSearch(event.target.value);
            refreshOwnersSearch();
        }, 350);
        var debouncedPetSearch = Utils.debounce(function onPetSearch(event) {
            Store.setPetSearch(event.target.value);
            refreshPetsTable();
        }, 350);
        var debouncedBoardingSearch = Utils.debounce(function onBoardingSearch(event) {
            Store.setBoardingKeyword(event.target.value);
            refreshBoardingTable();
        }, 350);
        var debouncedCustomerPetSearch = Utils.debounce(function onCustomerPetSearch(event) {
            Store.setCustomerPetSearch(event.target.value);
            UI.renderCustomerMyPets();
        }, 350);
        var debouncedCustomerHistorySearch = Utils.debounce(function onCustomerHistorySearch(event) {
            Store.setCustomerHistoryKeyword(event.target.value);
            UI.renderCustomerHistory();
        }, 350);

        document.addEventListener('click', handleDocumentClick);

        document.addEventListener('keydown', function onKeydown(event) {
            var targetNode = event.target && typeof event.target.closest === 'function' ? event.target : null;

            if (event.key === 'Escape') {
                UI.closeModal();
                UI.closeSidebar();
                return;
            }

            if (event.key === 'Enter' && Store.state.ui.activeModal) {
                var activeModal = Utils.qs('#' + Store.state.ui.activeModal);
                var activeForm = activeModal ? Utils.qs('form', activeModal) : null;

                if (activeForm && targetNode && !targetNode.closest('textarea') && !targetNode.closest('button')) {
                    event.preventDefault();

                    if (typeof activeForm.requestSubmit === 'function') {
                        activeForm.requestSubmit();
                    } else {
                        var submitButton = Utils.qs('button[type="submit"]', activeForm);

                        if (submitButton) {
                            submitButton.click();
                        }
                    }
                }
            }
        });

        document.addEventListener('input', function clearFieldValidity(event) {
            if (event.target.matches('input, select, textarea')) {
                event.target.setCustomValidity('');
            }
        });

        if (Utils.qs('#ownerSearchInput')) {
            Utils.qs('#ownerSearchInput').addEventListener('input', debouncedOwnerSearch);
        }

        if (Utils.qs('#petSearchInput')) {
            Utils.qs('#petSearchInput').addEventListener('input', debouncedPetSearch);
        }

        if (Utils.qs('#boardingSearchInput')) {
            Utils.qs('#boardingSearchInput').addEventListener('input', debouncedBoardingSearch);
        }

        if (Utils.qs('#boardingTypeFilter')) {
            Utils.qs('#boardingTypeFilter').addEventListener('change', function onTypeChange(event) {
                Store.setBoardingType(event.target.value);
                refreshBoardingTable();
            });
        }

        if (Utils.qs('#boardingOwnerFilter')) {
            Utils.qs('#boardingOwnerFilter').addEventListener('change', function onOwnerFilterChange(event) {
                Store.setBoardingOwner(event.target.value ? toInteger(event.target.value) : null);
                refreshBoardingTable();
            });
        }

        if (Utils.qs('#myPetsSearchInput')) {
            Utils.qs('#myPetsSearchInput').addEventListener('input', debouncedCustomerPetSearch);
        }

        if (Utils.qs('#historySearchInput')) {
            Utils.qs('#historySearchInput').addEventListener('input', debouncedCustomerHistorySearch);
        }

        if (Utils.qs('#boardingDateFrom')) {
            Utils.qs('#boardingDateFrom').addEventListener('change', function onDateChange() {
                Store.setBoardingDates(Utils.qs('#boardingDateFrom').value, Utils.qs('#boardingDateTo').value);
                refreshBoardingTable();
            });
        }

        if (Utils.qs('#boardingDateTo')) {
            Utils.qs('#boardingDateTo').addEventListener('change', function onDateChange() {
                Store.setBoardingDates(Utils.qs('#boardingDateFrom').value, Utils.qs('#boardingDateTo').value);
                refreshBoardingTable();
            });
        }

        if (Utils.qs('#reportYearInput')) {
            Utils.qs('#reportYearInput').addEventListener('change', function onYearChange(event) {
                var year = toInteger(event.target.value);

                if (!Number.isInteger(year) || year < 2020 || year > 2100) {
                    event.target.value = Store.state.reports.year;
                    UI.showToast('Nam bao cao khong hop le.', 'error');
                    return;
                }

                Store.setReportsFilters(year, Store.state.reports.groupBy);
                refreshReports();
            });
        }

        if (Utils.qs('#reportGroupBySelect')) {
            Utils.qs('#reportGroupBySelect').addEventListener('change', function onGroupByChange(event) {
                Store.setReportsFilters(Store.state.reports.year, event.target.value);
                refreshReports();
            });
        }

        if (Utils.qs('#ownerFormHasAccount')) {
            Utils.qs('#ownerFormHasAccount').addEventListener('change', function onAccountToggle(event) {
                UI.toggleOwnerAccountFields(event.target.checked, event.target.disabled);

                if (event.target.checked && isBlank(Utils.qs('#ownerAccountUsername').value)) {
                    Utils.qs('#ownerAccountUsername').value = Utils.qs('#ownerFormPhone').value.trim();
                }
            });
        }

        if (Utils.qs('#ownerFormPhone')) {
            Utils.qs('#ownerFormPhone').addEventListener('input', function syncUsername(event) {
                var checkbox = Utils.qs('#ownerFormHasAccount');
                var usernameField = Utils.qs('#ownerAccountUsername');

                if (checkbox && checkbox.checked && usernameField && isBlank(usernameField.value)) {
                    usernameField.value = event.target.value.trim();
                }
            });
        }

        if (Utils.qs('#returnPetDate')) {
            Utils.qs('#returnPetDate').addEventListener('change', function onReturnDateChange(event) {
                var recordId = toInteger(Utils.qs('#returnPetRecordId').value);
                var record = Store.findBoardingRecordById(recordId);

                if (record) {
                    refreshReturnPreview(record.id, event.target.value);
                }
            });
        }

        if (Utils.qs('#ownerForm')) {
            Utils.qs('#ownerForm').addEventListener('submit', handleOwnerSubmit);
        }

        if (Utils.qs('#petForm')) {
            Utils.qs('#petForm').addEventListener('submit', handlePetSubmit);
        }

        if (Utils.qs('#boardingForm')) {
            Utils.qs('#boardingForm').addEventListener('submit', handleBoardingSubmit);
        }

        if (Utils.qs('#returnPetForm')) {
            Utils.qs('#returnPetForm').addEventListener('submit', handleReturnSubmit);
        }
    }

    async function init() {
        UI.init();
        bindEvents();
        handleLogOut();
        var customerContext = isCustomerContext();

        try {
            if (!customerContext) {
                UI.setLoadingState('owners', true);
                UI.setLoadingState('pets', true);
                UI.setLoadingState('boarding', true);
                UI.renderAll();
            }

            if (customerContext) {
                await Store.bootstrapCustomer();
            } else {
                await Store.bootstrap();
            }
        } catch (error) {
            UI.showToast(error.message || 'Co loi khi tai du lieu ban dau.', 'error');
        } finally {
            UI.setLoadingState('owners', false);
            UI.setLoadingState('pets', false);
            UI.setLoadingState('boarding', false);
        }

        if (customerContext) {
            UI.renderCustomerAll();
        } else {
            UI.renderAll();
        }
    }

    window.AdminApp = {
        init: init
    };

    document.addEventListener('DOMContentLoaded', init);
}(window));
