/* ==========================================================
   confirm.js — Investment Confirmation Page
   ========================================================== */

window.RWA = window.RWA || {};
var RWA = window.RWA;

// ---------- Render Confirmation Summary ----------
RWA.renderConfirmSummary = function () {
  const p = RWA.state.selectedProperty;
  if (!p) return;

  const tokenPrice = RWA.utils.calcTokenPrice(p);
  const tokens = (RWA.state.investAmount || 500) / tokenPrice;
  const monthlyIncome = RWA.utils.calcMonthlyIncome(tokens, p);

  const summary = document.getElementById('confirmSummary');
  if (!summary) return;

  summary.innerHTML = `
    <div class="line">
      <span class="label">${RWA.t('lblProperty')}</span>
      <span class="value">${p.addr}</span>
    </div>
    <div class="line">
      <span class="label">${RWA.t('lblInvestment')}</span>
      <span class="value">$${(RWA.state.investAmount || 500).toLocaleString()}</span>
    </div>
    <div class="line">
      <span class="label">${RWA.t('lblTokensRecv')}</span>
      <span class="value total">${tokens.toFixed(1)} ${RWA.t('tokensUnit')}</span>
    </div>
    <div class="line">
      <span class="label">${RWA.t('lblEstMonthly')}</span>
      <span class="value" style="color:var(--accent);">$${monthlyIncome.toFixed(2)}</span>
    </div>
    <div class="line">
      <span class="label">${RWA.t('lblAnnualYield')}</span>
      <span class="value" style="color:var(--gold);">${p.yield}%</span>
    </div>
  `;

  RWA.applyLang();
};

// ---------- Navigate to Confirm Page ----------
RWA.goToConfirm = function () {
  RWA.renderConfirmSummary();
  RWA.pushPage('confirm');
};

// ---------- Payment Selection ----------
RWA.selectPay = function (el) {
  document.querySelectorAll('.payment-option').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  RWA.state.selectedPay = el.querySelector('.pay-label').textContent;
};

// ---------- Confirm Investment ----------
RWA.confirmInvestment = function () {
  const p = RWA.state.selectedProperty;
  if (!p) return;

  const tok = RWA.utils.calcTokensForAmount(RWA.state.investAmount, p).toFixed(1);
  const modalTokens = document.getElementById('modalTokens');
  const modalProperty = document.getElementById('modalProperty');
  const modalSub = document.getElementById('modalSub');

  if (modalTokens) modalTokens.textContent = tok;
  if (modalProperty) modalProperty.textContent = p.city;

  // Update modal text with i18n, preserving highlight spans
  if (modalSub) {
    modalSub.innerHTML = RWA.t('modalSub')
      .replace('{tokens}', `<span class="modal-highlight">${tok}</span>`)
      .replace('{prop}', `<span class="modal-highlight">${p.city}</span>`);
  }

  RWA.applyLang();
  const modal = document.getElementById('successModal');
  if (modal) modal.classList.add('show');
};

// ---------- Close Modal ----------
RWA.closeModal = function (goTo) {
  const modal = document.getElementById('successModal');
  if (modal) modal.classList.remove('show');

  if (goTo === 'portfolio') {
    RWA.clearStack('portfolio');
    RWA.switchPage('portfolio');
    RWA.renderPortfolio();
  } else {
    RWA.clearStack('explore');
    RWA.switchPage('explore');
  }
};
