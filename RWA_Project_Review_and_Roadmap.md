# RealRWA 專案評估與修改方向計畫書

日期：2026-06-08  
評估角色：區塊鏈與 RWA 教學/產品導師視角  
專案現況：房地產 RWA 投資原型，純前端 SPA，支援中英文、物件探索、投資試算、確認投資、投資組合與收益紀錄。

## 一、目前已修復的問題

本次先把專案恢復到可運作狀態，修復重點如下：

1. 多支傳統 `<script>` 檔案重複使用 `const RWA = ...`，瀏覽器在第二支 script 載入時可能因全域 lexical binding 重複宣告而中止。已改為共用 `window.RWA` 與可重複宣告的 `var RWA`。
2. 詳情頁路由發生遞迴：`switchPage('detail')` 會呼叫 `openDetail()`，而 `openDetail()` 又呼叫 `pushPage('detail')`，導致 call stack overflow。已讓 `openDetail(id, { skipPush: true })` 可只重繪不推進路由。
3. 中文月份與部分 UI 文字可讀性修正。
4. 已用本機瀏覽器驗證：首頁 6 筆房產可渲染、房產詳情可開啟、投資金額可輸入、確認頁可顯示、成功彈窗可開啟、中文切換可正常渲染。

## 二、外部趨勢整理

以下整理截至 2026 年 6 月的 RWA 與代幣化趨勢：

