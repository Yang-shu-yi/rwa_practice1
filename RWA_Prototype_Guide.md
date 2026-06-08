# RealRWA — 代幣化房地產投資平台原型

## 📋 專案概述

這是一個 **RWA（Real World Asset）代幣化房地產投資平台** 的視覺化互動原型，為 2026.6.1 RWA Tokenization Practical Application Design Workshop 產出。

**核心概念**：將實體房地產分割成小額代幣，讓一般投資人以 **最低 $50** 就能參與房地產投資，並按月收取租金分潤。

---

## 📁 專案結構（模組化重構後）

```
RWA_pratice/
├── index.html                 # 入口文件 (僅 HTML 結構)
├── server.js                  # 開發伺服器 (Node.js, 無需安裝套件)
│
├── css/
│   ├── base.css               # CSS 變數、重置、動畫關鍵影格
│   ├── layout.css             # 頁面佈局：Header、Tab Bar、Page 系統
│   ├── components.css         # 元件樣式：卡片、按鈕、輸入框、模態框
│   └── pages.css              # 各頁面特殊樣式 + 玻璃擬態效果
│
├── js/
│   ├── app.js                 # 引導啟動：初始化所有模組
│   ├── state.js               # 應用狀態管理
│   ├── router.js              # SPA 導航系統 (切頁、返回、堆疊)
│   ├── i18n.js                # 中英文翻譯系統
│   ├── data/
│   │   └── properties.js      # 模擬資料 (6 間房產、持倉、收益)
│   ├── utils/
│   │   ├── dom.js             # DOM 操作輔助函式
│   │   └── format.js          # 數字格式化、投資計算、翻譯輔助
│   └── pages/
│       ├── explore.js         # 探索頁 (房產列表 + 篩選)
│       ├── detail.js          # 詳情頁 (房產資訊 + 投資計算機)
│       ├── confirm.js         # 確認頁 (投資摘要 + 付款 + Modal)
│       ├── portfolio.js       # 投資組合頁 (持倉 + 圖表)
│       └── income.js          # 收益頁 (月收益時間軸)
│
├── tutorial/
│   ├── tutorial.css           # 教學導覽覆蓋層樣式
│   └── tutorial.js            # 互動式新手教學 (6 步驟)
│
└── RWA_Prototype_Guide.md     # 本文件
```

## 🚀 如何執行

### 方法一：使用開發伺服器 (建議)
```bash
node server.js
# 開啟 http://localhost:3000
```

### 方法二：直接開啟 HTML
直接用瀏覽器開啟 `index.html` 即可使用。

## 🧩 模組化設計說明

將原本 950 行的單一 HTML 重構為 **20 個檔案**，各司其職：

| 模組 | 說明 | 為何拆分 |
|------|------|----------|
| `base.css` | CSS 變數、重置 | 全域設計代幣，方便改主題色 |
| `layout.css` | Header、Tab Bar、頁面系統 | 佈局獨立，不影響元件 |
| `components.css` | 卡片、按鈕、表單 | 可複用元件集中管理 |
| `state.js` | 應用狀態 | 單一狀態源，除錯容易 |
| `router.js` | SPA 路由 | 導航邏輯獨立，不與頁面渲染耦合 |
| `i18n.js` | 多國語言 | 翻譯集中管理，新增語言只需加物件 |
| `pages/*.js` | 五大頁面邏輯 | 每個頁面獨立檔案，維護成本降低 80% |
| `tutorial/` | 新手教學 | 獨立功能模組，不影響核心邏輯 |

### 載入順序 (index.html)

```html
<!-- 1. 資料層 -->
<script src="js/data/properties.js"></script>
<!-- 2. 工具層 -->
<script src="js/utils/format.js"></script>
<script src="js/utils/dom.js"></script>
<!-- 3. 核心層 -->
<script src="js/state.js"></script>
<script src="js/i18n.js"></script>
<script src="js/router.js"></script>
<!-- 4. 頁面層 -->
<script src="js/pages/explore.js"></script>
<script src="js/pages/detail.js"></script>
<script src="js/pages/confirm.js"></script>
<script src="js/pages/portfolio.js"></script>
<script src="js/pages/income.js"></script>
<!-- 5. 教學層 -->
<script src="tutorial/tutorial.js"></script>
<!-- 6. 啟動層 (最後載入) -->
<script src="js/app.js"></script>
```

## 🎨 UI 優化項目

