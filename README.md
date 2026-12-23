# OpenParts Inventory

A lightweight, browser-local electronic component inventory and lookup tool for workshops, electronics classrooms, and makerspaces. No account, database, network API, or subscription is required to run it.

## 功能

- 依零件名稱、類別、儲位、規格與阻值搜尋；支援中文歐姆及等價阻值。
- 四色環與五色環電阻計算，可直接查詢換算後阻值。
- CSV 匯入、匯出及重設；匯入資料只存在目前分頁的記憶體。
- 深淺色主題、響應式介面，手機與桌面均可開啟。
- 附合成範例資料（DEMO），不包含真實機構的庫存。

目前為 0.1.0 預覽版。未接入 AI 影像辨識，也不提供多人同步或線上共享庫存；此獨立版本並不是任何現有學校網站的同步備份。

## 開始使用

需要 Python 3（本地靜態伺服器）；執行命令後在同一台電腦開啟 `http://127.0.0.1:8000`。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

可直接下載 `examples/demo.csv` 作為欄位格式範本。CSV 必須是 UTF-8，具有 `location,name,category,value,rating,quantity,notes` 欄位，最多 10,000 筆、2 MB。位置、名稱、類別不得留空；數量可空白或非負整數。匯出時常見公式起始符會加上單引號，避免開成試算表時執行公式。匯入內容不會自動上傳、保存或分享，但仍應使用自己的受控電腦。

## Tests

Node.js 20+ is required. No npm install is needed.

```sh
npm test
```

The GitHub Actions workflow also runs an optional, test-only Chromium browser suite using Playwright. It starts a loopback-only Python static server in the runner and checks desktop, mobile, CSV import/export, and the handling of untrusted text. No runtime package or external API is required. To reproduce it on a system with Python 3 and Node.js:

```sh
npm install --no-save --package-lock=false @playwright/test@1.56.1
npx playwright install chromium
npx playwright test
```

The included Playwright config calls `python3`; on Windows use a Python 3 alias or adjust the local command as needed.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and [ROADMAP.md](ROADMAP.md). Please do not include actual institutional inventory, student information, passwords, tokens, or screenshots containing personal information when reporting a bug.

## License

MIT (see [LICENSE](LICENSE)). The maintainer has selected the MIT license for this independent implementation. Version 0.1.0 is the first public preview; it is not a production inventory service.
