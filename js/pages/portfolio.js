/* ==========================================================
   portfolio.js — Portfolio Overview Page
   ========================================================== */

window.RWA = window.RWA || {};
var RWA = window.RWA;

// ---------- Render Portfolio ----------
RWA.renderPortfolio = function () {
  let totalInvested = 0, totalValue = 0, totalReturns = 0;

  const list = document.getElementById('holdingsList');
  if (!list) return;

  RWA.applyLang();

  list.innerHTML = RWA.userHoldings.map(h => {
    const p = RWA.properties[h.pid];
    if (!p) return '';

    const curVal = (p.val / p.tokens) * h.tokens;
    const returns = curVal - h.invested;
    totalInvested += h.invested;
    totalValue += curVal;
    totalReturns += returns;

    const monthlyIncome = RWA.utils.calcMonthlyIncome(h.tokens, p);

    return `
      <div class="holding-item">
        <div class="holding-icon" style="background:${p.color}22;">🏠</div>
        <div class="holding-info">
          <h4>${RWA.lang.current === 'zh' ? (p.cityZh || p.city) : p.city}</h4>
          <div class="sub">${h.tokens} ${RWA.t('tokensUnit')} · ${p.addr.split(',')[0]}</div>
        </div>
        <div class="holding-right">
          <div class="val">$${curVal.toFixed(0)}</div>
          <div class="chg">+$${monthlyIncome.toFixed(2)}${RWA.t('perMonth')}</div>
        </div>
      </div>
    `;
  }).join('');

  // Update summary stats
  const elInvested = document.getElementById('portInvested');
  const elValue = document.getElementById('portValue');
  const elReturns = document.getElementById('portReturns');
  const elReturnPct = document.getElementById('portReturnPct');

  if (elInvested) elInvested.textContent = '$' + totalInvested.toLocaleString();
  if (elValue) elValue.textContent = '$' + totalValue.toFixed(0);
  if (elReturns) elReturns.textContent = '$' + totalReturns.toFixed(2);

  if (elReturnPct && totalInvested > 0) {
    elReturnPct.textContent = '+' + ((totalReturns / totalInvested) * 100).toFixed(2) + '%';
  }

  RWA.renderChart();
};

// ---------- Render Portfolio Chart ----------
RWA.renderChart = function () {
  const bars = document.getElementById('chartBars');
  if (!bars) return;

  const vals = RWA.chartData || [970, 985, 1002, 1015, 1028, 1037];
  const max = Math.max(...vals);

  bars.innerHTML = vals.map(v =>
    `<div class="chart-bar" style="height:${(v / max) * 100}%;"></div>`
  ).join('');
};
