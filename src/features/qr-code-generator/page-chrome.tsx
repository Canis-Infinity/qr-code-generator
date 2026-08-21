"use client";

import type * as React from "react";
import { ArrowUp, Binary, Coffee, RotateCcw, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

import { buyMeACoffeeUrl, downloadUsageCountFormatter } from "./config";

export function GeneratorHeader({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border bg-white/85 p-5 shadow-sm backdrop-blur md:flex-row md:items-center md:justify-between">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <ShieldCheck className="size-3.5" />
            純前端
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Binary className="size-3.5" />
            不存資料
          </Badge>
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
            QR Code 產生器
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            產生網址、文字、Wi-Fi、Email QR Code，支援
            Logo、背景、外框、容錯率與多格式下載。
          </p>
        </div>
      </div>
      <Button variant="outline" onClick={onReset}>
        <RotateCcw />
        重設
      </Button>
    </div>
  );
}

export function GeneratorFooter({ usageCount }: { usageCount: number }) {
  return (
    <footer className="mx-auto w-full max-w-7xl px-4 pb-8 lg:px-8">
      <div className="border-t border-slate-300/80 py-6">
        <section
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          aria-labelledby="support-title"
        >
          <div>
            <h2 id="support-title" className="font-semibold text-foreground">
              支持這個工具
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              覺得 QR Code 產生器實用，可以請我喝杯咖啡。
            </p>
          </div>
          <Button
            render={
              <a href={buyMeACoffeeUrl} target="_blank" rel="noreferrer" />
            }
            className="w-fit bg-[#BD5FFF] text-white hover:bg-[#a94fed]"
          >
            <Coffee />
            Buy Me a Coffee
          </Button>
        </section>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-1 border-t border-slate-200 pt-4 text-sm text-muted-foreground">
          <span>© 2026</span>
          <a
            href="https://iistw.com"
            target="_blank"
            rel="noreferrer"
            className="underline-offset-4 hover:text-foreground hover:underline"
          >
            Infinity 資訊
          </a>
          <span>・使用次數 {downloadUsageCountFormatter.format(usageCount)}</span>
        </div>
      </div>
    </footer>
  );
}

export function ScrollToTopButton({ show }: { show: boolean }) {
  if (!show) return null;

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            size="icon-lg"
            variant="outline"
            className="fixed right-4 bottom-4 z-50 bg-white shadow-md sm:right-6 sm:bottom-6"
            aria-label="回到頁面頂端"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          />
        }
      >
        <ArrowUp />
      </TooltipTrigger>
      <TooltipContent side="left">回到頂端</TooltipContent>
    </Tooltip>
  );
}

export function HiddenLogoSprite({
  children,
  hiddenLogoRef,
}: {
  children: React.ReactNode;
  hiddenLogoRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      className="pointer-events-none fixed -left-[999px] -top-[999px]"
      ref={hiddenLogoRef}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}
