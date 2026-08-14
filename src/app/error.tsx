"use client";

import { useEffect } from "react";
import { RotateCcw, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-lg">
        <CardContent className="flex flex-col items-center gap-5 p-8 text-center">
          <div className="flex size-14 items-center justify-center rounded-lg bg-red-50 text-red-600">
            <TriangleAlert className="size-7" />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">5XX</p>
            <h1 className="text-2xl font-semibold">產生器暫時卡住了</h1>
            <p className="text-sm text-muted-foreground">
              這通常是瀏覽器端渲染或圖片合成遇到問題，可以直接重試。
            </p>
          </div>
          <Button onClick={() => retry()}>
            <RotateCcw />
            再試一次
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
