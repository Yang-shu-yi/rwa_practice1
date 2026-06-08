# RealRWA 專案優化計畫書

> 整合來源：
> 1. `Agent Skills of RWA Tokenization.pptx` — 課堂分組任務、代幣經濟學畫布、用例畫布、智能合約角色圖
> 2. `RWA_Project_Review_and_Roadmap.md` — 專案評估、趨勢研究、三階段執行計畫、優先任務

---

## 📋 目前專案狀態檢核

| 面向 | 現狀 | 缺漏 |
|------|------|------|
| 前端架構 | ✅ 模組化重構完成 (20 檔案) | — |
| 中英文 i18n | ✅ 完整支援 | — |
| 新手教學 | ✅ 6 步驟導覽 | 未分 Beginner / Advanced 兩層 |
| 投資流程 | ✅ Explore → Detail → Confirm → Portfolio → Income | — |
| 合規性 | ❌ 無 | KYC、投資人資格、管轄區、disclaimer 皆無 |
| 資產盡職調查 | ❌ 無 | 無估值來源、租約、空置率、保險、稅費資訊 |
| 收益計算 | ⚠️ 僅 gross yield | 需改為 gross/net/stress 三段式 |
| 風險模型 | ❌ 無 | 無 liquidity / tenant / valuation / legal / concentration risk |
| 法律權利結構 | ❌ 無 | 未說明 token 代表 LLC / SPV / 收益權 / 基金份額 |
| 流動性機制 | ❌ 無 | 無二級市場、贖回、轉讓限制、鎖定期 |
| 鏈上架構 | ❌ 無 | 無 wallet / smart contract / token standard |
| 資料來源 | ❌ 全 mock | 無 oracle / 估值報告 / 租約文件連結 |

---

## 🗺️ 總體修改計畫

### Phase 1 — 教學可信度補強 (本週完成)

讓原型從「純展示」升級為「具備 RWA 必備概念展示的教學產品」，符合 PPTX 的 Use Case Canvas 與 Tokenomics Canvas 要求。

#### 1.1 合規與風險頁籤 (New Page: Compliance)

**檔案異動：**
- `index.html` — 新增 `#page-compliance` 區塊，Tab bar 增加第 5 個分頁
- `css/components.css` — 新增合規頁樣式
- `js/pages/compliance.js` — 全新頁面模組
- `js/i18n.js` — 新增合規相關翻譯 key
- `js/router.js` — 註冊新頁面

**頁面內容：**
```
┌─ Compliance Dashboard ─────────────────────┐
│                                             │
│  🛡️ KYC Status: Verified                  │
│  👤 Investor Type: Non-Accredited (Retail) │
│  🌍 Jurisdiction: Taiwan (🇹🇼)             │
│  🔒 Transfer Restriction: Whitelist Only   │
│                                             │
│  ⚠️  Disclaimer Banner (黃色警示)          │
│  「此為教學模擬資料，非投資建議」           │
│                                             │
│  📋 Risk Score Summary                      │
│  ┌──────┬──────┬──────┬──────┬──────┐     │
│  │Liq   │Tenant│Val   │Legal │Conc  │     │
│  │  B   │  A   │  B   │  C   │  A   │     │
│  └──────┴──────┴──────┴──────┴──────┘     │
│                                             │
│  📄 Regulatory Framework                    │
│  • MiCA (EU) — Security Token              │
│  • SFC (HK) — Tokenized Securities Guideline│
│  • FSC (TW) — Securities-based             │
│                                             │
│  📚 Learn More (導向教學)                   │
│  • What is KYC/AML?                        │
│  • Why Transfer Restrictions Matter         │
│  • How SPV + Tokenization Works             │
│                                             │
└─────────────────────────────────────────────┘
```

#### 1.2 詳情頁資產盡職調查區塊 (Detail Page Enhancement)

**檔案異動：**
- `js/pages/detail.js` — 在 financial breakdown 下方插入 Diligence 區塊
- `js/data/properties.js` — 每個 property 擴充欄位
- `js/i18n.js` — 新增盡職調查翻譯

**新增資料欄位 (per property)：**
```javascript
{
  // ... 原有欄位 ...
  valuationSource: "Third-party appraisal (2026 Q1)",
  leaseExpiry: "2027/03",
  vacancyRate: "3.2%",
  insurance: "$1,200/yr",
  propertyTax: "$4,500/yr",
  maintenanceReserve: "$3,600/yr",
  platformFee: "0.5%",
  riskScore: { liquidity: "B", tenant: "A", valuation: "B", legal: "C", concentration: "A" },
  documents: [
    { name: "Valuation Report", url: "#", type: "pdf" },
    { name: "Lease Summary", url: "#", type: "pdf" },
    { name: "SPV Operating Agreement", url: "#", type: "pdf" },
    { name: "Insurance Certificate", url: "#", type: "pdf" },
  ]
}
```

