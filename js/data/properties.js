/* ==========================================================
   properties.js — Mock Data for RWA Tokenized Real Estate
   ========================================================== */

window.RWA = window.RWA || {};
var RWA = window.RWA;

// ---------- 6 Investment Properties ----------
RWA.properties = [
  {
    id: 0, city: "Detroit", cityZh: "底特律",
    addr: "123 Main St, Detroit, MI 48201",
    type: "3BR/2BA Single Family", typeZh: "3房2衛 獨棟住宅",
    sqft: "1,450", val: 785000, tokens: 78500,
    fundedPct: 72, yield: 7.2, rent: 4700, year: 2019,
    highlight: "Emerging commercial district | Recently renovated roof/HVAC | Mgmt rating 4.8⭐",
    highlightZh: "新興商業區 | 屋頂/HVAC新翻修 | 管理評分4.8⭐",
    loc: "detroit", color: "#5eead4",
    // ----- Due Diligence -----
    valuationSource: "Third-party appraisal (2026 Q1)",
    leaseExpiry: "2027/03",
    vacancyRate: "3.2%",
    insurance: 1200,
    propertyTax: 4500,
    maintenanceReserve: 3600,
    platformFee: 0.005,
    mgmtRate: 0.20,
    riskScore: { liquidity: "B", tenant: "A", valuation: "B", legal: "C", concentration: "A" },
    documents: [
      { name: "Valuation Report", url: "#" },
      { name: "Lease Summary", url: "#" },
      { name: "SPV Operating Agreement", url: "#" },
      { name: "Insurance Certificate", url: "#" }
    ]
  },
  {
    id: 1, city: "Atlanta", cityZh: "亞特蘭大",
    addr: "456 Oak Ave, Atlanta, GA 30312",
    type: "2BR/1BA Apartment", typeZh: "2房1衛 公寓",
    sqft: "950", val: 452000, tokens: 45200,
    fundedPct: 45, yield: 8.5, rent: 3200, year: 2021,
    highlight: "Strong rental demand | Near MARTA transit | Professional mgmt",
    highlightZh: "租賃需求強勁 | 近MARTA捷運 | 專業管理",
    loc: "atlanta", color: "#fbbf24",
    valuationSource: "Third-party appraisal (2026 Q1)",
    leaseExpiry: "2027/06",
    vacancyRate: "4.1%",
    insurance: 900,
    propertyTax: 3200,
    maintenanceReserve: 2400,
    platformFee: 0.005,
    mgmtRate: 0.20,
    riskScore: { liquidity: "B", tenant: "A", valuation: "A", legal: "C", concentration: "B" },
    documents: [
      { name: "Valuation Report", url: "#" },
      { name: "Lease Summary", url: "#" },
      { name: "SPV Operating Agreement", url: "#" },
      { name: "Insurance Certificate", url: "#" }
    ]
  },
  {
    id: 2, city: "Orlando", cityZh: "奧蘭多",
    addr: "789 Pine Rd, Orlando, FL 32801",
    type: "4BR/3BA Vacation Home", typeZh: "4房3衛 度假屋",
    sqft: "2,100", val: 1120000, tokens: 112000,
    fundedPct: 91, yield: 9.1, rent: 8500, year: 2020,
    highlight: "Tourist hotspot | High seasonal demand | Fully furnished",
    highlightZh: "旅遊熱點 | 季節性需求高 | 全配家具",
    loc: "orlando", color: "#f472b6",
    valuationSource: "Third-party appraisal (2026 Q1)",
    leaseExpiry: "2027/01",
    vacancyRate: "5.8%",
    insurance: 2100,
    propertyTax: 6800,
    maintenanceReserve: 5400,
    platformFee: 0.005,
    mgmtRate: 0.25,
    riskScore: { liquidity: "C", tenant: "B", valuation: "B", legal: "C", concentration: "A" },
    documents: [
      { name: "Valuation Report", url: "#" },
      { name: "Lease Summary", url: "#" },
      { name: "SPV Operating Agreement", url: "#" },
      { name: "Insurance Certificate", url: "#" }
    ]
  },
  {
    id: 3, city: "Cleveland", cityZh: "克里夫蘭",
    addr: "321 Elm St, Cleveland, OH 44115",
    type: "2BR/2BA Townhouse", typeZh: "2房2衛 連排住宅",
    sqft: "1,200", val: 520000, tokens: 52000,
    fundedPct: 23, yield: 6.8, rent: 2950, year: 2018,
    highlight: "Affordable entry point | Stable tenant base | New windows 2024",
    highlightZh: "入門價格親民 | 租客穩定 | 2024年更換窗戶",
    loc: "cleveland", color: "#a78bfa",
    valuationSource: "Third-party appraisal (2025 Q4)",
    leaseExpiry: "2027/09",
    vacancyRate: "2.9%",
    insurance: 800,
    propertyTax: 2900,
    maintenanceReserve: 2000,
    platformFee: 0.005,
    mgmtRate: 0.20,
    riskScore: { liquidity: "B", tenant: "A", valuation: "A", legal: "C", concentration: "B" },
    documents: [
      { name: "Valuation Report", url: "#" },
      { name: "Lease Summary", url: "#" },
      { name: "SPV Operating Agreement", url: "#" },
      { name: "Insurance Certificate", url: "#" }
    ]
  },
  {
    id: 4, city: "Memphis", cityZh: "曼菲斯",
    addr: "654 Maple Dr, Memphis, TN 38107",
    type: "3BR/2BA Single Family", typeZh: "3房2衛 獨棟住宅",
    sqft: "1,350", val: 638000, tokens: 63800,
    fundedPct: 58, yield: 7.9, rent: 4200, year: 2017,
    highlight: "Growing job market | Near FedEx hub | Recent kitchen remodel",
    highlightZh: "就業市場成長中 | 近FedEx轉運中心 | 廚房新裝修",
    loc: "memphis", color: "#fb923c",
    valuationSource: "Third-party appraisal (2025 Q4)",
    leaseExpiry: "2027/12",
    vacancyRate: "3.5%",
    insurance: 1100,
    propertyTax: 3800,
    maintenanceReserve: 3200,
    platformFee: 0.005,
    mgmtRate: 0.20,
    riskScore: { liquidity: "B", tenant: "A", valuation: "B", legal: "C", concentration: "A" },
    documents: [
      { name: "Valuation Report", url: "#" },
      { name: "Lease Summary", url: "#" },
      { name: "SPV Operating Agreement", url: "#" },
      { name: "Insurance Certificate", url: "#" }
    ]
  },
  {
    id: 5, city: "Kansas City", cityZh: "堪薩斯城",
    addr: "987 Cedar Ln, Kansas City, MO 64101",
    type: "1BR/1BA Apartment", typeZh: "1房1衛 公寓",
    sqft: "750", val: 325000, tokens: 32500,
    fundedPct: 15, yield: 6.5, rent: 1760, year: 2022,
    highlight: "New construction | Low maintenance | Ideal for beginners",
    highlightZh: "新建案 | 低維護成本 | 適合新手入門",
    loc: "kc", color: "#34d399",
    valuationSource: "Third-party appraisal (2026 Q1)",
    leaseExpiry: "2028/03",
    vacancyRate: "2.1%",
    insurance: 600,
    propertyTax: 1800,
    maintenanceReserve: 1200,
    platformFee: 0.005,
    mgmtRate: 0.18,
    riskScore: { liquidity: "B", tenant: "A", valuation: "A", legal: "C", concentration: "A" },
    documents: [
      { name: "Valuation Report", url: "#" },
      { name: "Lease Summary", url: "#" },
      { name: "SPV Operating Agreement", url: "#" },
      { name: "Insurance Certificate", url: "#" }
    ]
  }
];

