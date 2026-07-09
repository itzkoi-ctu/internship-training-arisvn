'use strict';

/*
   HELPERS & UTILS
   */
function qs(selector, ctx = document) { return ctx.querySelector(selector); }
function qsAll(selector, ctx = document) { return ctx.querySelectorAll(selector); }
function show(selector) { const el = qs(selector); if (el) el.style.display = ''; }
function hide(selector) { const el = qs(selector); if (el) el.style.display = 'none'; }

function debounce(fn, delay = 300) {
  let timerId = null;
  function debounced(...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(this, args), delay);
  }
  debounced.cancel = () => clearTimeout(timerId);
  return debounced;
}

function findPlant(id) {
  let plant = state.filtered.find(p => p.id === id);
  if (!plant) {
    plant = state.plants.find(p => p.id === id)
  }

  return plant || null;
}

function categoryLabel(cat) {
  return { indoor: 'Cây trong nhà', outdoor: 'Cây ngoài trời', fruit: 'Cây ăn quả' }[cat] || cat;
}

function badgeHtml(cat) {
  const labels = { indoor: '🏡Cây trong nhà', outdoor: '🌲Cây ngoài trời', fruit: '🍒Cây ăn quả' };
  const cls = { indoor: 'badge-indoor', outdoor: 'badge-outdoor', fruit: 'badge-fruit' };
  return `<span class="badge ${cls[cat] || ''}">${labels[cat] || cat}</span>`;
}

function formatPrice(n) {
  return (+n).toLocaleString('vi-VN');
}

function parseCurrencyInput(value) {
  const digits = String(value || '').replace(/\D/g, '');
  return digits ? Number(digits) : 0;
}

function formatCurrencyInput(value) {
  const rawValue = String(value || '');
  const digits = rawValue.replace(/\D/g, '');
  return digits ? Number(digits).toLocaleString('vi-VN') : '';
}

function formatCurrencyField(input) {
  const oldValue = input.value;
  const cursor = input.selectionStart ?? oldValue.length;
  const digitsBeforeCursor = oldValue.slice(0, cursor).replace(/\D/g, '').length;

  input.value = formatCurrencyInput(oldValue);

  let nextCursor = input.value.length;
  if (digitsBeforeCursor > 0) {
    let seenDigits = 0;
    for (let i = 0; i < input.value.length; i += 1) {
      if (/\d/.test(input.value[i])) seenDigits += 1;
      if (seenDigits >= digitsBeforeCursor) {
        nextCursor = i + 1;
        break;
      }
    }
  }

  input.setSelectionRange(nextCursor, nextCursor);
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
