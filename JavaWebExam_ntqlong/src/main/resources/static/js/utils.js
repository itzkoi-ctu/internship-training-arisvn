const utils = {
    qs: (selector, parent = document) => parent.querySelector(selector),
    qsAll: (selector, parent = document) => parent.querySelectorAll(selector),

    formatCurrency: (amount) => {
        if (!amount && amount !== 0) return '—';
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    },

    formatDate: (dateString) => {
        if (!dateString) return '—';
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    },

    debounce: (func, delay = 300) => {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                func.apply(this, args);
            }, delay);
        };
    },

    generateId: () => '_' + Math.random().toString(36).substr(2, 9),

    getAvatarEmoji: (type) => {
        const types = { 'Dog': '🐶', 'Cat': '🐱', 'Rabbit': '🐰' };
        return types[type] || '🐾';
    }
};