**UI 呈現：**
```
┌─ Asset Diligence ──────────────────────────┐
│                                            │
│  📊 Valuation                              │
│  Source: Third-party appraisal (2026 Q1)  │
│  Lease Expiry: 2027/03                     │
│  Vacancy Rate: 3.2%                        │
│                                            │
│  💰 Cost Breakdown                         │
│  Insurance:     $1,200/yr                  │
│  Property Tax:  $4,500/yr                  │
│  Maintenance:   $3,600/yr                  │
│  Platform Fee:  0.5%                       │
│                                            │
│  📁 Documents                              │
│  📄 Valuation Report.pdf  →                │
│  📄 Lease Summary.pdf     →                │
│  📄 SPV Agreement.pdf     →                │
│  📄 Insurance.pdf         →                │
│                                            │
│  ⚠️ Disclaimer: All data simulated         │
│  for educational purposes.                 │
│                                            │
└────────────────────────────────────────────┘
```

#### 1.3 收益計算改為三段式

**檔案異動：**
- `js/utils/format.js` — 新增 stress scenario 計算
- `js/pages/detail.js` — 計算卡改為三段式
- `js/i18n.js` — 新增 gross/net/stress 翻譯

```
┌─ Yield Analysis ───────────────────────────┐
│                                            │
│  Gross Yield:       7.2%                   │
│  Net Yield (after fees/tax/maint):  5.8%  │
│  Stress Scenario (80% occupancy):   4.3%  │
│                                            │
│  ⓘ Net yield = (Rent - Mgmt - Tax -       │
│     Insurance - Maint Reserve) / Value     │
│                                            │
└────────────────────────────────────────────┘
```

#### 1.4 教學導覽改為兩層

**檔案異動：**
- `tutorial/tutorial.js` — 區分 Beginner / Advanced 模式
- `tutorial/tutorial.css` — 新增模式選擇 UI
- `js/i18n.js` — 新增教學翻譯 key

**流程：**
```
首次開啟 / 點 Guide →
  ┌─ Select Tutorial Level ──┐
  │                         │
  │  🌱 Beginner (5 steps)  │
  │   什麼是 RWA、token、    │
  │   租金收益、投資流程     │
  │                         │
  │  🎓 Advanced (7 steps)  │
  │   SPV、KYC、oracle、    │
  │   流動性、合約風險      │
  │                         │
  └─────────────────────────┘
```

**Beginner 步驟：**
1. Welcome — What is RWA
2. Browse Properties — Token price, yield
3. Invest — How tokenization works
4. Portfolio — Track holdings
5. Income — Rental distribution

**Advanced 步驟：**
1. SPV & Legal Structure — What you actually own
2. KYC/AML & Compliance — Why it matters
3. Oracle & Data Sources — Where numbers come from
4. Secondary Liquidity — How to exit
5. Risk Model — Beyond yield
6. Smart Contract — Token standard, roles
7. Real World vs Demo — What's simulated

#### 1.5 Phase 1 總結

| 項目 | 新增/異動檔案數 | 複雜度 |
|------|----------------|--------|
| 1.1 合規頁籤 | 4 檔案 | 🔴🔴🔴 |
| 1.2 盡職調查 | 4 檔案 | 🔴🔴 |
| 1.3 三段收益 | 3 檔案 | 🔴 |
| 1.4 雙層教學 | 3 檔案 | 🔴🔴 |
| **合計** | **~10-12 檔案** | |

---

### Phase 2 — 產品架構升級 (兩週內)

符合 PPTX 的 Tokenomics Canvas、Smart Contract Role Map 要求。

#### 2.1 資料層抽成 JSON / API-driven

- 將 `js/data/properties.js` 改為 fetch JSON
- 建立 `data/properties.json`、`data/holdings.json`、`data/income.json`
- `js/services/api.js` — 抽象資料層 (fetch + mock fallback)

#### 2.2 新增資料模型

- `Property` — 完整欄位含 diligence
- `Offering` — 發行條件、期間、總量
- `Investor` — KYC status、jurisdiction、accreditation
- `Holding` — 持倉含 cost basis、purchase date
- `Distribution` — 每期收益含 period、gross、deductions、net、status
- `Document` — 文件類型、hash、IPFS URL
- `RiskScore` — 五項風險評分 + 綜合評級

#### 2.3 Mock Wallet + USDC Payment

