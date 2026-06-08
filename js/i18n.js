/* ==========================================================
   i18n.js — English / Chinese Translation System
   ========================================================== */

window.RWA = window.RWA || {};
var RWA = window.RWA;

RWA.lang = { current: 'en' };

RWA.T = {
  en: {
    // Header
    logoSub: 'TOKENIZED REAL ESTATE',
    // Tab bar
    tabExplore: 'Explore', tabPortfolio: 'Portfolio', tabIncome: 'Income', tabProfile: 'Profile',
    // Explore page
    availProps: 'Available Properties', propsCount: 'properties',
    filterAll: 'All', filterHighYield: 'High Yield',
    labelToken: 'Token', labelYield: 'Yield', labelFunded: 'Funded',
    // Detail page
    totalVal: 'Total Value', tokenPrice: 'Token Price',
    monthlyRent: 'Monthly Rent', mgmtFee: 'Management Fee (20%)', netIncome: 'Net Monthly Income',
    fundingProgress: 'Funding Progress', raised: 'raised', of: 'of',
    yourInvest: 'Your Investment', investAmt: 'Investment Amount (USD)',
    tokensRecv: 'Tokens Received', estMonthly: 'Est. Monthly Income', estAnnual: 'Est. Annual Yield',
    investNow: 'Invest Now',
    tenantTag: 'Tenant: Active (lease thru 2027/03)',
    // Confirm page
    confirmTitle: 'Confirm Investment', paymentMethod: 'Payment Method',
    settlement: 'Settlement: T+1 business day', btnConfirm: 'Confirm Investment',
    lblProperty: 'Property', lblInvestment: 'Investment', lblTokensRecv: 'Tokens Received',
    lblEstMonthly: 'Est. Monthly Income', lblAnnualYield: 'Annual Yield',
    // Modal
    modalTitle: 'Congratulations!',
    modalSub: 'You now own {tokens} tokens in {prop}',
    btnPortfolio: 'View My Portfolio', btnExplore: 'Keep Exploring',
    // Portfolio page
    portTitle: 'Portfolio Overview',
    lblInvested: 'Invested', lblValue: 'Value', lblReturns: 'Returns', lblReturnPct: 'Return %',
    chartLabel: 'Portfolio Value (Last 6M)', yourHoldings: 'Your Holdings',
    // Income page
    totalEarned: 'Total Earned All Time', thisMonth: 'This month:',
    // Profile page
    personalInfo: 'Personal Info', notifications: 'Notifications',
    security: 'Security', documents: 'Documents', settings: 'Settings',
    // Misc
    tokensUnit: 'tokens', perMonth: '/mo',
    tenantGeneric: 'Tenant stable, lease thru 2027/03',
    creditCard: 'Credit Card',
    // Chart months
    chartJan: 'Jan', chartFeb: 'Feb', chartMar: 'Mar', chartApr: 'Apr', chartMay: 'May', chartJun: 'Jun',
    // Yield Analysis (3-tier)
    yieldAnalysis: 'Yield Analysis',
    grossYield: 'Gross Yield',
    netYield: 'Net Yield',
    stressYield: 'Stress Scenario (80% occupancy)',
    yieldFormula: 'Net yield = (Rent − Mgmt − Tax − Insurance − Maint − Fee) ÷ Value',
    disclaimer: '⚠️ All data simulated for educational purposes. Not investment advice.',
    // Due Diligence
    assetDiligence: 'Asset Due Diligence',
    valuationSource: 'Valuation Source',
    leaseExpiry: 'Lease Expiry',
    vacancyRate: 'Vacancy Rate',
    costBreakdown: 'Cost Breakdown',
    insuranceLabel: 'Insurance',
    propertyTaxLabel: 'Property Tax',
    maintenanceLabel: 'Maintenance Reserve',
    platformFeeLabel: 'Platform Fee',
    documents: 'Documents',
    diliDisclaimer: 'All due diligence data is simulated for educational purposes.',
    // Compliance
    tabCompliance: 'Compliance',
    complianceTitle: 'Compliance & Risk',
    kycStatus: 'KYC Status',
    kycVerified: '✅ Verified',
    investorType: 'Investor Type',
    investorRetail: 'Non-Accredited (Retail)',
    jurisdiction: 'Jurisdiction',
    jurisdictionTw: 'Taiwan (🇹🇼)',
    transferRestriction: 'Transfer Restriction',
    transferWhitelist: 'Whitelist Only',
    riskScoreTitle: 'Risk Score Summary',
    riskLiquidity: 'Liquidity',
    riskTenant: 'Tenant',
    riskValuation: 'Valuation',
    riskLegal: 'Legal',
    riskConcentration: 'Concentration',
    regulatoryFramework: 'Regulatory Framework',
    regMiCA: 'MiCA (EU) — Security Token',
    regSFC: 'SFC (HK) — Tokenized Securities',
    regFSC: 'FSC (TW) — Securities-based',
    learnMore: 'Learn More',
    learnKyc: 'What is KYC/AML?',
    learnTransfer: 'Why Transfer Restrictions Matter',
    learnSpv: 'How SPV + Tokenization Works',
    // Tutorial
    tutorialBtn: 'Guide',
    tutorialSelect: 'Select Tutorial Level',
    tutorialBeginner: '🌱 Beginner',
    tutorialAdvanced: '🎓 Advanced',
    tutorialBeginnerDesc: 'RWA basics, tokens, rental income, investing flow',
    tutorialAdvancedDesc: 'SPV, KYC/AML, oracle, liquidity, smart contracts',
    step1Title: 'Welcome to RealRWA! 👋',
    step1Desc: 'This is a Tokenized Real Estate investment demo. You can buy shares of real estate properties — just like buying stocks!',
    step2Title: 'Browse Properties',
    step2Desc: 'Each card shows a property location, token price, yield, and funding progress. Tap any card to see details.',
    step3Title: 'Invest in Real Estate',
    step3Desc: 'Enter an amount and see how many tokens you\'ll get. Your investment earns monthly rental income.',
    step4Title: 'Track Your Portfolio',
    step4Desc: 'The Portfolio page shows your holdings, total value, and a chart of how your investment grows over time.',
    step5Title: 'Collect Monthly Income',
    step5Desc: 'The Income page shows your rental income history — paid automatically every month!',
    step6Title: 'Switch Language',
    step6Desc: 'Tap "中文" to switch to Chinese. All text updates instantly!',
    // Advanced Tutorial
    adv1Title: 'SPV & Legal Structure',
    adv1Desc: 'Tokens represent shares in a Special Purpose Vehicle (SPV) — a legal entity that holds the property. You own equity, not the deed.',
    adv2Title: 'KYC/AML & Compliance',
    adv2Desc: 'Real estate tokenization requires identity verification (KYC) and anti-money laundering (AML) checks to comply with securities laws.',
    adv3Title: 'Oracle & Data Sources',
    adv3Desc: 'Property valuations, rental income, and interest rates come from verified oracles. All data here is simulated for demo purposes.',
    adv4Title: 'Secondary Liquidity',
    adv4Desc: 'Tokens can be traded on a permissioned secondary market. Transfers are restricted to whitelisted addresses only.',
    adv5Title: 'Risk Model',
    adv5Desc: 'Beyond yield: liquidity risk, tenant concentration, valuation accuracy, legal jurisdiction, and portfolio concentration all matter.',
    adv6Title: 'Smart Contract',
    adv6Desc: 'ERC-20 tokens with mint/burn roles, pausable transfers, and whitelist enforcement. The contract is the source of truth.',
    adv7Title: 'Real World vs Demo',
    adv7Desc: 'In production, data comes from verified oracles, legal audits are mandatory, and secondary markets have real liquidity constraints.',
    stepDone: 'Got it! 🎉',
    stepNext: 'Next',
    stepBack: 'Back',
  },

  zh: {
    logoSub: '代幣化房地產',
    tabExplore: '探索', tabPortfolio: '投資組合', tabIncome: '收益', tabProfile: '個人',
    availProps: '可投資房產', propsCount: '間房產',
    filterAll: '全部', filterHighYield: '高報酬',
    labelToken: '代幣', labelYield: '報酬率', labelFunded: '已募資',
    totalVal: '總估值', tokenPrice: '代幣價格',
    monthlyRent: '月租金', mgmtFee: '管理費 (20%)', netIncome: '月淨收益',
    fundingProgress: '募資進度', raised: '已募資', of: '／',
    yourInvest: '你的投資', investAmt: '投資金額 (USD)',
    tokensRecv: '獲得代幣', estMonthly: '預計月收益', estAnnual: '預計年報酬率',
    investNow: '立即投資',
    tenantTag: '租客穩定，租約至 2027/03',
    confirmTitle: '確認投資', paymentMethod: '付款方式',
    settlement: '結算：T+1 工作日', btnConfirm: '確認投資',
    lblProperty: '房產', lblInvestment: '投資金額', lblTokensRecv: '獲得代幣',
    lblEstMonthly: '預計月收益', lblAnnualYield: '年報酬率',
    modalTitle: '恭喜！',
    modalSub: '你已擁有 {prop} 的 {tokens} 個代幣',
    btnPortfolio: '查看投資組合', btnExplore: '繼續探索',
    portTitle: '投資組合總覽',
    lblInvested: '總投入', lblValue: '當前價值', lblReturns: '累積收益', lblReturnPct: '總報酬率',
    chartLabel: '投資組合價值（近6月）', yourHoldings: '你的持倉',
    totalEarned: '累積總收益', thisMonth: '本月：',
    personalInfo: '個人資訊', notifications: '通知設定',
    security: '安全性', documents: '文件', settings: '設定',
    tokensUnit: '個代幣', perMonth: '/月',
    tenantGeneric: '租客穩定，租約至 2027/03',
    creditCard: '信用卡',
    chartJan: '1月', chartFeb: '2月', chartMar: '3月', chartApr: '4月', chartMay: '5月', chartJun: '6月',
    // Yield Analysis (3-tier)
    yieldAnalysis: '收益分析',
    grossYield: '毛報酬率',
    netYield: '淨報酬率',
    stressYield: '壓力情境 (80% 入住率)',
    yieldFormula: '淨報酬率 = (租金 − 管理費 − 稅 − 保險 − 維護 − 平台費) ÷ 估值',
    disclaimer: '⚠️ 所有數據均為教學模擬，不構成投資建議。',
    // Due Diligence
    assetDiligence: '資產盡職調查',
    valuationSource: '估值來源',
    leaseExpiry: '租約到期',
    vacancyRate: '空置率',
    costBreakdown: '成本明細',
    insuranceLabel: '保險',
    propertyTaxLabel: '房產稅',
    maintenanceLabel: '維護準備金',
    platformFeeLabel: '平台費',
    documents: '文件',
    diliDisclaimer: '所有盡職調查數據僅供教學用途模擬。',
    // Compliance
    tabCompliance: '合規',
    complianceTitle: '合規與風險',
    kycStatus: 'KYC 狀態',
    kycVerified: '✅ 已驗證',
    investorType: '投資人類型',
    investorRetail: '非合格投資人 (零售)',
    jurisdiction: '管轄區',
    jurisdictionTw: '台灣 (🇹🇼)',
    transferRestriction: '轉讓限制',
    transferWhitelist: '僅白名單',
    riskScoreTitle: '風險評分摘要',
    riskLiquidity: '流動性',
    riskTenant: '租戶',
    riskValuation: '估值',
    riskLegal: '法律',
    riskConcentration: '集中度',
    regulatoryFramework: '監管框架',
    regMiCA: 'MiCA (歐盟) — 證券型代幣',
    regSFC: 'SFC (香港) — 代幣化證券指南',
    regFSC: 'FSC (台灣) — 證券型',
    learnMore: '了解更多',
    learnKyc: '什麼是 KYC/AML？',
    learnTransfer: '為何轉讓限制重要？',
    learnSpv: 'SPV 與代幣化如何運作？',
    tutorialBtn: '教學',
    tutorialSelect: '選擇教學等級',
    tutorialBeginner: '🌱 初級',
    tutorialAdvanced: '🎓 進階',
    tutorialBeginnerDesc: 'RWA 基礎、代幣、租金收益、投資流程',
    tutorialAdvancedDesc: 'SPV、KYC/AML、預言機、流動性、智能合約',
    step1Title: '歡迎使用 RealRWA！👋',
    step1Desc: '這是一個代幣化房地產投資的示範平台。你可以購買房地產的股份 — 就像買股票一樣！',
    step2Title: '瀏覽物件',
    step2Desc: '每個卡片顯示物件的所在地、代幣價格、報酬率和募資進度。點擊卡片查看詳細資訊。',
    step3Title: '投資房地產',
    step3Desc: '輸入投資金額，查看可獲得的代幣數量。你的投資每個月都會產生租金收益。',
    step4Title: '追蹤投資組合',
    step4Desc: '「投資組合」頁面顯示你的持倉、總價值，以及投資隨著時間增長的圖表。',
    step5Title: '收取月收益',
    step5Desc: '「收益」頁面顯示你的租金收入歷史記錄 — 每月自動發放！',
    step6Title: '切換語言',
    step6Desc: '點擊「中文」切換到中文模式。所有文字會即時更新！',
    // Advanced Tutorial
    adv1Title: 'SPV 與法律結構',
    adv1Desc: '代幣代表特殊目的公司 (SPV) 的股份 — SPV 是持有房產的法律實體。你擁有的是權益，不是產權。',
    adv2Title: 'KYC/AML 與合規',
    adv2Desc: '代幣化房地產需要身份驗證 (KYC) 和反洗錢 (AML) 檢查，以符合證券法規要求。',
    adv3Title: '預言機與資料來源',
    adv3Desc: '房產估值、租金收益和利率來自經過驗證的預言機。此處所有數據均為示範模擬。',
    adv4Title: '二級市場流動性',
    adv4Desc: '代幣可在經過許可的二級市場上交易。轉讓僅限於白名單地址。',
    adv5Title: '風險模型',
    adv5Desc: '除了報酬率之外：流動性風險、租戶集中度、估值準確性、法律管轄區和投資組合集中度都很重要。',
    adv6Title: '智能合約',
    adv6Desc: 'ERC-20 代幣，具有鑄造/銷毀角色、可暫停轉讓和白名單強制執行。合約是唯一真相來源。',
    adv7Title: '真實世界 vs 示範',
    adv7Desc: '在生產環境中，數據來自經過驗證的預言機，法律審計是必要的，二級市場具有真實的流動性限制。',
    stepDone: '明白了！🎉',
    stepNext: '下一步',
    stepBack: '返回',
  }
};

