/* ==========================================================
   income.js — Income Timeline Page
   ========================================================== */

window.RWA = window.RWA || {};
var RWA = window.RWA;

// ---------- Render Income Timeline ----------
RWA.renderIncome = function (filter) {
  const container = document.getElementById('incomeTimeline');
  if (!container) return;

  let data = RWA.incomeData;

  if (filter && filter !== 'all') {
    const idx = ['Main', 'Oak', 'Pine'].indexOf(filter);
    if (idx >= 0) {
      data = RWA.incomeData.map(m => ({
        month: m.month,
        items: m.items.filter(i => i.pid === idx)
      }));
    }
  }

  RWA.applyLang();

  const statusPaid = RWA.lang.current === 'zh' ? '✅ 已發放' : '✅';

  container.innerHTML = data.slice().reverse().map(m => `
    <div class="income-month">
      <div class="month-header">${RWA.utils.translateMonth(m.month)}</div>
      ${m.items.map(i => `
        <div class="income-item">
          <span class="prop">${RWA.propertyNames[i.pid]}</span>
          <span>
            <span class="amt">$${i.amt.toFixed(2)}</span>
            <span class="status">${statusPaid}</span>
          </span>
        </div>
      `).join('')}
    </div>
  `).join('');
};
