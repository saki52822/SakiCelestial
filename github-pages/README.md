# 東西方神諭合參（GitHub Pages 純靜態自用版）

這個資料夾（`github-pages/`）是專為 **GitHub Pages** 打造的完全純靜態版本，不包含任何 `.env` 或 API 金鑰，可以安心上傳到 GitHub 並用手機、電腦隨時開啟！

## 三步驟免費上架到 GitHub Pages（免打指令也能完成）

### 步驟 1：建立 GitHub 倉庫
1. 登入 [GitHub](https://github.com/)，點擊右上角 `+` → **New repository**。
2. Repository name 取一個英文名字（例如 `oracle-fusion`）。
3. 可見度選 **Public**（GitHub 免費帳號的 GitHub Pages 需要 Public；不用擔心金鑰，這裡面**沒有**你的 API Key！）。
4. 點擊 **Create repository**。

### 步驟 2：上傳這個資料夾裡的全部檔案
- **方式 A（最簡單，網頁直接拖曳上傳）**：
  1. 在新倉庫頁面點擊 **uploading an existing file**。
  2. 把 `github-pages/` 裡面的**全部檔案與資料夾**（`index.html`、`styles.css`、`app.js`、`.nojekyll`、`data/`、`cards/`）全選拖曳進去。
  3. 往下捲點擊綠色的 **Commit changes**。
- **方式 B（用終端機 Git 推送）**：
  ```powershell
  cd "C:\Users\ruby5\OneDrive\桌面\占卜網站\github-pages"
  git init
  git add .
  git commit -m "Deploy oracle fusion static site"
  git branch -M main
  git remote add origin https://github.com/你的帳號/oracle-fusion.git
  git push -u origin main
  ```

### 步驟 3：開啟 GitHub Pages
1. 進入倉庫上方的 **Settings** → 左側選單 **Pages**。
2. 在 **Build and deployment** → Source 選 **Deploy from a branch**。
3. Branch 選 **`main`**、資料夾選 **`/ (root)`**，點 **Save**。
4. 等待約 1～2 分鐘重新整理頁面，上方就會出現你的專屬網址：
   `https://你的帳號.github.io/oracle-fusion/`

### 第一次在手機／電腦打開時
1. 點右上角「**設定 API Key**」，貼上你的 `GEMINI_API_KEY` 並按「套用金鑰」。
2. 金鑰只會安全保存在你這台裝置的瀏覽器 `localStorage`（別人打開網址沒有你的金鑰，無法使用你的額度）。
3. 之後每次打開就能直接洗牌、切牌、跳去東港鎮海宮官網求籤，回來直接串流合參解讀！

> 之後若新增更多牌面圖片到 `cards/`，只要同步更新 `data/card_art_manifest.json` 並重新上傳即可立即顯示。
