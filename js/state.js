/* ==========================================================
   state.js — Application State Management
   ========================================================== */

window.RWA = window.RWA || {};
var RWA = window.RWA;

// ---------- Application State ----------
RWA.state = {
  currentPage: 'explore',
  pageStack: ['explore'],
  selectedProperty: null,
  investAmount: 500,
  selectedPay: 'USDC',
};

// ---------- State Helpers ----------
RWA.getState = function (key) {
  return RWA.state[key];
};

RWA.setState = function (key, value) {
  RWA.state[key] = value;
};

RWA.clearStack = function (pageId) {
  RWA.state.pageStack = [pageId];
  RWA.state.currentPage = pageId;
};

// Export
window.RWA = RWA;
