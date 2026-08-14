import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://qr-code-generator.iistw.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "QR Code Generator",
  title: {
    default: "QR Code Generator | 純前端 QR Code 產生器",
    template: "%s | QR Code Generator",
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
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "zh_TW",
    url: "/",
    siteName: "QR Code Generator",
    title: "QR Code Generator | 純前端 QR Code 產生器",
    description:
      "不存資料、不碰 DB，直接在瀏覽器產生可自訂 Logo、背景、Shape、外框與容錯率的 QR Code。",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1280,
        height: 720,
        alt: "QR Code Generator preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QR Code Generator",
    description: "純前端 QR Code 產生器，支援多格式下載與完整視覺自訂。",
    images: ["/opengraph-image.png"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Toaster>
          <TooltipProvider>{children}</TooltipProvider>
        </Toaster>
      </body>
    </html>
  );
}
