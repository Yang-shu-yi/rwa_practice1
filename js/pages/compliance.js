/* ==========================================================
   compliance.js — Compliance & Risk Dashboard Page
   ========================================================== */

window.RWA = window.RWA || {};
var RWA = window.RWA;

// ---------- Compliance Data ----------
RWA.complianceData = {
  kyc: { status: 'verified', labelEn: '✅ Verified', labelZh: '✅ 已驗證' },
  investorType: { en: 'Non-Accredited (Retail)', zh: '非合格投資人 (零售)' },
  jurisdiction: { en: 'Taiwan (🇹🇼)', zh: '台灣 (🇹🇼)' },
  transferRestriction: { en: 'Whitelist Only', zh: '僅白名單' },
  riskScores: {
    liquidity: { score: 'B', level: 'medium' },
    tenant: { score: 'A', level: 'low' },
    valuation: { score: 'B', level: 'medium' },
    legal: { score: 'C', level: 'high' },
    concentration: { score: 'A', level: 'low' }
  },
  regulations: [
    { nameEn: 'MiCA (EU) — Security Token', nameZh: 'MiCA (歐盟) — 證券型代幣' },
    { nameEn: 'SFC (HK) — Tokenized Securities', nameZh: 'SFC (香港) — 代幣化證券指南' },
    { nameEn: 'FSC (TW) — Securities-based', nameZh: 'FSC (台灣) — 證券型' }
  ],
  learnLinks: [
    { key: 'learnKyc' },
    { key: 'learnTransfer' },
    { key: 'learnSpv' }
  ]
};

// ---------- Risk Level Helpers ----------
RWA.riskLevelClass = function (level) {
  if (level === 'low') return 'risk-low';
  if (level === 'medium') return 'risk-medium';
  return 'risk-high';
};

RWA.riskLevelBg = function (level) {
  if (level === 'low') return 'rgba(94,234,212,0.15)';
  if (level === 'medium') return 'rgba(251,191,36,0.15)';
  return 'rgba(248,113,113,0.15)';
};

RWA.riskLevelColor = function (level) {
  if (level === 'low') return 'var(--accent)';
  if (level === 'medium') return 'var(--gold)';
  return 'var(--red)';
};

// ---------- Render Compliance ----------
RWA.renderCompliance = function () {
  const div = document.getElementById('complianceContent');
  if (!div) return;

  const c = RWA.complianceData;
  const isZh = RWA.lang.current === 'zh';

  div.innerHTML = `
    <!-- KYC / Investor Info -->
    <div class="card" style="padding:14px;margin-bottom:12px;">
      <div class="compliance-row">
        <span class="compliance-label">${RWA.t('kycStatus')}</span>
        <span class="compliance-value">${c.kyc.status === 'verified' ? (isZh ? c.kyc.labelZh : c.kyc.labelEn) : '—'}</span>
      </div>
      <div class="compliance-row">
        <span class="compliance-label">${RWA.t('investorType')}</span>
        <span class="compliance-value">${isZh ? c.investorType.zh : c.investorType.en}</span>
      </div>
      <div class="compliance-row">
        <span class="compliance-label">${RWA.t('jurisdiction')}</span>
        <span class="compliance-value">${isZh ? c.jurisdiction.zh : c.jurisdiction.en}</span>
      </div>
      <div class="compliance-row">
        <span class="compliance-label">${RWA.t('transferRestriction')}</span>
        <span class="compliance-value">${isZh ? c.transferRestriction.zh : c.transferRestriction.en}</span>
      </div>
    </div>

    <!-- Disclaimer Banner -->
    <div class="disclaimer-banner" style="margin-bottom:12px;">
      ${RWA.t('disclaimer')}
    </div>

    <!-- Risk Score Summary -->
    <div class="card" style="padding:14px;margin-bottom:12px;">
      <div style="font-size:13px;font-weight:600;margin-bottom:10px;">${RWA.t('riskScoreTitle')}</div>
      <div class="risk-grid">
        ${Object.entries(c.riskScores).map(([key, rs]) => `
          <div class="risk-chip" style="background:${RWA.riskLevelBg(rs.level)};border-color:${RWA.riskLevelColor(rs.level)};">
            <div class="risk-chip-label">${RWA.t('risk' + key.charAt(0).toUpperCase() + key.slice(1))}</div>
            <div class="risk-chip-score" style="color:${RWA.riskLevelColor(rs.level)};">${rs.score}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Regulatory Framework -->
    <div class="card" style="padding:14px;margin-bottom:12px;">
      <div style="font-size:13px;font-weight:600;margin-bottom:8px;">${RWA.t('regulatoryFramework')}</div>
      ${c.regulations.map(r => `
        <div class="compliance-row" style="border-color:transparent;">
          <span class="compliance-value">• ${isZh ? r.nameZh : r.nameEn}</span>
        </div>
      `).join('')}
    </div>

    <!-- Learn More -->
    <div class="card" style="padding:14px;margin-bottom:12px;">
      <div style="font-size:13px;font-weight:600;margin-bottom:8px;">${RWA.t('learnMore')}</div>
      ${c.learnLinks.map(l => `
        <div class="compliance-row" style="cursor:pointer;border-color:transparent;" onclick="RWA.complianceLearn('${l.key}')">
          <span class="compliance-value" style="color:var(--accent);">📖 ${RWA.t(l.key)} →</span>
        </div>
      `).join('')}
    </div>
  `;
};

// ---------- Learn More Click ----------
RWA.complianceLearn = function (key) {
  const msgs = {
    learnKyc: { en: 'KYC (Know Your Customer) and AML (Anti-Money Laundering) are regulatory requirements that verify investor identity and prevent illegal financial activities. In tokenized real estate, KYC/AML checks are performed before allowing investments.', zh: 'KYC（認識你的客戶）和 AML（反洗錢）是驗證投資人身分和防止非法金融活動的法規要求。在代幣化房地產中，投資前需要完成 KYC/AML 檢查。' },
    learnTransfer: { en: 'Transfer restrictions ensure compliance with securities laws. Tokens can only be transferred to whitelisted addresses that have passed KYC. This prevents unregistered securities trading and protects investors.', zh: '轉讓限制確保符合證券法規。代幣只能轉讓給已通過 KYC 的白名單地址。這可防止未註冊的證券交易並保護投資者。' },
    learnSpv: { en: 'An SPV (Special Purpose Vehicle) is a legal entity created specifically to hold the real estate asset. Investors buy tokens representing SPV shares, not direct property ownership. This structure provides legal clarity and investor protection.', zh: 'SPV（特殊目的公司）是為持有房產而專門設立的法律實體。投資者購買的是代表 SPV 股份的代幣，而非直接擁有產權。這種結構提供了法律清晰度和投資者保護。' }
  };
  const isZh = RWA.lang.current === 'zh';
  const msg = msgs[key];
  if (msg) alert(isZh ? msg.zh : msg.en);
};

window.RWA = RWA;
