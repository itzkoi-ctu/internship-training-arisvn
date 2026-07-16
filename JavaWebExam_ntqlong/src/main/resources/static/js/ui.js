const ui = {
    renderTable(data, currentPage, pageSize) {
        const tbody = utils.qs('#tableBody');
        const emptyState = utils.qs('#emptyState');
        
        tbody.innerHTML = '';

        if (data.length === 0) {
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';

        let html = '';
        data.forEach((item, index) => {
            const stt = (currentPage - 1) * pageSize + (index + 1);
            const avatar = utils.getAvatarEmoji(item.petType);
            console.log(item)
            const statusClass = item.status === 'boarding' ? 'status-boarding' : 'status-returned';
            const statusText = item.status === 'boarding' ? 'Đang gửi' : 'Đã trả';
            const statusBadge = `<span class="status ${statusClass}">${statusText}</span>`;

            
            const viewAction = `<button class="action-btn" title="Xem chi tiết">👁️</button>`;
            const checkAction = item.status === 'boarding'
                ? `<button class="action-btn check btn-checkout" data-id="${item.id}" title="Trả thú cưng">☑️</button>`
                : ``;

            html += `
                <tr>
                    <td>${stt}</td>
                    <td>
                        <div class="pet-info">
                            <div class="pet-avatar">${avatar}</div>
                            <div>
                                <div class="pet-name">${item.petName}</div>
                                <div class="pet-type">${item.petType}</div>
                            </div>
                        </div>
                    </td>
                    <td><strong>${item.ownerName}</strong></td>
                    <td>${utils.formatDate(item.checkin)}</td>
                    <td>${utils.formatDate(item.checkout)}</td>
                    <td><strong>${utils.formatCurrency(item.fee)}</strong></td>
                    <td>${statusBadge}</td>
                    <td>${viewAction} ${checkAction}</td>
                </tr>
            `;
        });

        tbody.innerHTML = html;
    },

    renderPagination(currentPage, totalPages) {
        const container = utils.qs('#pagination');
        if (totalPages <= 1) {
            container.innerHTML = '';
            return;
        }

        let html = `<button class="page-btn prev" ${currentPage === 1 ? 'disabled' : ''}>←</button>`;

        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="page-btn page-num ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
        }

        html += `
            <span style="font-size: 14px; color: var(--text-muted); margin: 0 8px;">${currentPage}/${totalPages}</span>
            <button class="page-btn next" ${currentPage === totalPages ? 'disabled' : ''}>→</button>
        `;

        container.innerHTML = html;
    },

    updateStats(stats) {
        utils.qs('#countAll').textContent = stats.all;
        utils.qs('#countBoarding').textContent = stats.boarding;
        utils.qs('#countReturned').textContent = stats.returned;
    },

    updateTabs(activeStatus) {
        utils.qsAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.status === activeStatus);
        });
    },

    renderPetSelect(pets) {
        const select = utils.qs('#petSelect');
        let html = '<option value="">-- Chọn thú cưng --</option>';
        pets.forEach(pet => {
            html += `<option value="${pet.id}">${pet.name} (${pet.type}) - Chủ: ${pet.owner}</option>`;
        });
        select.innerHTML = html;
    },

    // Modal Controls
    openModal() {
        utils.qs('#createModal').classList.add('active');
        utils.qs('#checkinDate').valueAsDate = new Date(); // Set default today
    },
    closeModal() {
        utils.qs('#createModal').classList.remove('active');
        utils.qs('#createForm').reset();
    },

    // Toast Message
    showToast(message) {
        const container = utils.qs('#toastContainer');
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;

        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
};