| 項目 | 優化前 | 優化後 |
|------|--------|--------|
| CSS 組織 | 單一檔案 370 行 | 4 個模組化檔案 |
| 設計系統 | 無 CSS 變數 | CSS custom properties (30+ 設計代幣) |
| 卡片效果 | 基本邊框 + hover | 玻璃擬態、微光暈、邊框發光 |
| 頁面轉場 | 無動畫 | fadeIn/fadeOut + bar 生長動畫 |
| 圖表動畫 | 靜態長條 | 依序生長動畫 (stagger) |
| 按鈕反饋 | 基本 hover | scale + shadow + glow 效果 |
| Tab Bar | 固定顯示 | 進入詳情/確認頁時隱藏 |
| 大頭貼 | 無效果 | pulseGlow 呼吸光暈動畫 |

## 📖 新手教學功能

開啟專案後，**首次造訪會自動啟動** 6 步驟互動式導覽（也可點擊 Header 的「Guide / 教學」按鈕重新開啟）：

1. **👋 歡迎** — 介紹什麼是代幣化房地產
2. **🏠 瀏覽物件** — 每張房產卡片的含義（價格、報酬率、募資進度）
3. **💰 投資操作** — 如何輸入金額、查看預估代幣數與月收益
4. **📊 投資組合** — 查看持倉與價值成長圖表
5. **💵 月收益** — 租金收入歷史紀錄
6. **🌐 語言切換** — 中英文即時切換示範

教學特色：
- 🔦 **聚光燈高亮** — 自動定位到對應 UI 元件
- 💬 **對話氣泡** — 附有步驟指示器的引導卡片
- 🚫 **可跳過** — 點擊背景或「Skip」按鈕即可關閉
- 💾 **僅首次** — 完成後存入 localStorage，下次不自動顯示

## 🔧 未來可擴展方向

- 🔐 連接真實錢包 (MetaMask、WalletConnect)
- 📊 即時價格圖表 (TradingView、Chart.js)
- 🔗 鏈上智能合約互動 (Solidity + ethers.js)
- 📱 PWA 離線支援
- 🤖 AI 投資顧問

---

## 🧩 三階段 Prompt 流程

本原型遵循工作坊教材中的 AI 協作 Pipeline：

```
Prompt 1: 結構化需求          ← 你現在在這裡（已產出）
  └─→ Prompt 2: 模擬資料      ← 你現在在這裡（已產出）
      └─→ Prompt 3: HTML 原型 ← ✅ 已完成 (prototype.html)
```

| 階段 | 對應文件 | 產出 |
|------|---------|------|
| ① 需求 | `1. Prompt for Generating Structured Requirements.docx` | 5 頁面結構 + User Story + 操作流程 |
| ② 資料 | `2.Prompt for Generating Mock Data.docx` | 6 間房產資料 + Portfolio + Income 數據 |
| ③ 原型 | `3. Prompt for Generating Prototype.docx` | `prototype.html`（單一 HTML 視覺化原型）|

---

## 🏠 頁面結構與功能

### 5 個主要頁面 + 1 個設定頁

| 頁面 | 路由 ID | 功能 |
|------|---------|------|
| **Explore** (探索) | `page-explore` | 瀏覽 6 間可投資房產，篩選城市/高報酬 |
| **Property Detail** (詳情) | `page-detail` | 房產財務數據、照片、投資試算 |
| **Confirmation** (確認) | `page-confirm` | 複核投資金額、選擇付款方式 |
| **Portfolio** (投資組合) | `page-portfolio` | 持倉資產儀表板、價值走勢圖 |
| **Income** (收入記錄) | `page-income` | 每月租金分潤時間軸 |
| **Profile** (設定) | `page-profile` | 個人資訊（佔位頁面）|

### 操作流程
```
Explore → 點擊房產 → Property Detail (輸入金額)
                        ↓
                  Confirmation → Confirm
                        ↓
              ✅ Success Modal → Portfolio / Explore
```

---

## 📊 模擬資料

### 6 間可投資房產