1. RWA 已從概念展示進入基礎設施競爭。CoinGecko 的 2026 RWA 報告指出，tokenized RWA 從 2025 年以來成長超過三倍，2026 Q1 末達到約 193 億美元，且競爭焦點轉向監管地位、資產覆蓋與分發能力。來源：[CoinGecko RWA Report 2026](https://www.coingecko.com/research/publications/rwa-report-2026)
2. 房地產仍有長期空間，但短期不是最容易產生流動性的類別。Deloitte 預估代幣化房地產到 2035 年可能達 4 兆美元，但其中最大部分可能是貸款、證券化與基金，而不是單一住宅碎片化。來源：[Deloitte Tokenized Real Estate](https://www.deloitte.com/us/en/insights/industry/financial-services/financial-services-industry-predictions/2025/tokenized-real-estate.html)
3. 2030 前最有機會先規模化的是高流動性抵押品與公開市場證券。Citi 2026 Tokenization 2030 報告將 2030 base case 估在約 5.5 兆美元，並強調短期最適合的是短天期、高流動性、可作抵押品的資產，例如 T-bills、money market funds、公開市場證券。來源：[Citi GPS Tokenization 2030](https://www.citigroup.com/rcs/citigpa/storage/public/Citi_Institute_GPS_Report_Tokenization_2030.pdf)
4. 合規型 token standard 正在變重要。ERC-3643 強調 permissioned token、ONCHAINID、投資人規則與發行規則都滿足後才能轉讓，這類合規轉讓控制是 RWA 產品從 demo 進入真實市場的必要條件。來源：[ERC-3643](https://www.erc3643.org/)
5. RWA 與 DeFi 的連接點正在從「展示」走向「可交易、可抵押、可結算」。BlackRock BUIDL 透過 Securitize 與 UniswapX 的合作，重點不是開放給所有人亂交易，而是在白名單和合規條件下提供 24/7、快速結算與更好流動性。來源：[Ledger Insights](https://www.ledgerinsights.com/blackrocks-buidl-tokenized-mmf-can-be-traded-via-defi-protocol-uniswap/)
6. 不要把 tokenization 等同 liquidity。2026 年 arXiv 研究指出，鏈上代表權利與實際二級市場流動性是兩件事；金本位 token 的持有人與活躍度較廣，而 Treasury/private credit 類 token 即使資產規模大，也未必有高交易活躍度。來源：[Tokenized but Illiquid?](https://arxiv.org/abs/2606.01131)
7. 監管分類會決定產品邊界。歐盟 MiCA 對 asset-referenced token 與 e-money token 有明確框架，香港 SFC 也已針對 tokenized securities 活動發布中介人指引。對 RealRWA 這類房地產收益權產品而言，預設應以證券型產品與投資人適格性來設計，而不是當作一般 utility token。

## 三、專案做得好的地方

1. 學習路徑清楚。Explore -> Detail -> Confirm -> Portfolio -> Income 的流程很適合初學者理解 RWA 投資的基本動線。
2. 投資試算直覺。輸入 USD 金額後即時計算 token 數與月收益，有把「代幣化」跟「現金流」連起來。
3. 有中英文與教學導覽。這對教學工作坊很重要，尤其 RWA 對非區塊鏈背景的人需要降低理解門檻。
4. 資料欄位有抓到房地產 RWA 的核心：估值、代幣數、募資進度、租金、管理費、淨收益、投資組合、收入紀錄。
5. 純前端原型輕量，適合快速展示、上課與部署。

## 四、需要改善的地方

1. 合規性敘事不足。現在看起來像「任何人都能買房產 token」，這在真實 RWA 產品中風險很高。至少要加入 KYC/AML、投資人資格、司法管轄區、轉讓限制、風險揭露。
2. 沒有資產證明與資料來源。房產估值、租金、出租狀態、管理費目前都是 mock data；真實產品需要 oracle、估值報告、租約文件、保險、稅務、維修紀錄。
3. 未處理法律權利結構。使用者買到的是 LLC membership、基金份額、收益權、債權、SPV 股權，還是單純平台點數？這必須明確。
4. 流動性假設過度簡化。目前只展示購買與持倉，沒有二級市場、贖回、轉讓限制、買賣價差、鎖定期、退出機制。
5. 沒有風險模型。RWA 的風險不只報酬率：還包含空置率、維修、房價波動、地區集中、租客違約、保險、利率、平台倒閉、智能合約風險。
6. 沒有鏈上/鏈下架構。原型中沒有 wallet、智能合約、token standard、custody、payment rail、proof-of-reserve、事件索引。
7. UI 偏展示型，還未達投資產品等級。若目標是投資人使用，需要加入文件中心、風險標籤、申購狀態、交易紀錄、稅務報表、合規狀態。

## 五、是否有創新點

目前的創新點在「教學型 RWA 投資體驗」而不是技術創新。它把房地產收益、投資試算與投資組合做成很容易理解的 mobile-first 原型，這對課程展示有價值。

但若要成為真正有差異化的產品，需要從以下方向創新：

1. 可驗證收益：把每月租金、管理費、空置率與分配紀錄做成可查核事件。
2. 風險分層：不要只賣單一 token，可設計 senior/junior tranche，讓不同風險偏好的投資人選擇。
3. 合規可組合性：採 ERC-3643 或類似 permissioned token 模式，讓 token 能在白名單市場、借貸協議或合規 AMM 中使用。
4. 房地產資料信用分：為每個物件建立透明 risk score，包含流動性、地區、租約、估值、維修、保險、集中度。
5. RWA 教學沙盒：保留目前 demo 的優勢，做成「一般人可以安全理解 RWA 的模擬平台」，再逐步接真實資料。

## 六、修改專案方向：三階段執行計畫

### Phase 1：把原型變成可信的教學產品

目標：保留輕量 demo，但補齊 RWA 必備概念。

執行項目：

1. 新增 Risk & Compliance 頁籤。
   - 顯示 KYC 狀態、投資人類型、司法管轄區、轉讓限制。
   - 標示「此為教學模擬資料，非投資建議」。
2. 詳情頁新增 Asset Diligence 區塊。
   - 估值來源、租約到期日、空置率、保險、稅費、維修預備金。
   - 文件清單：估值報告、租約摘要、產權/抵押狀態、SPV 文件。
3. 報酬計算改成更真實。
   - 租金收入 - 管理費 - 稅費 - 維修預備金 - 平台費。
   - 同時顯示 gross yield、net yield、projected APY、stress scenario。
4. 新增風險分數。
   - Liquidity risk、tenant risk、valuation risk、legal risk、concentration risk。
   - 用 A/B/C 或 0-100 分呈現，避免只看 yield。
5. 教學導覽改成兩層。
   - Beginner：什麼是 RWA、token、租金收益。
   - Advanced：SPV、KYC、oracle、secondary liquidity、smart contract risk。

交付標準：

1. 使用者可以在 5 分鐘內理解 RWA 的基本流程。
2. 使用者不會誤以為 mock token 等同真實產權。
3. 每個收益數字都有對應來源或假設。

### Phase 2：設計可落地的 RWA 技術架構

目標：從純展示原型升級為可接鏈上/鏈下資料的產品架構。

執行項目：

1. 前端重構。
   - 若持續擴張，建議遷移到 Vite + React/TypeScript。
   - 將 properties、holdings、incomeData 改成 JSON/API-driven。
2. 建立資料模型。
   - Property、Offering、Investor、Holding、Distribution、Document、RiskScore。
   - 每筆現金流都應有 period、gross amount、deductions、net distribution、tx hash/status。
3. 智能合約設計。
   - 教學版可先用 mock contract interface。
   - 進階版使用 ERC-3643/permissioned token 或類似架構。
   - 加入 transfer restriction、claim distribution、pause/emergency controls。
4. Wallet 與付款。
   - 教學版：mock wallet + USDC payment simulation。
   - 進階版：支援 wallet connect、USDC、鏈上交易狀態。
5. Oracle / Proof layer。
   - 估值資料：第三方估值或內部報告 hash。
   - 租金資料：property manager 上傳，平台簽章，必要時鏈上 hash。
   - 文件：IPFS/Arweave hash 或傳統雲端文件加 hash。

交付標準：

1. 前端不再依賴寫死資料。
2. 任一收益分配可以追到資料來源、計算方式與交易狀態。
3. token 的合規限制與使用者資格可被產品清楚呈現。

### Phase 3：打造差異化產品，而不是普通 RWA marketplace

目標：形成真正有市場定位的產品。

建議定位：

1. 不要先做「買美國房產 token」的大平台，競爭太廣且合規成本高。
2. 先做「RWA 投資教育 + 合規模擬 + 風險分析工具」。
3. 再往 B2B/B2B2C 方向發展：給課程、顧問、券商、資產管理公司展示 RWA 產品結構。

產品差異化功能：

1. RWA Deal Simulator：輸入房產/貸款/基金資料，自動生成 tokenization term sheet。
2. Compliance Flow Builder：模擬不同司法管轄區下的 investor onboarding 與 transfer rule。
3. Risk Score Dashboard：用 TVL 以外的指標評估 liquidity、concentration、market quality。
4. Distribution Ledger：用時間軸呈現每月收益從租金到投資人錢包的拆帳。
5. Secondary Liquidity Lab：模擬白名單二級市場、AMM、RFQ、折價出售、鎖定期。

交付標準：

1. 產品不只是展示投資，而是能教會使用者「一個 RWA deal 如何被設計、審查、發行、分配、退出」。
2. 可用於工作坊、pitch demo、投資人教育、內部訓練。
3. 未來接真實資料時，架構不用推倒重來。

## 七、優先任務清單

1. 本週內：
   - 補 Risk & Compliance 區塊。
   - 補 Diligence / Documents 區塊。
   - 將收益計算改成 gross/net/stress 三段式。
   - 加上風險與教學 disclaimer。
2. 兩週內：
   - 將 mock data 抽成獨立 JSON。
   - 新增 property detail 的文件與風險模型。
   - 新增交易/分配時間軸。
3. 一個月內：
   - 評估是否遷移到 React/TypeScript。
   - 設計合約介面與 wallet 模擬層。
   - 做一版 RWA deal simulator。
4. 三個月內：
   - 做成可公開展示的教學平台。
   - 加入 3 種資產類別：房地產、T-bill/MMF、private credit。
   - 建立一套跨資產比較方法：yield、duration、liquidity、legal risk、collateral usage。

## 八、老師總評

這個專案作為教學 prototype 是合格的，因為它把 RWA 最容易懂的敘事「用小額資金參與房地產租金收益」做得直覺。但如果以 2026 年 RWA 市場標準來看，它目前仍停留在「漂亮的 fractional ownership demo」，還沒有進入真正的 RWA 產品設計。

下一步不要急著加更多房產卡片或更炫的動畫。真正應該補的是：合規、權利結構、收益來源、風險模型、資料驗證、退出機制。RWA 的價值不在於把資產包成 token，而在於讓原本低效率、難分割、難結算、難查核的資產流程變得更透明、更可組合、更可審計。

如果這個專案能從「買房產 token」升級為「看懂並設計一個合規 RWA deal 的教學與模擬平台」，它會比一般 demo 更有創新性，也更適合長期發展。
