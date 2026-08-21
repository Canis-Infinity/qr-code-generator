"use client";

import type * as React from "react";
import { BadgeInfo, Download, FileImage, QrCode } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { FieldLabel, FieldSet } from "@/components/ui/field";
import { RadioGroup } from "@/components/ui/radio-group";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

import { downloadOptions } from "./config";
import { frameClass } from "./frame";
import { ChoiceCard } from "./shared-controls";
import type { DownloadType, QrDesignState } from "./types";

export function PreviewPanel({
  design,
  downloadQr,
  isReady,
  payloadResult,
  previewRef,
  setDesignValue,
}: {
  design: QrDesignState;
  downloadQr: () => void;
  isReady: boolean;
  payloadResult: { success: boolean };
  previewRef: React.RefObject<HTMLDivElement | null>;
  setDesignValue: <Key extends keyof QrDesignState>(
    key: Key,
    value: QrDesignState[Key],
  ) => void;
}) {
  return (
    <aside className="lg:sticky lg:top-6 lg:h-fit">
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-semibold">
            <QrCode />
            預覽
          </CardTitle>
          <CardDescription>
            預覽與下載會保留背景、邊框、Logo 與說明文字。
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border bg-[linear-gradient(45deg,#f1f5f9_25%,transparent_25%),linear-gradient(-45deg,#f1f5f9_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f1f5f9_75%),linear-gradient(-45deg,transparent_75%,#f1f5f9_75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0] p-5">
            <div
              className={cn(
                "mx-auto flex w-fit flex-col items-center gap-3 bg-white p-5 shadow-sm",
                frameClass(design.frame),
              )}
              style={{
                borderColor: design.frameColorEnabled
                  ? design.frameColor
                  : design.foreground,
                backgroundColor: design.transparentBackground
                  ? "transparent"
                  : design.background,
              }}
            >
              {!isReady ? (
                <div className="space-y-3">
                  <Skeleton className="size-[280px]" />
                  <Skeleton className="mx-auto h-5 w-24" />
                </div>
              ) : payloadResult.success ? (
                <>
                  <div ref={previewRef} className="size-[280px] overflow-hidden" />
                  {design.caption.trim() ? (
                    <div
                      className="max-w-[280px] text-center font-bold leading-tight break-words"
                      style={{
                        color: design.captionColorEnabled
                          ? design.captionColor
                          : design.foreground,
                        fontSize: `${20 * (design.captionSize / 100)}px`,
                      }}
                    >
                      {design.caption}
                    </div>
                  ) : null}
                </>
              ) : (
                <Empty className="h-[360px] border">
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <BadgeInfo />
                    </EmptyMedia>
                    <EmptyTitle>等待有效內容</EmptyTitle>
                    <EmptyDescription>
                      完成必要內容後，QR Code 會出現在這裡。
                    </EmptyDescription>
                  </EmptyHeader>
                </Empty>
              )}
            </div>
          </div>
          <FieldSet>
            <FieldLabel>下載格式</FieldLabel>
            <RadioGroup
              value={design.downloadType}
              onValueChange={(value) =>
                setDesignValue("downloadType", value as DownloadType)
              }
              className="grid gap-3 sm:grid-cols-2"
            >
              {downloadOptions.map((option) => (
                <ChoiceCard
                  key={option.value}
                  value={option.value}
                  title={option.title}
                  description={option.description}
                  active={design.downloadType === option.value}
                  icon={FileImage}
                />
              ))}
            </RadioGroup>
          </FieldSet>
          <Button
            className="w-full"
            size="lg"
            onClick={downloadQr}
            disabled={!isReady || !payloadResult.success}
          >
            <Download />
            下載 {design.downloadType.toUpperCase()}
          </Button>
        </CardContent>
      </Card>
    </aside>
  );
}