// ---------- Translation Function ----------
RWA.t = function (key, ...args) {
  let val = RWA.T[RWA.lang.current][key];
  if (val === undefined) val = RWA.T['en'][key] || key;
  if (args.length) {
    args.forEach((a, i) => {
      val = val.replace(`{${i}}`, a);
    });
  }
  return val;
};

// ---------- One-off Translation ----------
RWA.tr = function (textEn, textZh) {
  return RWA.lang.current === 'zh' ? textZh : textEn;
};

// ---------- Apply Lang to Static Elements ----------
RWA.applyLang = function () {
  const logoSub = document.getElementById('logoSub');
  if (logoSub) logoSub.textContent = RWA.t('logoSub');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = RWA.t(key);
  });

  // Update tutorial button
  const tutorialBtn = document.getElementById('tutorialBtn');
  if (tutorialBtn) tutorialBtn.textContent = RWA.t('tutorialBtn');
};

// ---------- Toggle Language ----------
RWA.toggleLang = function () {
  RWA.lang.current = RWA.lang.current === 'en' ? 'zh' : 'en';

  // Update button text
  const langBtn = document.getElementById('langBtn');
  langBtn.innerHTML = RWA.lang.current === 'en'
    ? '<span class="active-lang">EN</span> | 中文'
    : 'EN | <span class="active-lang">中文</span>';

  // Update page title
  document.getElementById('pageTitle').textContent = RWA.lang.current === 'en'
    ? 'RealRWA — Tokenized Real Estate'
    : 'RealRWA — 代幣化房地產';

  // Apply to static elements
  RWA.applyLang();

  // Re-render current page
  const page = RWA.state.currentPage;
  if (page === 'explore') {
    const activeFilter = document.querySelector('.filter-chip.active');
    RWA.renderProperties(activeFilter?.dataset?.filter || 'all');
  }
  if (page === 'portfolio') RWA.renderPortfolio();
  if (page === 'income') {
    const activeTab = document.querySelector('.sub-tab.active');
    RWA.renderIncome(activeTab?.dataset?.filter || 'all');
  }
  if (page === 'detail' && RWA.state.selectedProperty) {
    const idx = RWA.properties.findIndex(p => p.id === RWA.state.selectedProperty.id);
    if (idx >= 0) RWA.openDetail(idx, { skipPush: true });
  }
  if (page === 'confirm' && RWA.state.selectedProperty) {
    RWA.renderConfirmSummary();
  }
  if (page === 'compliance' && typeof RWA.renderCompliance === 'function') {
    RWA.renderCompliance();
  }
};

window.RWA = RWA;
