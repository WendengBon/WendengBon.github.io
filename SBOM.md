# SBOM · 依賴與授權清單

- **專案**：文燈 · WendengBon.github.io
- **版本日期**：2026-12-17
- **掃描範圍**：倉庫內全部 HTML / CSS / JS / SVG、外部服務連結
- **程式碼授權**：AGPL-3.0-only（SPDX）
- **視覺素材授權**：CC0-1.0（原創背景）
- **對應機器可讀清單**：[`sbom.cdx.json`](sbom.cdx.json)（CycloneDX 1.5）
- **聲明**：本文件是工程盤點與相容性篩查紀錄，不構成法律意見。對外散佈或商用前，請諮詢合格法律專業人士。

---

## 1. 結論摘要

| 項目 | 數量 |
|---|---|
| 執行期第三方程式碼依賴 | **0** |
| 建置期依賴（npm / pnpm / bundler） | **0** |
| 隨倉庫散布的第三方函式庫 | **0** |
| 傳遞依賴（含多層） | **0** |
| 本專案自有原始碼 | 7 個 HTML、3 個 CSS/JS 模組 |
| 本專案原創視覺素材（CC0-1.0） | 2 個 SVG |
| 倉庫內第三方圖片／熱鏈素材 | **0** |
| 外部嵌入圖片（HitWebCounter 計數器） | **1 個外部服務**（7 頁各一，未隨倉庫散布） |
| 發現的程式碼授權衝突 | **0** |

本專案是沒有建置步驟的靜態網站：沒有 `package.json`、lockfile、`node_modules`、vendor 目錄或第三方 JS/CSS。因此不存在「四層深 AGPL 依賴」這類傳遞依賴問題；若未來引入套件，必須把完整依賴樹重新納入本清單。

---

## 2. 依賴與資源清單

### 2.1 本專案程式碼（AGPL-3.0-only）

| 元件 | 類型 | 授權（SPDX） | 散布 | 備註 |
|---|---|---|---|---|
| `index.html` | 頁面 | `AGPL-3.0-only` | 是 | 首頁 |
| `bookshelf.html` | 頁面 | `AGPL-3.0-only` | 是 | 書櫃 |
| `todo.html` | 頁面 | `AGPL-3.0-only` | 是 | 清單 |
| `editor.html` | 頁面 | `AGPL-3.0-only` | 是 | 編輯器 |
| `cad.html` | 頁面 | `AGPL-3.0-only` | 是 | CAD 看圖器 |
| `light.html` | 頁面 | `AGPL-3.0-only` | 是 | 浮光計時器 |
| `whiteboard.html` | 頁面 | `AGPL-3.0-only` | 是 | 白板 |
| `assets/cyber.css` | 樣式 | `AGPL-3.0-only` | 是 | 共用主題 |
| `assets/cyber.js` | 指令碼 | `AGPL-3.0-only` | 是 | 共用 UI 工具 |
| `assets/wdt.js` | 指令碼 | `AGPL-3.0-only` | 是 | `.wdt` 格式模組 |

### 2.2 視覺素材（CC0-1.0）

| 元件 | 類型 | 授權（SPDX） | 散布 | 備註 |
|---|---|---|---|---|
| `assets/bg-dark.svg` | 背景 | `CC0-1.0` | 是 | 深色霓虹網格背景，原創 |
| `assets/bg-light.svg` | 背景 | `CC0-1.0` | 是 | 淺色柔光背景，原創 |

兩個 SVG 均為本專案原創，並在檔案內以 SPDX header 標記 `CC0-1.0`，自願放棄著作權相關權利，屬於公有領域貢獻。CC0 與 AGPL 程式碼可安全組合；素材不會被 AGPL 的 copyleft 反向覆蓋。

### 2.3 外部資源與服務

| 資源 | 類型 | 授權標識 | 散布狀態 | 備註 |
|---|---|---|---|---|
| 系統字型與 Emoji | 字型/字形 | `LicenseRef-System-Assets` | 不散布 | 由使用者作業系統提供 |
| HitWebCounter 訪客計數器 | 外部服務／嵌入圖片 | `NOASSERTION` | 外部請求（不隨倉庫散布） | 7 頁頁尾各一 `<img>`；page 21532285/21532290/21532289/21532291/21532292/21532293/21532294 |
| WordPress / GitHub / Bilibili / 小紅書 / 微信 / 百度網盤 | 外部服務與連結 | `NOASSERTION` | 僅連結 | 各自條款約束，不屬於本專案 |

### 2.4 掃描方法

1. 列出倉庫所有 HTML / CSS / JS / SVG 檔案。
2. 抽取全部 `href`、`src`、`window.open` 與 CSS `url()`。
3. 確認沒有 `package.json`、`package-lock.json`、`pnpm-lock.yaml`、`yarn.lock`、`node_modules/`、`vendor/`。
4. 逐檔確認內嵌程式碼為本專案自寫，沒有複製第三方函式庫。
5. 確認除頁尾嵌入的 HitWebCounter 計數器圖片外，沒有其他第三方圖片或熱鏈素材。
6. 產出 CycloneDX JSON。

---

## 3. 授權相容性矩陣（以 AGPL-3.0-only 為基準）

