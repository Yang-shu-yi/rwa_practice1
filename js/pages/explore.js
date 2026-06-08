/* ==========================================================
   explore.js — Property Listing (Explore Page)
   ========================================================== */

window.RWA = window.RWA || {};
var RWA = window.RWA;

RWA.renderProperties = function (filter) {
  const grid = document.getElementById('propertyGrid');
  if (!grid) return;

  let list = RWA.properties;
  if (filter && filter !== 'all') {
    if (filter === 'high-yield') {
      list = RWA.properties.filter(p => p.yield >= 8);
    } else {
      list = RWA.properties.filter(p => p.loc === filter);
    }
  }

  const count = document.getElementById('propCount');
  if (count) count.textContent = list.length;

  RWA.applyLang();

  grid.innerHTML = list.map(p => `
    <div class="property-card" onclick="RWA.openDetail(${p.id})" data-city="${p.loc}">
      <div class="property-thumb" style="background:${p.color}22;">
        <div class="city-bg" style="background:linear-gradient(135deg,${p.color},${p.color}88);"></div>
        🏠
      </div>
      <div class="property-info">
        <h3>${RWA.lang.current === 'zh' ? (p.cityZh || p.city) : p.city}</h3>
        <div class="address">${p.addr}</div>
        <div class="property-meta">
          <span><span class="label">${RWA.t('labelToken')} </span><span class="value">$${(p.val/1000).toFixed(0)}K</span></span>
          <span><span class="label">${RWA.t('labelYield')} </span><span class="yield">${p.yield}%</span></span>
          ${p.riskScore ? `<span class="badge badge-${p.riskScore.valuation === 'A' ? 'green' : p.riskScore.valuation === 'B' ? 'yellow' : 'red'}">${RWA.t('riskValuation')}: ${p.riskScore.valuation}</span>` : ''}
          <span><span class="label">${RWA.t('labelFunded')} </span><span class="value">${p.fundedPct}%</span></span>
        </div>
        <div class="funding-bar">
          <div class="funding-fill" style="width:${p.fundedPct}%"></div>
        </div>
      </div>
    </div>
  `).join('');
};