| # | 城市 | 類型 | 總估值 | 代幣數 | 報酬率 | 募資進度 |
|---|------|------|--------|--------|--------|---------|
| 1 | Detroit | 3BR/2BA 獨棟 | $785K | 78,500 | 7.2% | 72% |
| 2 | Atlanta | 2BR/1BA 公寓 | $452K | 45,200 | 8.5% | 45% |
| 3 | Orlando | 4BR/3BA 度假屋 | $1.12M | 112,000 | 9.1% | 91% |
| 4 | Cleveland | 2BR/2BA 連排 | $520K | 52,000 | 6.8% | 23% |
| 5 | Memphis | 3BR/2BA 獨棟 | $638K | 63,800 | 7.9% | 58% |
| 6 | Kansas City | 1BR/1BA 公寓 | $325K | 32,500 | 6.5% | 15% |

### 用戶持倉（Portfolio 初始資料）
- 123 Main St, Detroit — 50 代幣 — 投入 $500
- 456 Oak Ave, Atlanta — 30 代幣 — 投入 $300
- 789 Pine Rd, Orlando — 20 代幣 — 投入 $200
- **總投入：$1,000 | 總價值：$1,037 | 總收益：$66.20**

---

## 🛠 技術實作

### 檔案
- **唯一檔案**：`prototype.html`（約 37KB）
- **開啟方式**：直接在瀏覽器開啟（Chrome / Edge / Safari 皆可）
- **無需安裝**：純前端，無框架/無依賴

### 技術棧
- HTML5 + CSS3 + Vanilla JavaScript（ES6）
- 完全 self-contained（無外部請求、無 CDN）
- SPA 風格的頁面切換（無頁面刷新）
- 響應式設計（Desktop / Mobile 皆支援）

### 設計主題
- **色調**：深色主題（#0a0e1a 底色），搭配翡翠綠（#5eead4）與金色（#fbbf24）重點色
- **風格**：Modern Fintech / Wealth Management App 風格
- **動畫**：頁面滑入過渡、進度條動畫、Modal 彈入效果
- **排版**：Segoe UI / Helvetica Neue 字體堆疊

### 關鍵實作
| 功能 | 實作方式 |
|------|---------|
| 多頁面切換 | CSS transition + JS class toggle |
| 金額試算 | 即時 oninput 計算代幣數與月收益 |
| 進度條 | CSS width transition 動畫 |
| 圖表 | 純 CSS bar chart（無 library） |
| 成功 Modal | CSS animation + overlay |
| 快速金額按鈕 | $100 / $500 / $1,000 / $5,000 快捷選擇 |
| 篩選 | 城市分類 + High Yield 篩選 chips |

---

## 📝 修改指南

### 要修改房產資料
在 `prototype.html` 中找到 `properties` 陣列（約第 200 行）：
```javascript
const properties = [
  { id:0, city:"Detroit", addr:"123 Main St, Detroit, MI 48201", ... },
  // 修改或新增房產資料
];
```

### 要修改用戶持倉
找到 `userHoldings` 陣列：
```javascript
const userHoldings = [
  { pid:0, tokens:50, invested:500 },
  // pid 對應 properties 陣列的 id
];
```

### 要修改收入記錄
找到 `incomeData` 陣列，格式為：
```javascript
const incomeData = [
  { month:"May 2026", items:[{pid:0, amt:2.40}, ...] },
];
```

### 要修改設計風格
CSS 變數定義在 `body` 和 `.app` 選擇器中，搜尋 `--` 前綴的顏色值修改。

---

## 🚀 與 Prompt 流程的對應

如果你要重新用 AI 走一次這個流程：

```
1. 把這份 MD 的「專案概述 + 頁面結構 + 模擬資料」貼給 Gemini/Codex
2. 使用「1. Prompt for Generating Structured Requirements.docx」
3. 使用「2.Prompt for Generating Mock Data.docx」  
4. 使用「3. Prompt for Generating Prototype.docx」
5. AI 會產出與 prototype.html 類似的結果
```

---

## 📂 目錄結構

```
RWA_pratice/
├── 1. Prompt for Generating Structured Requirements.docx     # Prompt 模板
├── 2.Prompt for Generating Mock Data.docx                    # Prompt 模板
├── 3. Prompt for Generating Prototype.docx                   # Prompt 模板
├── 2026 Gemini Application Implementation Example.docx       # 參考範例
├── 2026.06.01 Gemini Hands-on Practice_EN.pdf                # 工作坊講義
├── 2026.6.1 Codex Hands-on Practice.pdf                      # 工作坊講義
├── RWA Tokenization Practical Application Design Workshop(2026.6.1).pdf
├── prototype.html                    ← 🎯 本專案產出的原型
└── RWA_Prototype_Guide.md           ← 🎯 你現在正在看的檔案
```