| 上游授權（SPDX） | 與 AGPL-3.0-only 組合 | 保留義務 | 本專案是否使用 |
|---|---|---|---|
| `AGPL-3.0-only` | ✅ 相同 | 保留著作權與授權聲明 | 是（程式碼） |
| `AGPL-3.0-or-later` | ✅ 可選取 v3 併入（本專案為 only） | 保留聲明 | 否 |
| `MIT` | ✅ 可併入 AGPL 作品 | 保留著作權與 MIT 全文 | 否 |
| `BSD-2-Clause` / `BSD-3-Clause` | ✅ 可併入 | 保留著作權、條款與免責聲明 | 否 |
| `ISC` | ✅ 可併入 | 保留著作權與授權全文 | 否 |
| `Apache-2.0` | ✅ 與 GPLv3/AGPLv3 相容 | 保留 NOTICE、專利與變更聲明 | 否 |
| `MPL-2.0` | ⚠️ 檔案級 copyleft | MPL 檔案需繼續以 MPL 提供 | 否 |
| `LGPL-2.1` / `LGPL-3.0` | ⚠️ 需動態連結／隔離評審 | 保留聲明、允許替換 | 否 |
| `GPL-2.0-only` | ❌ 與 AGPLv3 不相容 | — | 否 |
| `GPL-3.0-only` | ⚠️ 可依 AGPLv3 §13 組合，需個案評審 | 保留雙方聲明 | 否 |
| `CC0-1.0` | ✅ 可併入／可聚合 | 無強制保留（仍建議註明） | 是（背景 SVG） |
| `CC-BY-4.0` | ✅ 內容類可用（非程式碼） | 姓名標示 | 否 |
| `CC-BY-SA-4.0` | ⚠️ 內容 copyleft，需評審 | 姓名標示、相同方式分享 | 否 |
| `CC-BY-NC-*` | ❌ 非自由授權，不適合作為 AGPL 程式碼 | — | 否 |
| `LicenseRef-Proprietary-*` | ❌ 不可併入 AGPL 授權範圍 | 依權利人條款 | 否 |
| `NOASSERTION` | — 外部服務 | 依各服務條款 | 是（連結與 HitWebCounter 嵌入圖片） |

**結論**：目前沒有 GPLv2、專有程式碼、第三方函式庫或第三方圖片被併入；HitWebCounter 計數器僅以外部圖片嵌入，未併入本專案。因此沒有需要「隔離架構」或「額外授權」的衝突。

---

## 4. 衝突項與處置

### 4.1 已移除的第三方素材

前一版曾熱鏈 CD Projekt Red 的官方壁紙，並在書櫃示範資料引用 Google Books 封面。這兩類素材都已移除：

- 壁紙已替換為本專案原創的 `assets/bg-dark.svg` 與 `assets/bg-light.svg`（CC0-1.0）。
- 書櫃示範資料已改為內建 📖 佔位圖，不再引用第三方封面。
- 目前倉庫內沒有第三方圖片檔；頁尾嵌入的 HitWebCounter 計數器圖片屬於外部服務，未隨倉庫散布。

這樣做是為了避免「用 AGPL 標籤蓋住第三方版權素材」：AGPL 只覆蓋本專案程式碼，不能讓別人的圖片變成自由素材。

### 4.2 深層傳遞依賴

- 目前沒有套件管理器依賴，因此沒有傳遞依賴。
- 未來若加入任何套件，必須：
  - 用 `npm ls --all` / `pnpm list --depth Infinity` 展開完整依賴樹；
  - 對每個節點標記 SPDX ID；
  - 特別檢查深層 AGPL/GPL 依賴（網路條款與 copyleft 效果不因層級而減弱）；
  - 更新 `SBOM.md` 與 `sbom.cdx.json`。

---

## 5. 聲明保留義務

- 目前沒有 MIT / Apache-2.0 / BSD 等第三方程式碼，因此沒有需要保留的第三方程式碼聲明。
- 若未來加入此類程式碼：
  - 在 `NOTICE` 保留其著作權聲明與完整授權文字；
  - 在檔案內保留 SPDX header；
  - 不可用「整包 AGPL」為理由刪除上游聲明。
- 本專案自有檔案的 SPDX header 已標記：
  - 程式碼：`AGPL-3.0-only`
  - 背景 SVG：`CC0-1.0`

---

## 6. AGPL §13 網路條款

本站是透過網路互動的靜態應用。AGPLv3 §13 要求修改版向遠端使用者提供 Corresponding Source 的機會。本專案的作法：

- 原始碼公開於 <https://github.com/WendengBon/WendengBon.github.io>；
- 各頁頁尾提供「源碼」與「AGPL-3.0-only」連結；
- `README.md` 與 `NOTICE` 均標示來源與授權。

若部署的是修改版，請保持上述來源連結可用，並確認公開的原始碼與實際部署版本一致。

---

## 7. 重新產生方式

```text
1. 掃描 href / src / window.open / CSS url()
2. 確認有無 package.json、lockfile、node_modules、vendor
3. 對每個第三方元件標記 SPDX ID
4. 更新 SBOM.md 與 sbom.cdx.json
5. 若新增相依，執行完整依賴樹展開與授權掃描
```
