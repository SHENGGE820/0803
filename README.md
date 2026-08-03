# PMC 百醫生技完整官網 Demo

這一包是可直接上傳 GitHub Pages 的完整靜態網站，不是只有商品頁對照。

## 網站頁面

- `index.html`：首頁優化版
- `products.html`：全部商品／商品列表頁
- `product.html`：商品內容頁縮短優化版
- `product-original.html`：商品內容頁原版長頁復刻
- `compare.html`：原版與優化版左右對照
- `articles.html`：保健專欄列表頁
- `about.html`：關於百醫頁
- `assets/css/site.css`：全站樣式
- `assets/js/site.js`：手機選單、商品篩選、數量、購物車示意、縮圖、收合與對照互動

## 本次處理內容

1. 保留 PMC 原本青綠色系與官網內容調性。
2. 限制首頁 Banner、KOL 推薦與影片區塊的最大寬度及高度。
3. 導覽列改為：優惠專區｜全部商品｜依需求選購｜保健專欄｜關於百醫。
4. 商品列表左側優先顯示「全部商品」與主要分類。
5. 商品頁提供原版長頁與資訊分層縮短版。
6. 所有空白商品主圖、縮圖、長圖與卡片圖片位置均以純色填滿。
7. 登入、會員、購物車、訂單與付款只做外觀或互動示意，未串接 CYBERBIZ。
8. Demo 文字不新增未確認的產品功效、認證、研究或醫療宣稱。

## 上傳 GitHub

1. 解壓縮 ZIP。
2. 進入 `pmc_full_website` 資料夾。
3. 將資料夾裡的所有檔案與 `assets` 資料夾一起上傳到 Repository 根目錄。
4. 不要只上傳 ZIP，也不要多包一層資料夾。
5. GitHub Repository → `Settings` → `Pages`。
6. Source 選擇 `Deploy from a branch`。
7. Branch 選擇 `main`，Folder 選擇 `/root`，然後儲存。

GitHub Pages 會自動以 `index.html` 作為首頁。
