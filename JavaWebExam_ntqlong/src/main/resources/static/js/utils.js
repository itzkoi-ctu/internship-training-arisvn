'use strict';

/*
   HELPERS & UTILS
   */
function qs(selector, ctx = document) { return ctx.querySelector(selector); }
function qsAll(selector, ctx = document) { return ctx.querySelectorAll(selector); }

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
        BOARDING: { label: 'Đang gửi', className: 'tag tag--coral' },
        RETURNED: { label: 'Đã trả', className: 'tag tag--sage' },
        AT_HOME: { label: 'Ở nhà', className: 'tag tag--neutral' }
    }[status] || { label: 'Ở nhà', className: 'tag tag--neutral' };
}

function getAccountMeta(hasAccount) {
    return hasAccount
        ? { label: 'Có tài khoản', className: 'tag tag--sage' }
        : { label: 'Chưa có', className: 'tag tag--neutral' };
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

function isReturnedLate(record) {
    if (!record || record.status !== 'RETURNED' || !record.actualCheckOut || !record.expectedCheckOutDate) {
        return false;
    }

    return new Date(record.actualCheckOut) > new Date(record.expectedCheckOutDate);
}

function estimateCheckoutFee(record, actualCheckoutDate) {
    console.log("==estimate" , record, actualCheckoutDate)
    if (!record) {
        return { baseFee: 0, lateFee: 0, totalFee: 0 };
    }

    const checkIn = new Date(record.checkInDate);
    const expected = new Date(record.expectedCheckOutDate);
    const actual = new Date(actualCheckoutDate);
    const dailyRate = asNumber(record.pricePerDay, 0);

    if (Number.isNaN(checkIn.getTime()) || Number.isNaN(expected.getTime()) || Number.isNaN(actual.getTime())) {
        return { baseFee: 0, lateFee: 0, totalFee: 0 };
    }

    const msPerDay = 24 * 60 * 60 * 1000;
    let expectedDays = Math.floor((expected - checkIn) / msPerDay);
    let lateDays = Math.floor((actual - expected) / msPerDay);

    if (expectedDays <= 0) expectedDays = 1;
    if (lateDays < 0) lateDays = 0;

    const baseFee = expectedDays * dailyRate;
    const lateFee = Math.floor(lateDays * dailyRate * 0.2);
    console.log(baseFee+lateFee)

    return {
        baseFee,
        lateFee,
        totalFee: baseFee + lateFee
    };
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
    isReturnedLate,
    estimateCheckoutFee
};
