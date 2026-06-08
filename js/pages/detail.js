/* ==========================================================
   detail.js — Property Detail + Investment Calculator
   ========================================================== */

window.RWA = window.RWA || {};
var RWA = window.RWA;

// ---------- Open Property Detail ----------
RWA.openDetail = function (id, options = {}) {
  const p = RWA.properties[id];
  if (!p) return;

  RWA.state.selectedProperty = p;
  RWA.state.investAmount = 500;

  const div = document.getElementById('detailContent');
  if (!div) return;

  const netRent = RWA.utils.calcNetRent(p);
  const ptype = RWA.utils.getLocalType(p);
  const phl = RWA.utils.getLocalHighlight(p);
  const sqftLabel = RWA.utils.getSqftLabel();
  const builtLabel = RWA.utils.getBuiltLabel();

  div.innerHTML = `
    <!-- Property Hero Image -->
    <div class="detail-hero" style="height:160px;border-radius:var(--radius-lg);background:linear-gradient(135deg,${p.color}44,${p.color}11);display:flex;align-items:center;justify-content:center;font-size:48px;margin-bottom:16px;border:1px solid rgba(255,255,255,0.06);">
      🏠
    </div>

    <!-- Title & Meta -->
    <h2 style="font-size:18px;font-weight:700;">${p.addr}</h2>
    <div style="font-size:12px;color:var(--text-tertiary);margin-bottom:12px;">
      ${ptype} · ${p.sqft} ${sqftLabel} · ${builtLabel} ${p.year}
    </div>

    <!-- Key Metrics -->
    <div class="stat-row">
      <div class="stat-card">
        <div class="stat-label">${RWA.t('totalVal')}</div>
        <div class="stat-value small">$${(p.val/1000).toFixed(0)}K</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">${RWA.t('tokenPrice')}</div>
        <div class="stat-value small green">$${RWA.utils.calcTokenPrice(p).toFixed(2)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">${RWA.t('labelYield')}</div>
        <div class="stat-value small gold">${p.yield}%</div>
      </div>
    </div>

    <!-- Tags -->
    <div class="detail-tags">
      <span class="detail-tag">📍 ${RWA.lang.current === 'zh' ? (p.cityZh || p.city) : p.city}</span>
      <span class="detail-tag">👥 ${RWA.t('tenantTag')}</span>
    </div>

    <!-- Financial Breakdown -->
    <div class="card" style="padding:12px 14px;margin-bottom:12px;">
      <div class="info-row">
        <span class="label">${RWA.t('monthlyRent')}</span>
        <span class="value">$${p.rent.toLocaleString()}</span>
      </div>
      <div class="info-row">
        <span class="label">${RWA.t('mgmtFee')}</span>
        <span class="value" style="color:var(--red);">-$${Math.round(p.rent*(p.mgmtRate||0.2)).toLocaleString()}</span>
      </div>
      <div class="info-row">
        <span class="label" style="font-weight:600;color:var(--text-primary);">${RWA.t('netIncome')}</span>
        <span class="value" style="color:var(--accent);font-weight:700;">$${netRent.toLocaleString()}</span>
      </div>
    </div>

    <!-- 3-Tier Yield Analysis -->
    <div class="card" style="padding:12px 14px;margin-bottom:12px;">
      <div style="font-size:13px;font-weight:600;margin-bottom:8px;">${RWA.t('yieldAnalysis')}</div>
      <div class="info-row">
        <span class="label">${RWA.t('grossYield')}</span>
        <span class="value" style="color:var(--accent);font-weight:600;">${RWA.utils.calcGrossYield(p).toFixed(2)}%</span>
      </div>
      <div class="info-row">
        <span class="label">${RWA.t('netYield')}</span>
        <span class="value" style="color:var(--gold);font-weight:600;">${RWA.utils.calcNetYield(p).toFixed(2)}%</span>
      </div>
      <div class="info-row">
        <span class="label">${RWA.t('stressYield')}</span>
        <span class="value" style="color:var(--red);font-weight:600;">${RWA.utils.calcStressYield(p).toFixed(2)}%</span>
      </div>
      <div style="font-size:10px;color:var(--text-muted);margin-top:6px;">${RWA.t('yieldFormula')}</div>
    </div>

    <!-- Disclaimer Banner -->
    <div class="disclaimer-banner">
      ${RWA.t('disclaimer')}
    </div>

    <!-- Funding Progress -->
    <div style="margin:12px 0;">
      <div class="flex-between">
        <span style="font-size:13px;color:var(--text-secondary);">${RWA.t('fundingProgress')}</span>
        <span style="font-size:13px;font-weight:600;">${p.fundedPct}%</span>
      </div>
      <div class="funding-bar" style="margin-top:4px;">
        <div class="funding-fill" style="width:${p.fundedPct}%"></div>
      </div>
      <div style="font-size:11px;color:var(--text-muted);margin-top:4px;">
        $${(p.val * p.fundedPct/100).toLocaleString()} ${RWA.t('raised')} ${RWA.t('of')} $${p.val.toLocaleString()}
      </div>
    </div>

    <!-- Highlight -->
    <div class="detail-highlight">
      ✨ ${phl}
    </div>

    <!-- Asset Due Diligence -->
    <div class="card" style="padding:12px 14px;margin-bottom:12px;">
      <div style="font-size:13px;font-weight:600;margin-bottom:8px;">${RWA.t('assetDiligence')}</div>
      <div class="info-row">
        <span class="label">${RWA.t('valuationSource')}</span>
        <span class="value small-text">${p.valuationSource}</span>
      </div>
      <div class="info-row">
        <span class="label">${RWA.t('leaseExpiry')}</span>
        <span class="value">${p.leaseExpiry}</span>
      </div>
      <div class="info-row">
        <span class="label">${RWA.t('vacancyRate')}</span>
        <span class="value">${p.vacancyRate}</span>
      </div>
      <div style="font-size:11px;font-weight:600;color:var(--text-secondary);margin:10px 0 6px;">${RWA.t('costBreakdown')}</div>
      <div class="info-row">
        <span class="label">${RWA.t('insuranceLabel')}</span>
        <span class="value">$${p.insurance.toLocaleString()}/yr</span>
      </div>
      <div class="info-row">
        <span class="label">${RWA.t('propertyTaxLabel')}</span>
        <span class="value">$${p.propertyTax.toLocaleString()}/yr</span>
      </div>
      <div class="info-row">
        <span class="label">${RWA.t('maintenanceLabel')}</span>
        <span class="value">$${p.maintenanceReserve.toLocaleString()}/yr</span>
      </div>
      <div class="info-row">
        <span class="label">${RWA.t('platformFeeLabel')}</span>
        <span class="value">${(p.platformFee * 100).toFixed(1)}%/yr</span>
      </div>
      <div style="font-size:11px;font-weight:600;color:var(--text-secondary);margin:10px 0 6px;">${RWA.t('documents')}</div>
      ${p.documents.map(d => `
        <div class="info-row" style="cursor:pointer;" onclick="alert('${RWA.tr('Document reference:','文件參考：')} ${d.name}')">
          <span class="label">📄 ${d.name}</span>
          <span class="value" style="color:var(--accent);">→</span>
        </div>
      `).join('')}
      <div style="font-size:10px;color:var(--text-muted);margin-top:8px;">${RWA.t('diliDisclaimer')}</div>
    </div>

    <!-- Investment Section -->
    <div class="section-title">${RWA.t('yourInvest')}</div>

    <div class="input-group">
      <label>${RWA.t('investAmt')}</label>
      <input class="amount-input" type="number" id="investInput" value="500" min="50" oninput="RWA.calcInvestment()">
    </div>

    <div class="quick-amounts">
      <span class="quick-amount" onclick="RWA.setAmount(100,this)">$100</span>
      <span class="quick-amount active" onclick="RWA.setAmount(500,this)">$500</span>
      <span class="quick-amount" onclick="RWA.setAmount(1000,this)">$1,000</span>
      <span class="quick-amount" onclick="RWA.setAmount(5000,this)">$5,000</span>
    </div>

    <!-- Live Calculation Summary -->
    <div class="summary-card" id="investCalc">
      <div class="line">
        <span class="label">${RWA.t('tokensRecv')}</span>
        <span class="value" id="calcTokens">${RWA.utils.formatTokens(500 / RWA.utils.calcTokenPrice(p))}</span>
      </div>
      <div class="line">
        <span class="label">${RWA.t('estMonthly')}</span>
        <span class="value" style="color:var(--accent);" id="calcIncome">$${RWA.utils.calcMonthlyIncome(500 / RWA.utils.calcTokenPrice(p), p).toFixed(2)}</span>
      </div>
      <div class="line">
        <span class="label">${RWA.t('estAnnual')}</span>
        <span class="value" style="color:var(--gold);">${p.yield}%</span>
      </div>
    </div>

    <button class="btn-primary mt-8" onclick="RWA.goToConfirm()">${RWA.t('investNow')}</button>
  `;

  if (!options.skipPush) {
    RWA.pushPage('detail');
  }
};

// ---------- Investment Calculator ----------
RWA.calcInvestment = function () {
  const input = document.getElementById('investInput');
  if (!input) return;

  let amt = parseFloat(input.value) || 0;
  if (amt < 50) amt = 50;

  RWA.state.investAmount = amt;
  const p = RWA.state.selectedProperty;
  if (!p) return;

  const tokens = RWA.utils.calcTokensForAmount(amt, p);
  const monthlyIncome = RWA.utils.calcMonthlyIncome(tokens, p);

  const calcTokens = document.getElementById('calcTokens');
  const calcIncome = document.getElementById('calcIncome');

  if (calcTokens) calcTokens.textContent = tokens.toFixed(1);
  if (calcIncome) calcIncome.textContent = '$' + monthlyIncome.toFixed(2);

  // Update quick amount highlight
  document.querySelectorAll('.quick-amount').forEach(q => q.classList.remove('active'));
};

// ---------- Quick Amount Selector ----------
RWA.setAmount = function (amt, el) {
  const input = document.getElementById('investInput');
  if (input) input.value = amt;

  document.querySelectorAll('.quick-amount').forEach(q => q.classList.remove('active'));
  if (el) el.classList.add('active');

  RWA.calcInvestment();
};