- `js/services/wallet.js` — mock wallet connect 按鈕
- 顯示模擬餘額、連接狀態
- 投資確認時改走 mock transfer (而非直接成功)
- 交易狀態：pending → confirmed → failed

#### 2.4 Tokenomics Canvas 資訊頁

新頁面展示：
- Token 名稱與定位
- 底層資產類型與來源
- Mint/burn 條件
- 許可角色 (minter/burner/pauser)
- 費用結構
- 二級市場策略

#### 2.5 Phase 2 新增檔案

```
js/services/
├── api.js              # API abstraction
├── wallet.js           # Mock wallet service
└── calculator.js       # Business logic (yield, risk)
data/
├── properties.json
├── holdings.json
└── income.json
js/pages/
└── tokenomics.js       # Tokenomics Canvas page
```

---

### Phase 3 — 差異化教學產品 (一個月內)

符合 PPTX 的 Group Presentation Evaluation 標準（Innovation 30% / Technical & Compliance 30% / Presentation 20% / Teamwork 20%）。

#### 3.1 RWA Deal Simulator

- 輸入：房產價格、租金、費用、募資目標
- 輸出：自動生成 tokenization term sheet
- 展示：代幣價格、發行量、收益分配表

#### 3.2 Risk Score Dashboard

- 可視化風險雷達圖
- 跨資產比較
- Stress scenario 模擬

#### 3.3 Distribution Ledger

- 時間軸呈現每月收益流向
- 從租金 → 管理費 → 稅費 → 分配 → 錢包

#### 3.4 Secondary Liquidity Lab

- 模擬白名單二級市場
- 折價出售機制
- 鎖定期與解鎖時間軸

#### 3.5 跨資產比較 (3 asset classes)

- 房地產、T-bill/MMF、Private Credit
- Yield / Duration / Liquidity / Legal Risk 四維比較

---

## 🧩 檔案異動總表 (Phase 1 優先)

| 操作 | 檔案 | 說明 |
|------|------|------|
| 🆕 新增 | `js/pages/compliance.js` | 合規與風險頁面 |
| 🆕 新增 | `data/properties.json` | 資料抽離 (Phase 2 先備) |
| ✏️ 修改 | `index.html` | 新增 compliance tab、頁面區塊 |
| ✏️ 修改 | `css/components.css` | 合規頁、diligence 區塊、風險徽章樣式 |
| ✏️ 修改 | `js/data/properties.js` | 擴充 diligence 欄位 |
| ✏️ 修改 | `js/pages/detail.js` | 插入 diligence 區塊、三段收益 |
| ✏️ 修改 | `js/i18n.js` | 新增 40+ 翻譯 key |
| ✏️ 修改 | `js/router.js` | 註冊 compliance 頁面 |
| ✏️ 修改 | `js/utils/format.js` | 新增 yield 計算函式 |
| ✏️ 修改 | `tutorial/tutorial.js` | 雙層教學架構 |
| ✏️ 修改 | `tutorial/tutorial.css` | 模式選擇 UI |
| ✏️ 修改 | `js/pages/explore.js` | 房產卡片顯示風險徽章 |

---

## ⚡ 優先執行順序 (Phase 1)

| 優先級 | 項目 | 預估工時 |
|--------|------|---------|
| P0 | 1.3 三段收益計算 + Disclaimer | 1h |
| P0 | 1.1 合規頁面 + Tab bar | 2h |
| P1 | 1.2 盡職調查區塊 (detail page) | 1.5h |
| P1 | 1.4 雙層教學導覽 | 2h |
| P2 | 風險徽章 (property card) | 0.5h |
| P2 | 文件模擬連結 | 0.5h |

---

## ✅ 此計畫涵蓋的 PPTX 要求

| PPTX 項目 | 對應計畫 |
|-----------|---------|
| Tokenomics Canvas (token name, mint/burn, roles, fees) | Phase 2.4 |
| Use Case Canvas (target users, pain points, compliance) | Phase 1.1, Phase 3 |
| Smart Contract Role Map (permissions, upgrade, transfer) | Phase 2.3, Phase 2.4 |
| Group Presentation (innovation 30%, compliance 30%) | Phase 3 差異化 |
| 國內資產選擇 (stocks/bonds/real estate/carbon credits) | Phase 3.5 跨資產 |

---

## 📝 下一步

請確認此計畫是否涵蓋你的需求？特別是：

1. **Phase 1 的優先順序** — 先做收益計算 + 合規，還是先做教學升級？
2. **合規頁的定位** — 做成獨立分頁，還是整合進 Profile 頁？
3. **雙層教學的觸發方式** — 每次點 Guide 都選層，或是可設定預設模式？

確認後我就開始執行 Phase 1。
