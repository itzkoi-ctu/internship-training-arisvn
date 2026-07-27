'use strict';

/*
   HELPERS & UTILS
   */
function qs(selector, ctx = document) {
    return ctx.querySelector(selector);
}

function qsAll(selector, ctx = document) {
    return ctx.querySelectorAll(selector);
}

function show(selector) {
    const el = qs(selector);
    if (el) el.style.display = '';
}

function hide(selector) {
    const el = qs(selector);
    if (el) el.style.display = 'none';
}

function debounce(fn, delay = 300) {
    let timerId = null;

    function debounced(...args) {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn.apply(this, args), delay);
    }

    debounced.cancel = () => clearTimeout(timerId);
    return debounced;
}

function formatCurrency(value, emptyText = '-') {
    const amount = Number(value);
    if (!Number.isFinite(amount)) return emptyText;
    return `${amount.toLocaleString('vi-VN')} VND`;
}

function formatNumber(value, emptyText = '-') {
    const amount = Number(value);
    if (!Number.isFinite(amount)) return emptyText;
    return amount.toLocaleString('vi-VN');
}

function formatDate(value, emptyText = '-') {
    if (!value) return emptyText;

    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
        if (typeof value === 'string' && value.includes('-')) {
            const [year, month, day] = value.split('-');
            return `${day}/${month}/${year}`;
        }
        return emptyText;
    }

    return parsed.toLocaleDateString('vi-VN');
}

function formatDateTime(value, emptyText = '-') {
    if (!value) return emptyText;
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return emptyText;
    return parsed.toLocaleString('vi-VN');
}

function toDateInputValue(value) {
    if (!value) return '';
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return '';
    return parsed.toISOString().slice(0, 10);
}

function toDate(dateValue) {
    if (!dateValue) return null;
    var d = new Date(dateValue);
    return isNaN(d.getTime()) ? null : d;
};


function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function getPetEmoji(type) {
    return {
        Dog: '🐶',
        Cat: '😼',
        Bird: '🐦',
        Rabbit: '🐇'
    }[type] || '🦦';
}

function getTypeLabel(type) {
    return type || 'Other';
}

function getStatusMeta(status) {
    return {
        BOARDING: {label: 'Đang gửi', className: 'tag tag--coral'},
        RETURNED: {label: 'Đã trả', className: 'tag tag--sage'},
        AT_HOME: {label: 'Ở nhà', className: 'tag tag--neutral'}
    }[status] || {label: 'Ở nhà', className: 'tag tag--neutral'};
}

function getAccountMeta(hasAccount) {
    return hasAccount
        ? {label: 'Có tài khoản', className: 'tag tag--sage'}
        : {label: 'Chưa có', className: 'tag tag--neutral'};
}

function normalizeBoardingFilter(filterValue) {
    return {
        active: 'BOARDING',
        returned: 'RETURNED'
    }[filterValue] || '';
}

function getVisiblePages(currentPage, totalPages, maxVisible = 5) {
    const pages = [];
    const limit = Math.max(1, maxVisible);
    let start = Math.max(1, currentPage - Math.floor(limit / 2));
    const end = Math.min(totalPages, start + limit - 1);

    start = Math.max(1, end - limit + 1);

    for (let page = start; page <= end; page += 1) {
        pages.push(page);
    }

    return pages;
}

function asNumber(value, fallback = 0) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
}


function daysBetween(startDate, endDate) {
    const start = toDate(startDate);
    const end = toDate(endDate) || new Date();
    if (!start) return null;
    const msPerDay = 24 * 60 * 60 * 1000;
    return Math.max(1, Math.round((end - start) / msPerDay));
}

function detectCareActivity(text) {
    const lowerText = (text || '').toLowerCase();

    if (lowerText.indexOf('ăn') !== -1 || lowerText.indexOf('uống') !== -1 || lowerText.indexOf('no') !== -1 || lowerText.indexOf('bữa') !== -1 || lowerText.indexOf('sữa') !== -1 || lowerText.indexOf('khẩu phần') !== -1 || lowerText.indexOf('thức ăn') !== -1) {
        return {emoji: '🥣', label: 'Dinh dưỡng'};
    }
    if (lowerText.indexOf('tắm') !== -1 || lowerText.indexOf('sấy') !== -1 || lowerText.indexOf('vệ sinh') !== -1 || lowerText.indexOf('chải lông') !== -1 || lowerText.indexOf('cắt móng') !== -1 || lowerText.indexOf('thơm') !== -1 || lowerText.indexOf('tè') !== -1 || lowerText.indexOf('ị') !== -1 || lowerText.indexOf('bỉm') !== -1) {
        return {emoji: '🛁', label: 'Vệ sinh'};
    }
    if (lowerText.indexOf('mệt') !== -1 || lowerText.indexOf('sốt') !== -1 || lowerText.indexOf('thuốc') !== -1 || lowerText.indexOf('khám') !== -1 || lowerText.indexOf('bác sĩ') !== -1 || lowerText.indexOf('nhiệt độ') !== -1 || lowerText.indexOf('ho') !== -1 || lowerText.indexOf('đau') !== -1 || lowerText.indexOf('y tế') !== -1 || lowerText.indexOf('ốm') !== -1 || lowerText.indexOf('truyền') !== -1) {
        return {emoji: '🩺', label: 'Sức khỏe'};
    }
    if (lowerText.indexOf('chơi') !== -1 || lowerText.indexOf('đùa') !== -1 || lowerText.indexOf('chạy') !== -1 || lowerText.indexOf('nhảy') !== -1 || lowerText.indexOf('vui') !== -1 || lowerText.indexOf('dạo') !== -1 || lowerText.indexOf('đi bộ') !== -1 || lowerText.indexOf('ngoan') !== -1 || lowerText.indexOf('nghịch') !== -1 || lowerText.indexOf('quậy') !== -1 || lowerText.indexOf('cắn') !== -1) {
        return {emoji: '🧸', label: 'Vận động'};
    }
    if (lowerText.indexOf('ngủ') !== -1 || lowerText.indexOf('nghỉ') !== -1 || lowerText.indexOf('nằm') !== -1 || lowerText.indexOf('chuồng') !== -1 || lowerText.indexOf('tối') !== -1 || lowerText.indexOf('đêm') !== -1) {
        return {emoji: '😴', label: 'Nghỉ ngơi'};
    }

    return {emoji: '📌', label: 'Hoạt động'};
}

window.AdminUtils = {
    qs,
    qsAll,
    show,
    hide,
    debounce,
    formatCurrency,
    formatNumber,
    formatDate,
    formatDateTime,
    toDateInputValue,
    toDate,
    escapeHtml,
    getPetEmoji,
    getTypeLabel,
    getStatusMeta,
    getAccountMeta,
    normalizeBoardingFilter,
    getVisiblePages,
    asNumber,
    daysBetween,
    detectCareActivity
};
