# 文燈 · WendengBon.github.io

文燈的 GitHub Pages 官方網站。以霓虹／網格／CRT 掃描線為視覺語言，包含首頁、書櫃、清單、編輯器、CAD 看圖器、浮光計時器與白板。

- 公開網址：<https://wendengbon.github.io/>
- 原始碼：<https://github.com/WendengBon/WendengBon.github.io>
- 程式碼授權：**AGPL-3.0-only**
- 視覺素材授權：**CC0-1.0**（原創背景）

---

## 頁面

| 頁面 | 公網連結 | 說明 |
|---|---|---|
| 首頁 | <https://wendengbon.github.io/> | 序章、關於、作品與連結 |
| 書櫃 | <https://wendengbon.github.io/bookshelf.html> | 本機藏書管理 |
| 清單 | <https://wendengbon.github.io/todo.html> | 待辦與專注計時 |
| 編輯器 | <https://wendengbon.github.io/editor.html> | 多分頁本機編輯器 |
| CAD 看圖器 | <https://wendengbon.github.io/cad.html> | 輕量繪圖與 SVG 匯出 |
| 浮光 | <https://wendengbon.github.io/light.html> | 專注計時器 |
| 白板 | <https://wendengbon.github.io/whiteboard.html> | 無限畫布、`.wdt` 存檔 |

---

## 技術架構

- 純靜態 HTML / CSS / JavaScript，**沒有建置步驟**。
- **沒有** `package.json`、lockfile、`node_modules` 或 vendor 目錄；沒有第三方執行期函式庫。
- 資料優先存在瀏覽器本機（`localStorage`），沒有帳號系統；除頁尾嵌入的 HitWebCounter 訪客計數器圖片外，沒有其他追蹤器或分析服務。
- 部署於 GitHub Pages，`main` 分支即發佈來源。
- 內部頁面、CSS、JS 與背景使用相對路徑；部署後會解析為 `https://wendengbon.github.io/...`。外部連結才使用絕對網址。

### 目錄

```text
.
├── index.html            首頁
├── bookshelf.html        書櫃
├── todo.html             清單
├── editor.html           編輯器
├── cad.html              CAD 看圖器
├── light.html            浮光計時器
├── whiteboard.html       白板
├── assets/
│   ├── cyber.css         共用主題
│   ├── cyber.js          共用 UI 工具
│   ├── wdt.js            .wdt 存檔格式
│   ├── bg-dark.svg       深色背景（CC0-1.0）
│   └── bg-light.svg      淺色背景（CC0-1.0）
├── LICENSE               AGPL-3.0 全文
├── NOTICE                著作權與第三方聲明
├── SBOM.md               依賴／授權清單與相容性矩陣
└── sbom.cdx.json         CycloneDX 1.5 SBOM
```

---

## 授權

### 程式碼

本專案程式碼以 **GNU Affero General Public License v3.0 only**（SPDX：`AGPL-3.0-only`）授權。

> 本專案明確採用 `AGPL-3.0-only`，**不授予「或任何後續版本」（or any later version）的升級選項**。

- 完整條款：[LICENSE](LICENSE)
- 著作權：Copyright (C) 2026 WendengBon
- 各 HTML / CSS / JS 檔案開頭均附 `SPDX-License-Identifier: AGPL-3.0-only`。
- 各頁頁尾提供「源碼」與「AGPL-3.0-only」連結。

### 視覺素材

兩張原創背景 `assets/bg-dark.svg` 與 `assets/bg-light.svg` 以 **CC0-1.0** 釋出，自願放棄著作權相關權利，屬於公有領域貢獻。

- 檔案內附 `SPDX-License-Identifier: CC0-1.0`。
- CC0 素材可與 AGPL 程式碼安全組合，不會被 AGPL 反向覆蓋。
- 本專案倉庫內**沒有**第三方圖片；唯一的第三方圖片請求是頁尾嵌入的 HitWebCounter 訪客計數器（外部服務，見下方「第三方素材與外部服務」）。

### 網路條款（AGPL §13 · Remote Network Interaction）

本站透過網路提供互動服務。依 AGPLv3 §13，修改版應向遠端使用者提供取得 Corresponding Source 的機會。本專案以公開 GitHub 倉庫作為源碼提供位置：

<https://github.com/WendengBon/WendengBon.github.io>

