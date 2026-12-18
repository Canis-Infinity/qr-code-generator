# QR Code Generator

純前端 QR Code 產生器。資料只存在瀏覽器狀態中，不上傳、不寫入後端，也不存資料。

## Tech Stack

- Next.js App Router
- Tailwind CSS v4
- shadcn/ui Base UI components
- Zod
- lucide-react
- qr-code-styling
- Prettier

## Features

- 支援網址、文字、Wi-Fi、Email QR Code
- 可加入說明文字並調整文字大小與顏色
- 可設定背景色、透明背景與前景漸層
- 可調整 QR dots、定位角、定位中心與整體外型
- 可上傳 png、jpg、svg Logo，或使用 lucide-react icon + keyword 搜尋
- 可設定邊框樣式與邊框顏色
- 可調整容錯率 L / M / Q / H
- 可下載 PNG、JPG、SVG、WEBP
- 內建 Empty、Skeleton、Toast、404、5XX、SEO metadata、robots、sitemap、manifest 與 OG 圖

## Development

```bash
npm install
npm run dev
```

預設開發網址：

```text
http://localhost:6010
```

## Docker Compose

和 `frontend` 一樣，可以直接用 Docker Compose 建置並啟動 production server：

```bash
docker compose up -d --build --force-recreate
```

啟動後開啟：

```text
http://localhost:6010
```

## Validation

```bash
npm run lint
npm run build
```


## Docker 映像更新

以 `docker compose build --pull --no-cache` 重新取得系統修補並建置，確認映像後執行 `docker compose up -d --no-build`。一般程式異動可使用 `docker compose up -d --build`。更新 Node.js 時同步核對 Dockerfile 的映像摘要。

正式容器由 Node.js 直接啟動，不含 npm、Corepack 與 Yarn。原有依賴及建置快取磁碟區不再掛載，不必刪除。Next.js 採用 standalone 輸出。只允許公開設定作為建置參數，不得傳入憑證。
