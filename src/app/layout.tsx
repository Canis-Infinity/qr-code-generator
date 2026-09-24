import { ServiceWorkerRegistration } from "@/components/service-worker-registration";
import type { Metadata, Viewport } from "next";
import { Geist_Mono, Noto_Sans_TC } from "next/font/google";

import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";

import "./globals.css";

const notoSansTc = Noto_Sans_TC({
  variable: "--font-noto-sans-tc",
  weight: ["400", "500", "600", "700"],
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://qrcg.iistw.com";
const siteName = "QR Code 產生器";
const ogImageWidth = 1672;
const ogImageHeight = 941;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description:
    "純前端 QR Code 產生器，支援網址、文字、Wi-Fi、Email、Logo、背景、Shape、邊框、容錯率與 PNG/JPG/SVG/WEBP 下載。",
  keywords: [
    "QR Code Generator",
    "QR Code 產生器",
    "純前端工具",
    "Wi-Fi QR Code",
    "SVG QR Code",
  ],
  authors: [{ name: "Canis" }],
  creator: "Canis",
  publisher: "Canis",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "zh_TW",
    url: siteUrl,
    siteName,
    title: siteName,
    description:
      "不存資料、不碰 DB，直接在瀏覽器產生可自訂 Logo、背景、Shape、外框與容錯率的 QR Code。",
    images: [
      {
        url: "/og.png",
        width: ogImageWidth,
        height: ogImageHeight,
        type: "image/png",
        alt: siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: "純前端 QR Code 產生器，支援多格式下載與完整視覺自訂。",
    images: [
      {
        url: "/og.png",
        width: ogImageWidth,
        height: ogImageHeight,
        alt: siteName,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8fafc",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant-TW"
      className={`${geistMono.variable} ${notoSansTc.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ServiceWorkerRegistration />
        <Toaster>
          <TooltipProvider>{children}</TooltipProvider>
        </Toaster>
      </body>
    </html>
  );
}
