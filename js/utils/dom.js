/* ==========================================================
   dom.js — DOM Helper Utilities
   ========================================================== */

window.RWA = window.RWA || {};
var RWA = window.RWA;

RWA.$ = function (selector, context) {
  return (context || document).querySelector(selector);
};

RWA.$$ = function (selector, context) {
  return Array.from((context || document).querySelectorAll(selector));
};

RWA.createEl = function (tag, attrs = {}, children = '') {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([key, val]) => {
    if (key.startsWith('on') && typeof val === 'function') {
      el.addEventListener(key.slice(2).toLowerCase(), val);
    } else if (key === 'className') {
      el.className = val;
    } else if (key === 'style' && typeof val === 'object') {
      Object.assign(el.style, val);
    } else {
      el.setAttribute(key, val);
    }
  });
  if (typeof children === 'string') {
    el.innerHTML = children;
  } else if (children instanceof HTMLElement) {
    el.appendChild(children);
  }
  return el;
};

RWA.html = function (el, content) {
  if (el) el.innerHTML = content;
};

RWA.text = function (el, content) {
  if (el) el.textContent = content;
};

RWA.show = function (el) {
  if (el) el.classList.add('show');
};

RWA.hide = function (el) {
  if (el) el.classList.remove('show');
};

RWA.toggleActive = function (el) {
  if (el) el.classList.toggle('active');
};

// Safe number formatting with locale
RWA.formatUSD = function (amount) {
  return '$' + Number(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

RWA.formatUSDCompact = function (amount) {
  if (amount >= 1000000) return '$' + (amount / 1000000).toFixed(1) + 'M';
  if (amount >= 1000) return '$' + (amount / 1000).toFixed(0) + 'K';
  return '$' + amount.toFixed(0);
};

window.RWA = RWA;
