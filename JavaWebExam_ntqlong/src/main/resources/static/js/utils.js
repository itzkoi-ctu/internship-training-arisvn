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

function calculateBoardingFees(record, actualCheckoutDate) {
    const checkIn = toDate(record && record.checkInDate);
    const expected = toDate(record && record.expectedCheckOutDate);
    const actual = toDate(actualCheckoutDate);
    const pricePerDay = asNumber(record && record.pricePerDay, 0);

    if (!checkIn || !expected || !actual) {
        return {
            baseFee: 0,
            lateFee: 0,
            discountFee: 0,
            totalFee: 0,
            actualDays: 0,
            expectedDays: 0,
            lateDays: 0,
            isLate: false
        };
    }

    const expectedDays = Math.max(1, Math.round((expected - checkIn) / (24 * 60 * 60 * 1000)));
    const actualDays = Math.max(1, Math.round((actual - checkIn) / (24 * 60 * 60 * 1000)));
    const isLate = actual > expected;
    const lateDays = isLate ? Math.max(0, Math.round((actual - expected) / (24 * 60 * 60 * 1000))) : 0;
    const baseFee = (isLate ? actualDays : expectedDays) * pricePerDay;
    const lateFee = lateDays > 0 ? Math.round(lateDays * pricePerDay * 0.2) : 0;
    const subTotal = baseFee + lateFee;
    let discountRate = 0;

    if (actualDays >= 14) {
        discountRate = 0.1;
    } else if (actualDays >= 7) {
        discountRate = 0.05;
    }

    const discountFee = isLate ? 0 : Math.round(subTotal * discountRate);

    return {
        baseFee,
        lateFee,
        discountFee,
        totalFee: Math.max(0, subTotal - discountFee),
        actualDays,
        expectedDays,
        lateDays,
        isLate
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
    daysBetween,
    calculateBoardingFees
};
