"use client";

import { RotateCcw } from "lucide-react";

import "./globals.css";

export default function GlobalError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <html lang="zh-Hant-TW">
      <body>
        <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
          <div className="max-w-md rounded-lg border border-white/15 bg-white/10 p-8 text-center shadow-2xl">
            <p className="text-sm text-white/60">5XX</p>
            <h1 className="mt-2 text-2xl font-semibold">頁面載入失敗</h1>
            <p className="mt-3 text-sm text-white/70">
              請重試一次，已輸入的資料不會被送到資料庫。
            </p>
            <button
              className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-medium text-slate-950"
              onClick={() => retry()}
            >
              <RotateCcw className="size-4" />
              再試一次
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
