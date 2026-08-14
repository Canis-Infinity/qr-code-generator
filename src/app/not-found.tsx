import Link from "next/link";
import { ArrowLeft, QrCode } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-lg">
        <CardContent className="flex flex-col items-center gap-5 p-8 text-center">
          <div className="flex size-14 items-center justify-center rounded-lg bg-slate-950 text-white">
            <QrCode className="size-7" />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">404</p>
            <h1 className="text-2xl font-semibold">這個 QR 頁面不存在</h1>
            <p className="text-sm text-muted-foreground">
              可能是網址打錯，或這裡本來就沒有任何可儲存的資料。
            </p>
          </div>
          <Button render={<Link href="/" />}>
            <ArrowLeft />
            回到產生器
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
