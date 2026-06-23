'use strict';

/*
   HELPERS & UTILS
   */
function qs(selector, ctx = document) { return ctx.querySelector(selector); }
function qsAll(selector, ctx = document) { return ctx.querySelectorAll(selector); }
function show(selector) { const el = qs(selector); if (el) el.style.display = ''; }
function hide(selector) { const el = qs(selector); if (el) el.style.display = 'none'; }

function findPlant(id) {
  return state.plants.find(p => p.id === id) || null;
}

function categoryLabel(cat) {
  return { indoor: 'Cây trong nhà', outdoor: 'Cây ngoài trời', fruit: 'Cây ăn quả' }[cat] || cat;
}

function badgeHtml(cat) {
  const labels = { indoor: 'Cây trong nhà', outdoor: 'Cây ngoài trời', fruit: 'Cây ăn quả' };
  const cls    = { indoor: 'badge-indoor',  outdoor: 'badge-outdoor',   fruit: 'badge-fruit'   };
  return `<span class="badge ${cls[cat] || ''}">${labels[cat] || cat}</span>`;
}

function formatPrice(n) {
  return (+n).toLocaleString('vi-VN');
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