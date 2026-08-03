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

    function decodeJwt(token) {
        try {
            var base64Url = token.split('.')[1];
            var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            var jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
                return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            }).join(''));
            return JSON.parse(jsonPayload);
        } catch (e) {
            return null;
        }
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
        if (isValid) {
            field.classList.remove('is-invalid');
        } else {
            field.classList.add('is-invalid');
        }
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

    function setButtonLoading(form, isLoading) {
        if (!form) return;
        var submitBtn = Utils.qs('button[type="submit"]', form);
        if (!submitBtn) return;

        submitBtn.disabled = isLoading;
        if (isLoading) {
            submitBtn.dataset.originalText = submitBtn.innerHTML;
            submitBtn.textContent = 'Đang xử lý...';
        } else {
            submitBtn.innerHTML = submitBtn.dataset.originalText || submitBtn.innerHTML;
        }
    }

    function handleBackendValidationErrors(errors, formId) {
        if (!errors || typeof errors !== 'object') {
            return;
        }

        var errorMessages = {
            name: 'Tên không hợp lệ hoặc vượt quá độ dài cho phép.',
            phone: 'Số điện thoại này đã được đăng ký hoặc không hợp lệ.',
            email: 'Email không hợp lệ hoặc vượt quá độ dài cho phép.',
            address: 'Địa chỉ không hợp lệ hoặc vượt quá độ dài cho phép.',
            username: 'Tên đăng nhập đã tồn tại trong hệ thống hoặc không hợp lệ.',
            password: 'Mật khẩu phải từ 6 đến 100 ký tự.',
            type: 'Loại thú cưng không hợp lệ hoặc quá dài.',
            breed: 'Giống thú cưng không hợp lệ hoặc quá dài.',
            age: 'Tuổi thú cưng phải từ 0 đến 100.',
            weight: 'Cân nặng phải từ 0 đến 200kg.',
            imageUrl: 'Đường dẫn ảnh không được vượt quá 500 ký tự.',
            notes: 'Ghi chú không được vượt quá 1000 ký tự.',
            note: 'Nội dung ghi chú chăm sóc không được vượt quá 2000 ký tự.',
            pricePerDay: 'Đơn giá mỗi ngày không hợp lệ hoặc quá lớn.',
            petId: 'Vui lòng chọn thú cưng hợp lệ.',
            checkInDate: 'Ngày check-in không hợp lệ.',
            expectedCheckOutDate: 'Ngày dự kiến trả không hợp lệ.'
        };

        var matchedFields = [];

        Object.entries(errors).forEach(function ([field, msg]) {
            var fieldId = '';

            if (formId === 'ownerForm') {
                if (field === 'username') {
                    fieldId = 'ownerAccountUsername';
                } else if (field === 'password') {
                    fieldId = 'ownerAccountPassword';
                } else {
                    fieldId = 'ownerForm' + field.charAt(0).toUpperCase() + field.slice(1);
                }
            } else if (formId === 'petForm') {
                fieldId = 'petForm' + field.charAt(0).toUpperCase() + field.slice(1);
            } else if (formId === 'boardingForm') {
                if (field === 'petId') {
                    fieldId = 'boardingFormPet';
                } else if (field === 'checkInDate') {
                    fieldId = 'boardingFormCheckin';
                } else if (field === 'expectedCheckOutDate') {
                    fieldId = 'boardingFormExpected';
                } else if (field === 'pricePerDay') {
                    fieldId = 'boardingFormPrice';
                } else if (field === 'notes') {
                    fieldId = 'boardingFormNote';
                }
            } else if (formId === 'careNoteForm') {
                if (field === 'note') {
                    fieldId = 'boardingDetailNoteInput';
                }
            }

            if (fieldId) {
                var inputNode = Utils.qs('#' + fieldId);
                var localMsg = errorMessages[field] || 'Dữ liệu nhập không hợp lệ.';

                if (inputNode) {
                    inputNode.setCustomValidity(localMsg);
                    inputNode.classList.add('is-invalid');
                    matchedFields.push(inputNode);
                }

                UI.setFieldError(fieldId, localMsg);
            }
        });

        if (matchedFields.length > 0) {
            focusFirstInvalid(matchedFields);
        }
    }

    function saveFormDraft(formId) {
        try {
            if (formId === 'ownerForm') {
                var idVal = Utils.qs('#ownerFormId').value;
                if (idVal) return;

                var draft = {
                    name: Utils.qs('#ownerFormName').value.trim(),
                    phone: Utils.qs('#ownerFormPhone').value.trim(),
                    email: Utils.qs('#ownerFormEmail').value.trim(),
                    address: Utils.qs('#ownerFormAddress').value.trim(),
                    createAccount: Utils.qs('#ownerFormHasAccount') ? Utils.qs('#ownerFormHasAccount').checked : false
                };
                localStorage.setItem('draft_ownerForm', JSON.stringify(draft));
            } else if (formId === 'petForm') {
                var idVal = Utils.qs('#petFormId').value;
                if (idVal) return; // Do not save draft in edit mode

                var draft = {
                    name: Utils.qs('#petFormName').value.trim(),
                    type: Utils.qs('#petFormType').value,
                    breed: Utils.qs('#petFormBreed').value.trim(),
                    age: Utils.qs('#petFormAge').value,
                    weight: Utils.qs('#petFormWeight').value,
                    imageUrl: Utils.qs('#petFormImageUrl').value.trim()
                };
                localStorage.setItem('draft_petForm', JSON.stringify(draft));
            } else if (formId === 'boardingForm') {
                var draft = {
                    petId: Utils.qs('#boardingFormPet').value,
                    pricePerDay: Utils.qs('#boardingFormPrice').value,
                    notes: Utils.qs('#boardingFormNote').value.trim()
                };
                localStorage.setItem('draft_boardingForm', JSON.stringify(draft));
            }
        } catch (e) {
            console.error('Failed to save form draft', e);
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
            UI.setFieldError('ownerFormName', 'Tên chủ nuôi không được để trống.');
            isValid = false;
        } else if (payload.name.length > 100) {
            UI.setFieldError('ownerFormName', 'Tên chủ nuôi không được vượt quá 100 ký tự.');
            isValid = false;
        }

        if (isBlank(payload.phone)) {
            UI.setFieldError('ownerFormPhone', 'Số điện thoại không được để trống.');
            isValid = false;
        } else if (!validatePhone(payload.phone)) {
            UI.setFieldError('ownerFormPhone', 'Số điện thoại chưa đúng định dạng.');
            isValid = false;
        } else if (payload.phone.length > 20) {
            UI.setFieldError('ownerFormPhone', 'Số điện thoại không được vượt quá 20 ký tự.');
            isValid = false;
        }

        if (!validateEmail(payload.email)) {
            UI.setFieldError('ownerFormEmail', 'Email chưa đúng định dạng.');
            isValid = false;
        } else if (payload.email && payload.email.length > 100) {
            UI.setFieldError('ownerFormEmail', 'Email không được vượt quá 100 ký tự.');
            isValid = false;
        }

        if (payload.address && payload.address.length > 255) {
            UI.setFieldError('ownerFormAddress', 'Địa chỉ không được vượt quá 255 ký tự.');
            isValid = false;
        }

        if (payload.createAccount) {
            if (isBlank(payload.username)) {
                UI.setFieldError('ownerAccountUsername', 'Username customer không được để trống.');
                isValid = false;
            } else if (payload.username.length < 3 || payload.username.length > 50) {
                UI.setFieldError('ownerAccountUsername', 'Tên đăng nhập phải từ 3 đến 50 ký tự.');
                isValid = false;
            }

            if (isBlank(payload.password)) {
                UI.setFieldError('ownerAccountPassword', 'Mật khẩu customer không được để trống.');
                isValid = false;
            } else if (payload.password.length < 6 || payload.password.length > 100) {
                UI.setFieldError('ownerAccountPassword', 'Mật khẩu phải từ 6 đến 100 ký tự.');
                isValid = false;
            }
        }

        if (!isValid) {
            UI.showToast('Vui lòng kiểm tra lại thông tin chủ nuôi.', 'error');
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

        var ageRaw = Utils.qs('#petFormAge').value.trim();
        var isAgeValid = !isBlank(ageRaw) && Number.isFinite(payload.age) && payload.age >= 0 && payload.age <= 100;
        var ageMsg = isBlank(ageRaw) ? 'Tuổi thú cưng không được để trống.' : (!Number.isFinite(payload.age) || payload.age < 0 ? 'Tuổi thú cưng phải lớn hơn hoặc bằng 0.' : 'Tuổi thú cưng không hợp lệ (tối đa 100).');

        var weightRaw = Utils.qs('#petFormWeight').value.trim();
        var isWeightValid = !isBlank(weightRaw) && Number.isFinite(payload.weight) && payload.weight >= 0 && payload.weight <= 200;
        var weightMsg = isBlank(weightRaw) ? 'Cân nặng không được để trống.' : (!Number.isFinite(payload.weight) || payload.weight < 0 ? 'Cân nặng phải lớn hơn hoặc bằng 0.' : 'Cân nặng không thực tế (tối đa 200kg).');

        isValid = invalidateField(Utils.qs('#petFormName'), !isBlank(payload.name) && payload.name.length <= 100, isBlank(payload.name) ? 'Tên thú cưng không được để trống.' : 'Tên thú cưng không được vượt quá 100 ký tự.') && isValid;
        isValid = invalidateField(Utils.qs('#petFormType'), !isBlank(payload.type) && payload.type.length <= 20, isBlank(payload.type) ? 'Loại thú cưng không được để trống.' : 'Loại thú cưng không được vượt quá 20 ký tự.') && isValid;
        isValid = invalidateField(Utils.qs('#petFormBreed'), !isBlank(payload.breed) && payload.breed.length <= 100, isBlank(payload.breed) ? 'Giống thú cưng không được để trống.' : 'Giống thú cưng không được vượt quá 100 ký tự.') && isValid;
        isValid = invalidateField(Utils.qs('#petFormOwner'), Number.isInteger(payload.ownerId) && payload.ownerId > 0, 'Vui lòng chọn chủ nuôi.') && isValid;
        isValid = invalidateField(Utils.qs('#petFormAge'), isAgeValid, ageMsg) && isValid;
        isValid = invalidateField(Utils.qs('#petFormWeight'), isWeightValid, weightMsg) && isValid;

        if (!isBlank(payload.imageUrl)) {
            isValid = invalidateField(Utils.qs('#petFormImageUrl'), /^https?:\/\//i.test(payload.imageUrl) && payload.imageUrl.length <= 500, payload.imageUrl.length > 500 ? 'Đường dẫn ảnh không được vượt quá 500 ký tự.' : 'Image URL cần bắt đầu bằng http:// hoặc https://.') && isValid;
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
        var noteField = Utils.qs('#boardingFormNote');
        var fields = [petField, checkInField, expectedField, priceField, noteField];
        var isValid = true;

        fields.forEach(function clearValidity(field) {
            if (field) {
                field.setCustomValidity('');
            }
        });

        var priceRaw = Utils.qs('#boardingFormPrice').value.trim();
        var isPriceValid = !isBlank(priceRaw) && Number.isFinite(payload.pricePerDay) && payload.pricePerDay >= 0 && payload.pricePerDay <= 1000000000;
        var priceMsg = isBlank(priceRaw) ? 'Đơn giá mỗi ngày không được để trống.' : (!Number.isFinite(payload.pricePerDay) || payload.pricePerDay < 0 ? 'Đơn giá mỗi ngày phải lớn hơn hoặc bằng 0.' : 'Đơn giá quá lớn.');

        isValid = invalidateField(petField, Number.isInteger(payload.petId) && payload.petId > 0, 'Vui lòng chọn thú cưng.') && isValid;
        isValid = invalidateField(checkInField, !isBlank(payload.checkInDate), 'Ngày check-in không được để trống.') && isValid;
        isValid = invalidateField(expectedField, !isBlank(payload.expectedCheckOutDate), 'Ngày dự kiến trả không được để trống.') && isValid;
        isValid = invalidateField(priceField, isPriceValid, priceMsg) && isValid;
        isValid = invalidateField(noteField, !payload.notes || payload.notes.length <= 1000, 'Ghi chú không được vượt quá 1000 ký tự.') && isValid;

        if (!isBlank(payload.checkInDate) && !isBlank(payload.expectedCheckOutDate)) {
            isValid = invalidateField(expectedField, new Date(payload.expectedCheckOutDate) >= new Date(payload.checkInDate), 'Ngày dự kiến trả không được trước ngày check-in.') && isValid;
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
            tasks.push(Store.loadDashboard());
            tasks.push(Store.loadReportsOverview());
        }

        if (config.dashboardRevenue) {
            // Deprecated, no action needed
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
            UI.showToast('Không tìm thấy dữ liệu thú cưng.', 'error');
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
            UI.showToast('Không tìm thấy phiếu gửi cần checkout.', 'error');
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
            UI.showToast(error.message || 'Không thể tải preview checkout.', 'error');
        }
    }

    async function openBoardingDetail(recordId) {
        var detail = await Store.loadBoardingDetail(recordId, true);
        UI.renderBoardingDetail(detail);
        UI.openModal('modal-boarding-detail');
    }

    async function openCustomerPetDetail(petId) {
        var pet = Store.findCustomerPetById(petId);

        if (!pet) {
            UI.showToast('Không tìm thấy thú cưng.', 'error');
            return;
        }

        try {
            var records = await Store.getCustomerBoardingsByPet(petId);
            UI.renderCustomerPetDetail(pet, records);
            UI.openModal('modal-pet-detail');
        } catch (error) {
            UI.showToast(error.message || 'Không thể tải lịch sử lưu trú của thú cưng.', 'error');
        }
    }

    async function openCustomerBoardingDetail(recordId) {
        var record = Store.findCustomerBoardingById(recordId);

        if (!record) {
            UI.showToast('Không tìm thấy phiếu gửi.', 'error');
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
            message: target && target.message ? target.message : 'Bạn có chắc chắn muốn xóa dữ liệu này?'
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
            UI.showToast('Đã xóa chủ nuôi thành công.');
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
            UI.showToast('Đã xóa thú cưng thành công.');
        }
    }

    async function handleOwnerSubmit(event) {
        var payload;
        var form = event.target;

        event.preventDefault();
        payload = collectOwnerPayload();

        if (payload.createAccount && isBlank(payload.username)) {
            payload.username = payload.phone;
        }

        if (!validateOwnerPayload(payload)) {
            return;
        }

        setButtonLoading(form, true);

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
            localStorage.removeItem('draft_ownerForm');
            UI.showToast(payload.id ? 'Cập nhật chủ nuôi thành công.' : 'Thêm chủ nuôi thành công.');
        } catch (error) {
            if (error.payload && error.payload.errors) {
                handleBackendValidationErrors(error.payload.errors, 'ownerForm');
                UI.showToast('Vui lòng kiểm tra lại thông tin chủ nuôi.', 'error');
                return;
            }

            if (error.partialSuccess) {
                await reloadData({
                    owners: true,
                    pets: true,
                    overview: true,
                    boardingPage: true,
                    boardingSnapshot: true
                });
                UI.closeModal();
                localStorage.removeItem('draft_ownerForm');
                UI.showToast(error.partialMessage || error.message || 'Đã lưu chủ nuôi, nhưng tạo tài khoản thất bại.', 'error');
                return;
            }

            UI.showToast(error.message || 'Không thể lưu chủ nuôi.', 'error');
        } finally {
            setButtonLoading(form, false);
        }
    }

    async function handlePetSubmit(event) {
        var payload;
        var form = event.target;

        event.preventDefault();
        payload = collectPetPayload();

        if (!validatePetPayload(payload)) {
            return;
        }

        setButtonLoading(form, true);

        try {
            await Store.savePet(payload);
            await reloadData({
                owners: true,
                pets: true,
                overview: true
            });
            UI.closeModal();
            localStorage.removeItem('draft_petForm');
            UI.showToast(payload.id ? 'Cập nhật thú cưng thành công.' : 'Thêm thú cưng thành công.');
        } catch (error) {
            if (error.payload && error.payload.errors) {
                handleBackendValidationErrors(error.payload.errors, 'petForm');
                UI.showToast('Vui lòng kiểm tra lại thông tin thú cưng.', 'error');
                return;
            }
            UI.showToast(error.message || 'Không thể lưu thú cưng.', 'error');
        } finally {
            setButtonLoading(form, false);
        }
    }

    async function handleBoardingSubmit(event) {
        var payload;
        var form = event.target;

        event.preventDefault();
        payload = collectBoardingPayload();

        if (!validateBoardingPayload(payload)) {
            return;
        }

        setButtonLoading(form, true);

        try {
            await Store.createBoarding(payload);
            await reloadData({
                pets: true,
                overview: true,
                boardingPage: true,
                boardingSnapshot: true
            });
            UI.closeModal();
            localStorage.removeItem('draft_boardingForm');
            UI.showToast('Tạo phiếu gửi thành công.');
        } catch (error) {
            if (error.payload && error.payload.errors) {
                handleBackendValidationErrors(error.payload.errors, 'boardingForm');
                UI.showToast('Vui lòng kiểm tra lại thông tin phiếu gửi.', 'error');
                return;
            }
            UI.showToast(error.message || 'Không thể tạo phiếu gửi.', 'error');
        } finally {
            setButtonLoading(form, false);
        }
    }

    async function handleReturnSubmit(event) {
        var payload;
        var form = event.target;

        event.preventDefault();
        payload = collectReturnPayload();

        if (!validateReturnPayload(payload)) {
            return;
        }

        setButtonLoading(form, true);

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
            UI.showToast('Checkout thành công.');
        } catch (error) {
            UI.showToast(error.message || 'Không thể checkout thú cưng.', 'error');
        } finally {
            setButtonLoading(form, false);
        }
    }

    async function handleSaveCareNote() {
        var recordId = toInteger(Utils.qs('#boardingDetailRecordId').value);
        var note = Utils.qs('#boardingDetailNoteInput').value.trim();
        var saveBtn = Utils.qs('#boardingDetailSaveNoteBtn');
        var detail;

        if (!recordId) {
            UI.showToast('Không tìm thấy phiếu gửi để thêm ghi chú.', 'error');
            return;
        }

        if (isBlank(note)) {
            UI.showToast('Nội dung ghi chú không được để trống.', 'error');
            return;
        } else if (note.length > 2000) {
            UI.showToast('Nội dung ghi chú không được vượt quá 2000 ký tự.', 'error');
            return;
        }

        if (saveBtn) {
            saveBtn.disabled = true;
            saveBtn.textContent = 'Đang lưu...';
        }

        try {
            await Store.createCareNote({
                boardingRecordId: recordId,
                note: note
            });
            await Promise.all([
                Store.loadDashboard(),
                Store.loadBoardingDetail(recordId, true)
            ]);
            detail = await Store.loadBoardingDetail(recordId, false);
            UI.renderDashboard();
            UI.renderReports();
            UI.renderBoardingDetail(detail);
            UI.showToast('Đã thêm ghi chú chăm sóc thành công.');
        } catch (error) {
            if (error.payload && error.payload.errors) {
                handleBackendValidationErrors(error.payload.errors, 'careNoteForm');
            }
            UI.showToast(error.message || 'Không thể thêm ghi chú chăm sóc.', 'error');
        } finally {
            if (saveBtn) {
                saveBtn.disabled = false;
                saveBtn.textContent = 'Lưu ghi chú';
            }
        }
    }

    async function refreshOwnersSearch() {
        UI.setLoadingState('owners', true);
        UI.renderOwners();

        try {
            await Store.loadOwnersPage();
        } catch (error) {
            UI.showToast(error.message || 'Không thể tìm chủ nuôi.', 'error');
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
            UI.showToast(error.message || 'Không thể tải danh sách thú cưng.', 'error');
        } finally {
            UI.setLoadingState('pets', false);
            UI.renderPets();
        }
    }

    async function refreshCustomerPetsTable() {
        UI.renderCustomerMyPets();
        try {
            await Store.loadCustomerPets();
        } catch (error) {
            UI.showToast(error.message || 'Không thể tải danh sách thú cưng.', 'error');
        } finally {
            UI.renderCustomerMyPets();
        }
    }

    async function refreshBoardingTable() {
        UI.setLoadingState('boarding', true);
        UI.renderBoarding();

        try {
            await Store.loadBoardingPage();
        } catch (error) {
            UI.showToast(error.message || 'Không thể tải danh sách phiếu gửi.', 'error');
        } finally {
            UI.setLoadingState('boarding', false);
            UI.renderBoarding();
        }
    }

    async function refreshReports() {
        try {
            await Promise.all([
                Store.loadReportsOverview(),
                Store.loadReportsRevenue()
            ]);
            UI.renderReports();
        } catch (error) {
            UI.showToast(error.message || 'Không thể tải dữ liệu báo cáo.', 'error');
        }
    }

    async function requestReportSummary() {
        var btn = Utils.qs('#reportsAiSummaryBtn');
        var statusNode = Utils.qs('#reportsAiSummaryStatus');
        var originalText = btn ? btn.innerHTML : '';

        if (btn) {
            btn.disabled = true;
            btn.innerHTML = 'Đang tóm tắt...';
        }
        if (statusNode) {
            statusNode.textContent = 'Đang xử lý';
        }

        try {
            var summary = await AdminApi.get(AdminApi.withQuery('/report/ai-summary', {
                year: Store.state.reports.year,
                groupBy: Store.state.reports.groupBy
            }));

            var text = summary && summary.summary ? summary.summary : 'Chưa đủ dữ liệu để kết luận.';
            Store.setReportsAiSummary(text);
            UI.renderReports();
            if (statusNode) {
                statusNode.textContent = 'Đã tạo';
            }
        } catch (error) {
            UI.showToast(error.message || 'Không thể tạo tóm tắt AI.', 'error');
            if (statusNode) {
                statusNode.textContent = 'Thất bại';
            }
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = originalText;
            }
        }
    }

    async function refreshCustomerActive() {
        UI.setLoadingState('customerActive', true);
        UI.renderCustomerCurrentBoarding();

        try {
            await Store.loadCustomerActivePage();
        } catch (error) {
            UI.showToast(error.message || 'Không thể tải danh sách đang gửi.', 'error');
        } finally {
            UI.setLoadingState('customerActive', false);
            UI.renderCustomerCurrentBoarding();
        }
    }

    async function refreshCustomerHistory() {
        UI.setLoadingState('customerHistory', true);
        UI.renderCustomerHistory();

        try {
            await Store.loadCustomerHistoryPage();
        } catch (error) {
            UI.showToast(error.message || 'Không thể tải lịch sử gửi.', 'error');
        } finally {
            UI.setLoadingState('customerHistory', false);
            UI.renderCustomerHistory();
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
            refreshPetsTable();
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
                refreshCustomerPetsTable();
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
                Utils.qs('#boardingDateFrom').classList.remove('is-invalid');
            }
            if (Utils.qs('#boardingDateTo')) {
                Utils.qs('#boardingDateTo').value = '';
                Utils.qs('#boardingDateTo').classList.remove('is-invalid');
            }
            var container = Utils.qs('#advancedFiltersContainer');
            if (container) {
                container.style.display = 'none';
            }
            var btn = Utils.qs('#toggleAdvancedFiltersBtn');
            if (btn) {
                btn.style.backgroundColor = '';
                btn.style.color = '';
                btn.classList.remove('is-active');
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
                UI.showToast(error.message || 'Không thể xóa dữ liệu.', 'error');
            });
            return;
        }

        if (!actionButton) {
            return;
        }

        switch (actionButton.dataset.action) {
            case 'close-modal':
                if (actionButton.textContent.trim() === 'Hủy' || actionButton.textContent.trim() === 'Huy' || actionButton.classList.contains('btn-ghost')) {
                    var activeModalId = Store.state.ui.activeModal;
                    if (activeModalId === 'modal-owner-form') {
                        localStorage.removeItem('draft_ownerForm');
                    } else if (activeModalId === 'modal-pet-form') {
                        localStorage.removeItem('draft_petForm');
                    } else if (activeModalId === 'modal-boarding-form') {
                        localStorage.removeItem('draft_boardingForm');
                    }
                }
                UI.closeModal();
                break;
            case 'add-owner':
                openOwnerCreateModal();
                break;
            case 'view-owner':
                openOwnerDetail(toInteger(actionButton.dataset.id)).catch(function onError(error) {
                    UI.showToast(error.message || 'Không thể tải chi tiết chủ nuôi.', 'error');
                });
                break;
            case 'edit-owner':
                openOwnerEditModal(toInteger(actionButton.dataset.id)).catch(function onError(error) {
                    UI.showToast(error.message || 'Không thể tải form chủ nuôi.', 'error');
                });
                break;
            case 'delete-owner':
                promptDelete({
                    type: 'owner',
                    id: toInteger(actionButton.dataset.id),
                    message: 'Bạn có chắc chắn muốn xóa chủ nuôi này?'
                });
                break;
            case 'view-owner-pets':
                if (Store.state.owners.detail) {
                    Store.setPetOwnerFilter(Store.state.owners.detail.id, Store.state.owners.detail.name);
                    Store.setActivePage('pets');
                    UI.closeModal();
                    UI.renderAll();
                    refreshPetsTable();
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
                    message: 'Bạn có chắc chắn muốn xóa thú cưng này?'
                });
                break;
            case 'add-boarding':
                openBoardingCreateModal();
                break;
            case 'view-boarding':
                openBoardingDetail(toInteger(actionButton.dataset.id)).catch(function onError(error) {
                    UI.showToast(error.message || 'Không thể tải chi tiết phiếu gửi.', 'error');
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

                if (actionButton.dataset.target === 'customerActive') {
                    Store.setCustomerActivePageNum(toInteger(actionButton.dataset.page));
                    refreshCustomerActive();
                }

                if (actionButton.dataset.target === 'customerHistory') {
                    Store.setCustomerHistoryPageNum(toInteger(actionButton.dataset.page));
                    refreshCustomerHistory();
                }

                if (actionButton.dataset.target === 'customer-pets') {
                    Store.setCustomerPetPageNum(toInteger(actionButton.dataset.page));
                    refreshCustomerPetsTable();
                }
                break;
            case 'view-pet':
                openCustomerPetDetail(toInteger(actionButton.dataset.id));
                break;
            case 'view-boarding-detail':
                openCustomerBoardingDetail(toInteger(actionButton.dataset.id)).catch(function onError(error) {
                    UI.showToast(error.message || 'Không thể tải ghi chú chăm sóc.', 'error');
                });
                break;
            case 'export-excel':
                if (typeof UI.exportReportsExcel === 'function') {
                    UI.exportReportsExcel();
                }
                break;
            case 'export-pdf':
                if (typeof UI.exportReportsPdf === 'function') {
                    UI.exportReportsPdf();
                }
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
                await fetch('/api/v1/auth/logout', {
                    method: 'POST',
                    credentials: 'same-origin'
                });
            } catch (err) {
                console.error('Logout error:', err);
            } finally {
                localStorage.removeItem('accessToken');
                window.location.href = '/login';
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
            refreshCustomerPetsTable();
        }, 350);
        var debouncedCustomerHistorySearch = Utils.debounce(function onCustomerHistorySearch(event) {
            Store.setCustomerHistoryKeyword(event.target.value);
            Store.setCustomerHistoryPageNum(1);
            refreshCustomerHistory();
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
                event.target.classList.remove('is-invalid');
                var form = event.target.closest('form');
                if (form && (form.id === 'ownerForm' || form.id === 'petForm' || form.id === 'boardingForm')) {
                    saveFormDraft(form.id);
                }
            }
        });

        document.addEventListener('change', function onFieldChange(event) {
            if (event.target.matches('input, select, textarea')) {
                var form = event.target.closest('form');
                if (form && (form.id === 'ownerForm' || form.id === 'petForm' || form.id === 'boardingForm')) {
                    saveFormDraft(form.id);
                }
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

        if (Utils.qs('#toggleAdvancedFiltersBtn')) {
            Utils.qs('#toggleAdvancedFiltersBtn').addEventListener('click', function toggleFilters() {
                var container = Utils.qs('#advancedFiltersContainer');
                var btn = Utils.qs('#toggleAdvancedFiltersBtn');
                if (container) {
                    var isHidden = container.style.display === 'none';
                    container.style.display = isHidden ? 'flex' : 'none';
                    btn.classList.toggle('is-active', isHidden);
                    if (isHidden) {
                        btn.style.backgroundColor = 'var(--slate-100)';
                        btn.style.color = 'var(--slate-900)';
                    } else {
                        btn.style.backgroundColor = '';
                        btn.style.color = '';
                    }
                }
            });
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

        if (Utils.qs('#petOwnerFilter')) {
            Utils.qs('#petOwnerFilter').addEventListener('change', function onPetOwnerFilterChange(event) {
                var selectedOwnerId = event.target.value ? toInteger(event.target.value) : null;
                var selectedOwnerName = '';
                if (selectedOwnerId) {
                    var selectedOwner = (Store.state.owners.all || []).find(function (o) {
                        return o.id === selectedOwnerId;
                    });
                    if (selectedOwner) {
                        selectedOwnerName = selectedOwner.name;
                    }
                }
                Store.setPetOwnerFilter(selectedOwnerId, selectedOwnerName);
                refreshPetsTable();
            });
        }

        if (Utils.qs('#myPetsSearchInput')) {
            Utils.qs('#myPetsSearchInput').addEventListener('input', debouncedCustomerPetSearch);
        }

        if (Utils.qs('#historySearchInput')) {
            Utils.qs('#historySearchInput').addEventListener('input', debouncedCustomerHistorySearch);
        }

        function validateBoardingDateRange() {
            var fromField = Utils.qs('#boardingDateFrom');
            var toField = Utils.qs('#boardingDateTo');
            if (!fromField || !toField) return true;

            var fromVal = fromField.value;
            var toVal = toField.value;

            if (fromVal && toVal && new Date(fromVal) > new Date(toVal)) {
                fromField.classList.add('is-invalid');
                toField.classList.add('is-invalid');
                UI.showToast('Ngày bắt đầu không được lớn hơn ngày kết thúc.', 'error');
                return false;
            } else {
                fromField.classList.remove('is-invalid');
                toField.classList.remove('is-invalid');
                return true;
            }
        }

        if (Utils.qs('#boardingDateFrom')) {
            Utils.qs('#boardingDateFrom').addEventListener('change', function onDateChange() {
                if (validateBoardingDateRange()) {
                    Store.setBoardingDates(Utils.qs('#boardingDateFrom').value, Utils.qs('#boardingDateTo').value);
                    refreshBoardingTable();
                }
            });
        }

        if (Utils.qs('#boardingDateTo')) {
            Utils.qs('#boardingDateTo').addEventListener('change', function onDateChange() {
                if (validateBoardingDateRange()) {
                    Store.setBoardingDates(Utils.qs('#boardingDateFrom').value, Utils.qs('#boardingDateTo').value);
                    refreshBoardingTable();
                }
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

        if (Utils.qs('#reportsAiSummaryBtn')) {
            Utils.qs('#reportsAiSummaryBtn').addEventListener('click', function onAiSummaryClick() {
                requestReportSummary();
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

    // ============ CHATBOT ============
    function initChat() {
        var chatToggle = document.getElementById('chatToggle');
        var chatPanel = document.getElementById('chatPanel');
        var chatClose = document.getElementById('chatClose');
        var chatForm = document.getElementById('chatForm');
        var chatInput = document.getElementById('chatInput');
        var chatMessages = document.getElementById('chatMessages');
        var chatSend = document.getElementById('chatSend');

        if (!chatToggle || !chatPanel) return;

        var isChatBusy = false;

        chatToggle.addEventListener('click', function () {
            var isHidden = chatPanel.classList.contains('chat-panel--hidden');
            chatPanel.classList.toggle('chat-panel--hidden', !isHidden);
            if (isHidden) {
                chatInput.focus();
                scrollChatToBottom();
            }
        });

        chatClose.addEventListener('click', function () {
            chatPanel.classList.add('chat-panel--hidden');
        });

        chatForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var message = chatInput.value.trim();
            if (!message || isChatBusy) return;

            appendChatMessage('user', message);
            chatInput.value = '';
            chatInput.focus();

            isChatBusy = true;
            chatSend.disabled = true;
            showTypingIndicator();

            AdminApi.post(isCustomerContext() ? '/chat/customer' : '/chat/admin', {message: message}, {timeoutMs: 120000})
                .then(function (res) {
                    removeTypingIndicator();
                    var reply = (res && res.reply) ? res.reply : (res && res.data && res.data.reply) ? res.data.reply : 'Xin lỗi, tôi không thể trả lời lúc này.';
                    appendChatMessage('bot', reply);
                })
                .catch(function (err) {
                    removeTypingIndicator();
                    var errorMsg = '⚠️ Có lỗi xảy ra. Vui lòng thử lại sau.';
                    if (err && err.message) errorMsg = '⚠️ ' + err.message;
                    appendChatMessage('bot', errorMsg);
                })
                .finally(function () {
                    isChatBusy = false;
                    chatSend.disabled = false;
                });
        });

        function appendChatMessage(role, text) {
            var isBot = role === 'bot';
            var msgDiv = document.createElement('div');
            msgDiv.className = 'chat-msg chat-msg--' + role;

            var html = '';
            if (isBot) {
                html += '<div class="chat-msg__avatar">🐾</div>';
            }
            html += '<div class="chat-msg__bubble"></div>';
            msgDiv.innerHTML = html;
            msgDiv.querySelector('.chat-msg__bubble').textContent = text;

            chatMessages.appendChild(msgDiv);
            scrollChatToBottom();
        }

        function showTypingIndicator() {
            var typingDiv = document.createElement('div');
            typingDiv.className = 'chat-typing';
            typingDiv.id = 'chatTyping';
            typingDiv.innerHTML = '<div class="chat-msg__avatar">🐾</div>' +
                '<div class="chat-typing__dots">' +
                '<span class="chat-typing__dot"></span>' +
                '<span class="chat-typing__dot"></span>' +
                '<span class="chat-typing__dot"></span>' +
                '</div>';
            chatMessages.appendChild(typingDiv);
            scrollChatToBottom();
        }

        function removeTypingIndicator() {
            var typing = document.getElementById('chatTyping');
            if (typing) typing.remove();
        }

        function scrollChatToBottom() {
            setTimeout(function () {
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 50);
        }
    }

    async function init() {
        var token = localStorage.getItem('accessToken');
        if (!token) {
            window.location.replace('/login');
            return;
        }

        var payload = decodeJwt(token);
        var roles = payload ? (payload.roles || []) : [];
        var customerContext = isCustomerContext();

        if (customerContext && !roles.includes('ROLE_CUSTOMER')) {
            if (roles.includes('ROLE_ADMIN')) {
                window.location.replace('/manage');
            } else {
                localStorage.removeItem('accessToken');
                window.location.replace('/login');
            }
            return;
        }

        if (!customerContext && !roles.includes('ROLE_ADMIN')) {
            if (roles.includes('ROLE_CUSTOMER')) {
                window.location.replace('/customer');
            } else {
                localStorage.removeItem('accessToken');
                window.location.replace('/login');
            }
            return;
        }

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
            UI.showToast(error.message || 'Có lỗi xảy ra khi tải dữ liệu ban đầu.', 'error');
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

        if (document.getElementById('chatWidget')) {
            initChat();
        }
    }

    window.AdminApp = {
        init: init
    };

    document.addEventListener('DOMContentLoaded', init);
}(window));