若部署的是修改版，請保持頁尾「源碼」連結可用，並確保公開源碼與實際部署版本一致。

---

## 第三方素材與外部服務

本專案倉庫內**不含第三方圖片檔**。頁面會向外部服務請求訪客計數器圖片：

- **HitWebCounter（訪客計數器）**：七個頁面頁尾各嵌入一個 `<img>`（`https://www.hitwebcounter.com/counter/counter.php?page=...`），用於統計各頁訪問次數。載入頁面時瀏覽器會向該服務發出請求，服務端可見請求 IP、User-Agent 等一般網頁請求資訊。圖片不隨本倉庫散布，其著作權與服務條款屬 HitWebCounter 所有。
  - 頁面 ID：`index` 21532285（style 0001）；`light` 21532290、`editor` 21532289、`whiteboard` 21532291、`cad` 21532292、`bookshelf` 21532293、`todo` 21532294（style 0024）。
- 背景：`assets/bg-dark.svg`、`assets/bg-light.svg`，本專案原創，CC0-1.0。
- 字型與 Emoji：僅使用使用者作業系統提供的字型與 Emoji，沒有散布字型檔。
- 其他外部連結：WordPress、GitHub、Bilibili、小紅書、微信、百度網盤等連結由各自權利人營運，依其條款使用。

完整聲明見 [NOTICE](NOTICE)。

---

## 依賴與授權合規（SBOM）

本專案已完成一次依賴盤點，結論：

- 第三方**程式碼**依賴：**0**（沒有 npm／pnpm／bundler 依賴）。
- 傳遞依賴：**0**（沒有依賴樹，因此不存在深層 AGPL/GPL 傳遞依賴）。
- 隨倉庫散布的第三方函式庫：**0**。
- 發現在程式碼層的授權衝突：**0**（沒有 GPLv2、沒有專有程式碼被併入）。
- 倉庫內第三方圖片：**0**；外部嵌入圖片：**1 個外部服務**（HitWebCounter 計數器，7 個頁面各一，不隨倉庫散布）。
- 原創 CC0 視覺素材：2 個 SVG。

完整清單、SPDX 標識、相容性矩陣與處置方式見 **[SBOM.md](SBOM.md)**；機器可讀版本見 **[sbom.cdx.json](sbom.cdx.json)**。

### 聲明保留

目前沒有 MIT／Apache-2.0／BSD 等第三方程式碼，因此沒有需要保留的第三方程式碼聲明。若未來引入此類程式碼，必須在 `NOTICE` 保留其著作權與完整授權文字；AGPL 不會免除這項下游義務。

### 未來新增依賴時

1. 展開完整依賴樹（含多層傳遞依賴）。
2. 逐項標記 SPDX ID。
3. 用 `SBOM.md` 的相容性矩陣篩查。
4. 對 GPLv2 等不相容項採替換、隔離架構評審或取得額外授權，而不是直接貼 AGPL 標籤。
5. 更新 `SBOM.md` 與 `sbom.cdx.json`。

---

## 開發與部署

本專案沒有建置流程。維護者手動提交至 `main` 後，GitHub Pages 會自動發佈。

提交時請確認 `assets/` 一併納入版本控制。若缺少 `assets/cyber.css`，所有子頁面會失去共用樣式（面板、按鈕、背景都會異常）。

本機預覽只需在倉庫根目錄啟動任何靜態伺服器，例如：

```bash
python -m http.server 8000
```

然後開啟 <http://127.0.0.1:8000/>。內部頁面、CSS、JS 與背景皆為相對路徑，會載入目前工作區的版本，不會依賴已部署的線上資產。

### `.wdt` 格式

白板存檔是 UTF-8 純文字：

```text
WENDENG-WHITEBOARD/1
{
  "app": "文燈白板",
  "format": "wdt",
  "version": 1,
  "savedAt": "2026-12-05T13:00:00.000Z",
  "background": "#0d1119",
  "objects": [ ... ]
}
```

第一行是固定標頭，第二行起為 JSON。格式實作與清洗邏輯在 [`assets/wdt.js`](assets/wdt.js)。

---

## 致謝

視覺靈感來自霓虹網格與 CRT 終端；目前版本的所有背景均為本專案原創並以 CC0 釋出。其餘程式碼與設計為本專案原創。

---

Copyright (C) 2026 WendengBon · AGPL-3.0-only
