/* ==========================================================
   format.js — Data Formatting & Calculation Utilities
   ========================================================== */

window.RWA = window.RWA || {};
var RWA = window.RWA;

RWA.utils = RWA.utils || {};

// ---------- Number Formatting ----------
RWA.utils.formatCurrency = function (num) {
  return '$' + Number(num).toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
};

RWA.utils.formatCurrencyPrecise = function (num) {
  return '$' + Number(num).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

RWA.utils.formatPercent = function (num) {
  return (num >= 0 ? '+' : '') + Number(num).toFixed(2) + '%';
};

RWA.utils.formatTokens = function (num) {
  return Number(num).toFixed(1);
};

// ---------- Investment Calculations ----------
RWA.utils.calcTokenPrice = function (property) {
  return property.val / property.tokens;
};

RWA.utils.calcTokensForAmount = function (amount, property) {
  return amount / RWA.utils.calcTokenPrice(property);
};

RWA.utils.calcMonthlyIncome = function (tokens, property) {
  const monthlyPerToken = (property.rent * 0.8) / property.tokens;
  return tokens * monthlyPerToken;
};

RWA.utils.calcNetRent = function (property) {
  return property.rent - Math.round(property.rent * (property.mgmtRate || 0.2));
};

// ---------- 3-Tier Yield Calculations ----------
RWA.utils.calcGrossYield = function (property) {
  return (property.rent * 12) / property.val * 100;
};

RWA.utils.calcNetYield = function (property) {
  const annualRent = property.rent * 12;
  const mgmt = annualRent * (property.mgmtRate || 0.2);
  const tax = property.propertyTax || 0;
  const ins = property.insurance || 0;
  const maint = property.maintenanceReserve || 0;
  const fee = property.val * (property.platformFee || 0.005);
  const netAnnual = annualRent - mgmt - tax - ins - maint - fee;
  return (netAnnual / property.val) * 100;
};

RWA.utils.calcStressYield = function (property, occupancyRate) {
  occupancyRate = occupancyRate || 0.8; // default: 80% occupancy stress
  const annualRent = property.rent * 12 * occupancyRate;
  const mgmt = annualRent * (property.mgmtRate || 0.2);
  const tax = property.propertyTax || 0;
  const ins = property.insurance || 0;
  const maint = property.maintenanceReserve || 0;
  const fee = property.val * (property.platformFee || 0.005);
  const stressAnnual = annualRent - mgmt - tax - ins - maint - fee;
  return Math.max(0, (stressAnnual / property.val) * 100);
};

// ---------- Month Name Translation ----------
const monthNamesZh = {
  'January': '1月', 'February': '2月', 'March': '3月',
  'April': '4月', 'May': '5月', 'June': '6月',
  'July': '7月', 'August': '8月', 'September': '9月',
  'October': '10月', 'November': '11月', 'December': '12月',
  'Jan': '1月', 'Feb': '2月', 'Mar': '3月', 'Apr': '4月',
  'Jun': '6月', 'Jul': '7月', 'Aug': '8月', 'Sep': '9月',
  'Oct': '10月', 'Nov': '11月', 'Dec': '12月'
};

RWA.utils.translateMonth = function (monthStr) {
  if (RWA.lang.current !== 'zh') return monthStr;
  const parts = monthStr.split(' ');
  return (monthNamesZh[parts[0]] || parts[0]) + ' ' + (parts[1] || '');
};

// ---------- Highlight/Type Translation ----------
RWA.utils.getLocalType = function (property) {
  return RWA.lang.current === 'zh' ? property.typeZh : property.type;
};

RWA.utils.getLocalHighlight = function (property) {
  return RWA.lang.current === 'zh' ? property.highlightZh : property.highlight;
};

RWA.utils.getSqftLabel = function () {
  return RWA.lang.current === 'zh' ? '平方英尺' : 'sqft';
};

RWA.utils.getBuiltLabel = function () {
  return RWA.lang.current === 'zh' ? '建於' : 'Built';
};

window.RWA = RWA;