// ---------- User Portfolio Holdings ----------
RWA.userHoldings = [
  { pid: 0, tokens: 50, invested: 500  },
  { pid: 1, tokens: 30, invested: 300  },
  { pid: 2, tokens: 20, invested: 200  }
];

// ---------- Monthly Income History ----------
RWA.incomeData = [
  { month: "Dec 2025", items: [{ pid: 0, amt: 2.20 }] },
  { month: "Jan 2026", items: [{ pid: 0, amt: 2.25 }, { pid: 1, amt: 2.35 }] },
  { month: "Feb 2026", items: [{ pid: 0, amt: 2.30 }, { pid: 1, amt: 2.40 }, { pid: 2, amt: 1.70 }] },
  { month: "Mar 2026", items: [{ pid: 0, amt: 2.35 }, { pid: 1, amt: 2.45 }, { pid: 2, amt: 1.75 }] },
  { month: "Apr 2026", items: [{ pid: 0, amt: 2.38 }, { pid: 1, amt: 2.50 }, { pid: 2, amt: 1.78 }] },
  { month: "May 2026", items: [{ pid: 0, amt: 2.40 }, { pid: 1, amt: 2.55 }, { pid: 2, amt: 1.82 }] }
];

// ---------- Chart Data (Portfolio Value over Time) ----------
RWA.chartData = [970, 985, 1002, 1015, 1028, 1037];

// ---------- Property Names Map (for income page) ----------
RWA.propertyNames = ['123 Main St', '456 Oak Ave', '789 Pine Rd'];

window.RWA = RWA;
