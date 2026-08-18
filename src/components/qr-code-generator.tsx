"use client";

import * as React from "react";
import {
  ArrowUp,
  BadgeInfo,
  BadgeCheck,
  Binary,
  BookOpen,
  BriefcaseBusiness,
  Circle,
  CircleOff,
  Coffee,
  Download,
  FileImage,
  Globe,
  Heart,
  ImageIcon,
  Link,
  Mail,
  MapPin,
  MessageCircle,
  Mic,
  Music,
  Phone,
  Play,
  QrCode,
  RotateCcw,
  ScanLine,
  ShieldCheck,
  Square,
  Star,
  Upload,
  Wifi,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type QRCodeStyling from "qr-code-styling";
import { z } from "zod";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ColorPicker,
  ColorPickerAlphaSlider,
  ColorPickerArea,
  ColorPickerContent,
  ColorPickerEyeDropper,
  ColorPickerFormatSelect,
  ColorPickerHueSlider,
  ColorPickerInput,
  ColorPickerSwatch,
  ColorPickerTrigger,
} from "@/components/ui/color-picker";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type ContentType = "url" | "text" | "wifi" | "email";
type DotType =
  "square" | "dots" | "rounded" | "classy" | "classy-rounded" | "extra-rounded";
type CornerSquareType = "square" | "dot" | "extra-rounded";
type CornerDotType = "square" | "dot";
type ErrorCorrection = "L" | "M" | "Q" | "H";
type DownloadType = "png" | "jpeg" | "svg" | "webp";
type FrameType =
  | "none"
  | "soft-card"
  | "ticket"
  | "device"
  | "badge"
  | "bracket"
  | "ribbon"
  | "stamp";
type LogoKey =
  | "none"
  | "globe"
  | "mail"
  | "wifi"
  | "image"
  | "map"
  | "music"
  | "mic"
  | "book"
  | "github"
  | "instagram"
  | "linkedin"
  | "youtube"
  | "heart"
  | "star"
  | "phone"
  | "message"
  | "briefcase";

const urlSchema = z.url("請確認內容格式");
const emailSchema = z.email("請確認內容格式");
const buyMeACoffeeUrl = "https://www.buymeacoffee.com/iistw22788";

const logoOptions: Array<{ key: LogoKey; keyword: string; icon: LucideIcon }> =
  [
    { key: "none", keyword: "none", icon: CircleOff },
    { key: "globe", keyword: "globe", icon: Globe },
    { key: "mail", keyword: "mail", icon: Mail },
    { key: "wifi", keyword: "wifi", icon: Wifi },
    { key: "image", keyword: "image", icon: ImageIcon },
    { key: "map", keyword: "map-pin", icon: MapPin },
    { key: "music", keyword: "music", icon: Music },
    { key: "mic", keyword: "mic", icon: Mic },
    { key: "book", keyword: "book-open", icon: BookOpen },
    { key: "github", keyword: "github", icon: BadgeCheck },
    { key: "instagram", keyword: "instagram", icon: ImageIcon },
    { key: "linkedin", keyword: "linkedin", icon: Link },
    { key: "youtube", keyword: "youtube", icon: Play },
    { key: "heart", keyword: "heart", icon: Heart },
    { key: "star", keyword: "star", icon: Star },
    { key: "phone", keyword: "phone", icon: Phone },
    { key: "message", keyword: "message", icon: MessageCircle },
    { key: "briefcase", keyword: "briefcase", icon: BriefcaseBusiness },
  ];

const dotOptions: Array<{ label: string; value: DotType; className: string }> =
  [
    { label: "Square", value: "square", className: "grid-dots-square" },
    { label: "Dots", value: "dots", className: "grid-dots-circle" },
    { label: "Rounded", value: "rounded", className: "grid-dots-rounded" },
    { label: "Classy", value: "classy", className: "grid-dots-classy" },
    {
      label: "Classy round",
      value: "classy-rounded",
      className: "grid-dots-classy-rounded",
    },
    {
      label: "Extra round",
      value: "extra-rounded",
      className: "grid-dots-extra",
    },
  ];

const cornerSquareOptions: Array<{ label: string; value: CornerSquareType }> = [
  { label: "Square", value: "square" },
  { label: "Dot", value: "dot" },
  { label: "Extra", value: "extra-rounded" },
];

const cornerDotOptions: Array<{ label: string; value: CornerDotType }> = [
  { label: "Square", value: "square" },
  { label: "Dot", value: "dot" },
];

const frameOptions: Array<{
  value: FrameType;
  title: string;
  description: string;
}> = [
  { value: "none", title: "無邊框", description: "只保留 QR Code 本體" },
  { value: "soft-card", title: "卡片", description: "圓角外框，適合通用下載" },
  { value: "ticket", title: "票券", description: "虛線圓角，適合活動或門票" },
  { value: "device", title: "裝置", description: "厚邊框，適合手機預覽感" },
  { value: "badge", title: "徽章", description: "圓形外框，適合社群圖示" },
  { value: "bracket", title: "括號", description: "輕量虛線，保留更多留白" },
  { value: "ribbon", title: "標籤", description: "底部加重，可搭配說明文字" },
  { value: "stamp", title: "印章", description: "點線外框，適合印刷風格" },
];

const errorCorrectionOptions: Array<{
  value: ErrorCorrection;
  title: string;
  description: string;
}> = [
  {
    value: "L",
    title: "L - 約 7%",
    description: "適合乾淨畫面與不放 Logo 的 QR Code。",
  },
  {
    value: "M",
    title: "M - 約 15%",
    description: "一般用途，檔案容量和容錯平衡。",
  },
  {
    value: "Q",
    title: "Q - 約 25%",
    description: "推薦。適合有外框、顏色或小 Logo。",
  },
  {
    value: "H",
    title: "H - 約 30%",
    description: "最高容錯，適合較大 Logo 或印刷情境。",
  },
];

const downloadOptions: Array<{
  value: DownloadType;
  title: string;
  description: string;
}> = [
  { value: "png", title: "PNG", description: "透明背景與一般使用首選" },
  { value: "jpeg", title: "JPEG", description: "適合白底圖片與文件" },
  { value: "svg", title: "SVG", description: "向量格式，適合再編輯" },
  { value: "webp", title: "WEBP", description: "檔案較小，適合網頁" },
];

function normalizeUrl(value: string) {
  if (!value.trim()) return "";
  if (/^https?:\/\//i.test(value)) return value.trim();
  return `https://${value.trim()}`;
}

function buildPayload(type: ContentType, state: FormState) {
  if (type === "url") return normalizeUrl(state.url);
  if (type === "text") return state.text.trim();
  if (type === "email") {
    const subject = encodeURIComponent(state.emailSubject.trim());
    const body = encodeURIComponent(state.emailBody.trim());
    return `mailto:${state.email.trim()}${subject || body ? `?subject=${subject}&body=${body}` : ""}`;
  }

  const encryption =
    state.wifiEncryption === "nopass" ? "nopass" : state.wifiEncryption;
  const hidden = state.wifiHidden ? "true" : "false";
  return `WIFI:T:${encryption};S:${state.wifiSsid.trim()};P:${state.wifiPassword};H:${hidden};;`;
}

function validatePayload(type: ContentType, state: FormState) {
  if (type === "url") return urlSchema.safeParse(normalizeUrl(state.url));
  if (type === "email") return emailSchema.safeParse(state.email.trim());
  if (type === "wifi")
    return z.string().min(1, "請完成必要內容").safeParse(state.wifiSsid.trim());
  return z.string().min(1, "請完成必要內容").safeParse(state.text.trim());
}

function escapeSvgText(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function blobToDataUrl(blob: Blob) {
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function sliderNumber(value: number | readonly number[]) {
  return Array.isArray(value) ? (value[0] ?? 0) : value;
}

type FormState = {
  url: string;
  text: string;
  wifiSsid: string;
  wifiPassword: string;
  wifiEncryption: "WPA" | "WEP" | "nopass";
  wifiHidden: boolean;
  email: string;
  emailSubject: string;
  emailBody: string;
};

const initialFormState: FormState = {
  url: "",
  text: "",
  wifiSsid: "",
  wifiPassword: "",
  wifiEncryption: "WPA",
  wifiHidden: false,
  email: "",
  emailSubject: "",
  emailBody: "",
};

const downloadUsageEndpoint = "/api/downloads";
const downloadUsageCountFormatter = new Intl.NumberFormat("en-US");

function hashString(value: string) {
  let hash = 2166136261;

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return (hash >>> 0).toString(36);
}

function parseDownloadUsageCount(result: unknown) {
  if (
    typeof result !== "object" ||
    result === null ||
    !("data" in result) ||
    typeof result.data !== "object" ||
    result.data === null ||
    !("count" in result.data) ||
    typeof result.data.count !== "number"
  ) {
    return null;
  }

  return result.data.count;
}

export function QrCodeGenerator() {
  const previewRef = React.useRef<HTMLDivElement>(null);
  const hiddenLogoRef = React.useRef<HTMLDivElement>(null);
  const qrRef = React.useRef<QRCodeStyling | null>(null);
  const [isReady, setIsReady] = React.useState(false);
  const [contentType, setContentType] = React.useState<ContentType>("url");
  const [form, setForm] = React.useState<FormState>(initialFormState);
  const [caption, setCaption] = React.useState("");
  const [captionSize, setCaptionSize] = React.useState(100);
  const [captionColorEnabled, setCaptionColorEnabled] = React.useState(false);
  const [captionColor, setCaptionColor] = React.useState("#111827");
  const [foreground, setForeground] = React.useState("#111827");
  const [background, setBackground] = React.useState("#ffffff");
  const [transparentBackground, setTransparentBackground] =
    React.useState(false);
  const [gradientEnabled, setGradientEnabled] = React.useState(false);
  const [gradientEnd, setGradientEnd] = React.useState("#0f766e");
  const [dotType, setDotType] = React.useState<DotType>("rounded");
  const [cornerSquare, setCornerSquare] =
    React.useState<CornerSquareType>("extra-rounded");
  const [cornerDot, setCornerDot] = React.useState<CornerDotType>("dot");
  const [shape, setShape] = React.useState<"square" | "circle">("square");
  const [logoKey, setLogoKey] = React.useState<LogoKey>("none");
  const [logoKeyword, setLogoKeyword] = React.useState("");
  const [logoDataUrl, setLogoDataUrl] = React.useState<string | null>(null);
  const [uploadedLogoName, setUploadedLogoName] = React.useState("");
  const [logoSize, setLogoSize] = React.useState(34);
  const [hideLogoBackground, setHideLogoBackground] = React.useState(true);
  const [frame, setFrame] = React.useState<FrameType>("none");
  const [frameColorEnabled, setFrameColorEnabled] = React.useState(false);
  const [frameColor, setFrameColor] = React.useState("#111827");
  const [errorCorrection, setErrorCorrection] =
    React.useState<ErrorCorrection>("Q");
  const [downloadType, setDownloadType] = React.useState<DownloadType>("png");
  const [downloadUsageCount, setDownloadUsageCount] = React.useState(0);
  const [showScrollToTop, setShowScrollToTop] = React.useState(false);

  const payloadResult = React.useMemo(
    () => validatePayload(contentType, form),
    [contentType, form],
  );
  const payload = React.useMemo(
    () => buildPayload(contentType, form),
    [contentType, form],
  );
  const selectedLogo =
    logoOptions.find((item) => item.key === logoKey) ?? logoOptions[0];
  const SelectedLogoIcon = selectedLogo.icon;
  const activeLogoData =
    logoDataUrl ?? (logoKey === "none" ? undefined : undefined);
  const downloadItemKey = React.useMemo(
    () =>
      hashString(
        JSON.stringify({
          contentType,
          payload,
          caption: caption.trim(),
          captionSize,
          captionColorEnabled,
          captionColor,
          foreground,
          background,
          transparentBackground,
          gradientEnabled,
          gradientEnd,
          dotType,
          cornerSquare,
          cornerDot,
          shape,
          logoKey,
          logo: activeLogoData ? hashString(activeLogoData) : null,
          logoSize,
          hideLogoBackground,
          frame,
          frameColorEnabled,
          frameColor,
          errorCorrection,
        }),
      ),
    [
      activeLogoData,
      background,
      caption,
      captionColor,
      captionColorEnabled,
      captionSize,
      contentType,
      cornerDot,
      cornerSquare,
      dotType,
      errorCorrection,
      foreground,
      frame,
      frameColor,
      frameColorEnabled,
      gradientEnabled,
      gradientEnd,
      hideLogoBackground,
      logoKey,
      logoSize,
      payload,
      shape,
      transparentBackground,
    ],
  );

  React.useEffect(() => {
    let cancelled = false;

    async function prepareQr() {
      const QRCodeStylingModule = await import("qr-code-styling");
      if (cancelled) return;

      qrRef.current = new QRCodeStylingModule.default({
        width: 280,
        height: 280,
        type: "svg",
        data: "https://iistw.com",
        margin: 10,
      });
      setIsReady(true);
    }

    prepareQr();

    return () => {
      cancelled = true;
    };
  }, []);

  React.useEffect(() => {
    const controller = new AbortController();

    async function loadDownloadUsageCount() {
      try {
        const response = await fetch(downloadUsageEndpoint, {
          signal: controller.signal,
        });
        if (!response.ok) return;

        const result: unknown = await response.json();
        const count = parseDownloadUsageCount(result);

        if (count !== null) setDownloadUsageCount(count);
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          console.error(error);
        }
      }
    }

    void loadDownloadUsageCount();

    return () => controller.abort();
  }, []);

  React.useEffect(() => {
    function updateScrollToTopVisibility() {
      setShowScrollToTop(window.scrollY > 480);
    }

    updateScrollToTopVisibility();
    window.addEventListener("scroll", updateScrollToTopVisibility, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", updateScrollToTopVisibility);
  }, []);

  React.useEffect(() => {
    if (!hiddenLogoRef.current || logoKey === "none" || logoDataUrl) return;
    const svg = hiddenLogoRef.current.querySelector("svg");
    if (!svg) return;
    const serialized = new XMLSerializer().serializeToString(svg);
    setLogoDataUrl(
      `data:image/svg+xml;charset=utf-8,${encodeURIComponent(serialized)}`,
    );
  }, [logoKey, logoDataUrl]);

  React.useEffect(() => {
    if (!qrRef.current || !previewRef.current || !payloadResult.success) return;

    previewRef.current.innerHTML = "";
    qrRef.current.update({
      data: payload,
      shape,
      qrOptions: {
        errorCorrectionLevel: errorCorrection,
      },
      image: activeLogoData,
      imageOptions: {
        imageSize: logoSize / 100,
        margin: 6,
        hideBackgroundDots: hideLogoBackground,
        crossOrigin: "anonymous",
      },
      dotsOptions: {
        type: dotType,
        color: foreground,
        gradient: gradientEnabled
          ? {
              type: "linear",
              rotation: Math.PI / 4,
              colorStops: [
                { offset: 0, color: foreground },
                { offset: 1, color: gradientEnd },
              ],
            }
          : undefined,
      },
      cornersSquareOptions: {
        type: cornerSquare,
        color: foreground,
      },
      cornersDotOptions: {
        type: cornerDot,
        color: foreground,
      },
      backgroundOptions: {
        color: transparentBackground ? "transparent" : background,
      },
    });
    qrRef.current.append(previewRef.current);
  }, [
    activeLogoData,
    background,
    cornerDot,
    cornerSquare,
    dotType,
    errorCorrection,
    foreground,
    gradientEnabled,
    gradientEnd,
    hideLogoBackground,
    logoSize,
    payload,
    payloadResult.success,
    shape,
    transparentBackground,
  ]);

  function setFormValue<Key extends keyof FormState>(
    key: Key,
    value: FormState[Key],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function recordDownloadUsage(itemKey: string) {
    try {
      const response = await fetch(downloadUsageEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemKey }),
      });
      if (!response.ok) return;

      const result: unknown = await response.json();
      const count = parseDownloadUsageCount(result);

      if (count !== null) setDownloadUsageCount(count);
    } catch (error) {
      console.error(error);
    }
  }

  function resetDesign() {
    setContentType("url");
    setForm(initialFormState);
    setCaption("");
    setCaptionSize(100);
    setCaptionColorEnabled(false);
    setCaptionColor("#111827");
    setForeground("#111827");
    setBackground("#ffffff");
    setTransparentBackground(false);
    setGradientEnabled(false);
    setGradientEnd("#0f766e");
    setDotType("rounded");
    setCornerSquare("extra-rounded");
    setCornerDot("dot");
    setShape("square");
    setLogoKey("none");
    setLogoDataUrl(null);
    setUploadedLogoName("");
    setLogoKeyword("");
    setLogoSize(34);
    setHideLogoBackground(true);
    setFrame("none");
    setFrameColorEnabled(false);
    setFrameColor("#111827");
    setErrorCorrection("Q");
    setDownloadType("png");
    toast.add({
      type: "info",
      title: "已重設",
      description: "內容與 QR Code 外觀設定已回到預設值。",
    });
  }

  async function onUploadLogo(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/svg+xml"].includes(file.type)) {
      toast.add({
        type: "error",
        title: "Logo 格式不支援",
        description: "請改用支援的圖片格式。",
      });
      return;
    }
    setLogoDataUrl(await blobToDataUrl(file));
    setUploadedLogoName(file.name);
    toast.add({
      type: "success",
      title: "Logo 已加入",
      description: "檔案只保留在目前瀏覽器，不會上傳或儲存。",
    });
  }

  async function buildComposedSvg() {
    if (!qrRef.current) throw new Error("QR Code 尚未準備好");
    const raw = await qrRef.current.getRawData("svg");
    if (!raw) throw new Error("無法產生 SVG");
    const qrDataUrl = await blobToDataUrl(
      raw instanceof Blob ? raw : new Blob([raw as unknown as BlobPart]),
    );
    const hasCaption = caption.trim().length > 0;
    const width = 360;
    const qrSize = 280;
    const padding = 40;
    const captionHeight = hasCaption ? 56 : 0;
    const height = padding * 2 + qrSize + captionHeight;
    const frameStroke = frameColorEnabled ? frameColor : foreground;
    const bg = transparentBackground ? "transparent" : background;
    const textColor = captionColorEnabled ? captionColor : foreground;
    const radius =
      frame === "none"
        ? 0
        : frame === "ticket"
          ? 28
          : frame === "device"
            ? 36
            : 18;
    const frameMarkup =
      frame === "none"
        ? ""
        : `<rect x="12" y="12" width="${width - 24}" height="${height - 24}" rx="${radius}" fill="${bg}" stroke="${frameStroke}" stroke-width="${frame === "device" ? 16 : 4}"/>`;

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%" fill="${transparentBackground ? "none" : bg}"/>
      ${frameMarkup}
      <image href="${qrDataUrl}" x="${(width - qrSize) / 2}" y="${padding}" width="${qrSize}" height="${qrSize}"/>
      ${
        hasCaption
          ? `<text x="${width / 2}" y="${padding + qrSize + 38}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.round(20 * (captionSize / 100))}" font-weight="700" fill="${textColor}">${escapeSvgText(caption.trim())}</text>`
          : ""
      }
    </svg>`;
  }

  async function downloadQr() {
    if (!payloadResult.success) {
      toast.add({
        type: "warning",
        title: "請先完成必要內容",
        description: "內容有效後就可以下載 QR Code。",
      });
      return;
    }

    try {
      const svg = await buildComposedSvg();
      const fileBase = `qr-code-${contentType}`;
      if (downloadType === "svg") {
        triggerDownload(
          new Blob([svg], { type: "image/svg+xml" }),
          `${fileBase}.svg`,
        );
      } else {
        const image = new Image();
        image.decoding = "async";
        const svgUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
        await new Promise<void>((resolve, reject) => {
          image.onload = () => resolve();
          image.onerror = reject;
          image.src = svgUrl;
        });
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Canvas 不可用");
        if (downloadType === "jpeg") {
          context.fillStyle = background;
          context.fillRect(0, 0, canvas.width, canvas.height);
        }
        context.drawImage(image, 0, 0);
        const mime =
          downloadType === "jpeg" ? "image/jpeg" : `image/${downloadType}`;
        const blob = await new Promise<Blob>((resolve, reject) =>
          canvas.toBlob(
            (value) => (value ? resolve(value) : reject(new Error("匯出失敗"))),
            mime,
            0.96,
          ),
        );
        triggerDownload(
          blob,
          `${fileBase}.${downloadType === "jpeg" ? "jpg" : downloadType}`,
        );
      }
      toast.add({
        type: "success",
        title: "下載已開始",
        description: `已輸出 ${downloadType.toUpperCase()} 檔案。`,
      });
      void recordDownloadUsage(downloadItemKey);
    } catch (error) {
      toast.add({
        type: "error",
        title: "下載失敗",
        description:
          error instanceof Error ? error.message : "請稍後再試一次。",
      });
    }
  }

  function triggerDownload(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8fafc_0%,#eef2f7_46%,#f8fafc_100%)] text-slate-950">
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_390px] lg:px-8">
        <section className="space-y-5">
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
            <Button variant="outline" onClick={resetDesign}>
              <RotateCcw />
              重設
            </Button>
          </div>

          <Tabs
            value={contentType}
            onValueChange={(value) => setContentType(value as ContentType)}
          >
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="url">
                <Globe />
                網址
              </TabsTrigger>
              <TabsTrigger value="text">
                <ScanLine />
                文字
              </TabsTrigger>
              <TabsTrigger value="wifi">
                <Wifi />
                Wi-Fi
              </TabsTrigger>
              <TabsTrigger value="email">
                <Mail />
                Email
              </TabsTrigger>
            </TabsList>
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="font-semibold">內容</CardTitle>
                <CardDescription>
                  這些資料只在目前頁面狀態中使用，不會上傳或儲存資料。
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TabsContent value="url" className="mt-0">
                  <Field>
                    <FieldLabel>網址</FieldLabel>
                    <InputGroup>
                      <InputGroupAddon>
                        <Globe />
                      </InputGroupAddon>
                      <InputGroupInput
                        value={form.url}
                        onChange={(event) =>
                          setFormValue("url", event.target.value)
                        }
                        placeholder="輸入網址"
                      />
                    </InputGroup>
                    <FieldDescription>
                      沒有輸入協定時會自動補上 https://。
                    </FieldDescription>
                  </Field>
                </TabsContent>
                <TabsContent value="text" className="mt-0">
                  <Field>
                    <FieldLabel>文字內容</FieldLabel>
                    <Textarea
                      value={form.text}
                      onChange={(event) =>
                        setFormValue("text", event.target.value)
                      }
                      rows={4}
                      placeholder="輸入文字"
                    />
                  </Field>
                </TabsContent>
                <TabsContent
                  value="wifi"
                  className="mt-0 grid gap-4 md:grid-cols-2"
                >
                  <Field>
                    <FieldLabel>Wi-Fi 名稱</FieldLabel>
                    <Input
                      value={form.wifiSsid}
                      onChange={(event) =>
                        setFormValue("wifiSsid", event.target.value)
                      }
                      placeholder="SSID"
                    />
                  </Field>
                  <Field>
                    <FieldLabel>密碼</FieldLabel>
                    <Input
                      value={form.wifiPassword}
                      onChange={(event) =>
                        setFormValue("wifiPassword", event.target.value)
                      }
                      placeholder="Password"
                      type="password"
                    />
                  </Field>
                  <Field>
                    <FieldLabel>加密方式</FieldLabel>
                    <Select
                      value={form.wifiEncryption}
                      onValueChange={(value) =>
                        setFormValue(
                          "wifiEncryption",
                          value as FormState["wifiEncryption"],
                        )
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="WPA">WPA/WPA2</SelectItem>
                        <SelectItem value="WEP">WEP</SelectItem>
                        <SelectItem value="nopass">無密碼</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                  <div className="flex items-end gap-3 rounded-lg border p-3">
                    <Switch
                      checked={form.wifiHidden}
                      onCheckedChange={(checked) =>
                        setFormValue("wifiHidden", checked)
                      }
                      id="wifi-hidden"
                    />
                    <Label htmlFor="wifi-hidden">隱藏網路</Label>
                  </div>
                </TabsContent>
                <TabsContent
                  value="email"
                  className="mt-0 grid gap-4 md:grid-cols-2"
                >
                  <Field className="md:col-span-2">
                    <FieldLabel>Email</FieldLabel>
                    <InputGroup>
                      <InputGroupAddon>
                        <Mail />
                      </InputGroupAddon>
                      <InputGroupInput
                        value={form.email}
                        onChange={(event) =>
                          setFormValue("email", event.target.value)
                        }
                        placeholder="hello@example.com"
                      />
                    </InputGroup>
                  </Field>
                  <Field>
                    <FieldLabel>主旨</FieldLabel>
                    <Input
                      value={form.emailSubject}
                      onChange={(event) =>
                        setFormValue("emailSubject", event.target.value)
                      }
                    />
                  </Field>
                  <Field>
                    <FieldLabel>內文</FieldLabel>
                    <Input
                      value={form.emailBody}
                      onChange={(event) =>
                        setFormValue("emailBody", event.target.value)
                      }
                    />
                  </Field>
                </TabsContent>
              </CardContent>
            </Card>
          </Tabs>

          <Accordion
            defaultValue={[
              "text",
              "color",
              "design",
              "error-correction",
              "logo",
              "frame",
            ]}
            className="gap-3"
            multiple
          >
            <AccordionItem
              value="text"
              className="rounded-lg border bg-white px-4"
            >
              <AccordionTrigger className="py-4 text-base font-semibold">
                說明文字
              </AccordionTrigger>
              <AccordionContent className="grid gap-4 p-1 md:grid-cols-[1fr_220px]">
                <Field>
                  <FieldLabel>顯示文字</FieldLabel>
                  <Input
                    value={caption}
                    onChange={(event) => setCaption(event.target.value)}
                    placeholder="選填"
                  />
                </Field>
                <Field>
                  <FieldLabel>文字大小：{captionSize}%</FieldLabel>
                  <Slider
                    value={captionSize}
                    min={60}
                    max={160}
                    step={5}
                    onValueChange={(value) =>
                      setCaptionSize(sliderNumber(value))
                    }
                  />
                </Field>
                <div className="flex items-center gap-3">
                  <Switch
                    checked={captionColorEnabled}
                    onCheckedChange={setCaptionColorEnabled}
                    id="caption-color"
                  />
                  <Label htmlFor="caption-color">自訂文字顏色</Label>
                  <ColorPickerFormField
                    label="文字顏色"
                    name="captionColor"
                    value={captionColor}
                    onChange={setCaptionColor}
                    disabled={!captionColorEnabled}
                  />
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="color"
              className="rounded-lg border bg-white px-4"
            >
              <AccordionTrigger className="py-4 text-base font-semibold">
                顏色與背景
              </AccordionTrigger>
              <AccordionContent className="grid gap-4 p-1 md:grid-cols-2">
                <ColorField
                  label="前景色"
                  name="foreground"
                  value={foreground}
                  onChange={setForeground}
                />
                <ColorField
                  label="背景色"
                  name="background"
                  value={background}
                  onChange={setBackground}
                  disabled={transparentBackground}
                />
                <div className="flex items-center gap-3">
                  <Switch
                    checked={transparentBackground}
                    onCheckedChange={setTransparentBackground}
                    id="transparent-bg"
                  />
                  <Label htmlFor="transparent-bg">透明背景</Label>
                </div>
                <div className="flex items-center gap-3">
                  <Switch
                    checked={gradientEnabled}
                    onCheckedChange={setGradientEnabled}
                    id="gradient"
                  />
                  <Label htmlFor="gradient">前景漸層</Label>
                  <ColorPickerFormField
                    label="漸層色"
                    name="gradientEnd"
                    value={gradientEnd}
                    onChange={setGradientEnd}
                    disabled={!gradientEnabled}
                  />
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="design"
              className="rounded-lg border bg-white px-4"
            >
              <AccordionTrigger className="py-4 text-base font-semibold">
                Shape
              </AccordionTrigger>
              <AccordionContent className="space-y-5 p-1">
                <PickerGrid title="模組樣式">
                  {dotOptions.map((item) => (
                    <ShapeButton
                      key={item.value}
                      active={dotType === item.value}
                      label={item.label}
                      onClick={() => setDotType(item.value)}
                    >
                      <span className={cn("shape-preview", item.className)} />
                    </ShapeButton>
                  ))}
                </PickerGrid>
                <PickerGrid title="標記邊框">
                  {cornerSquareOptions.map((item) => (
                    <ShapeButton
                      key={item.value}
                      active={cornerSquare === item.value}
                      label={item.label}
                      onClick={() => setCornerSquare(item.value)}
                    >
                      <CornerPreview type={item.value} />
                    </ShapeButton>
                  ))}
                </PickerGrid>
                <PickerGrid title="標記中心">
                  {cornerDotOptions.map((item) => (
                    <ShapeButton
                      key={item.value}
                      active={cornerDot === item.value}
                      label={item.label}
                      onClick={() => setCornerDot(item.value)}
                    >
                      {item.value === "dot" ? (
                        <Circle className="size-5 fill-current" />
                      ) : (
                        <Square className="size-5 fill-current" />
                      )}
                    </ShapeButton>
                  ))}
                </PickerGrid>
                <div className="grid gap-4 md:grid-cols-2">
                  <Field>
                    <FieldLabel>QR 外型</FieldLabel>
                    <ToggleGroup
                      value={[shape]}
                      onValueChange={(value) =>
                        value[0] && setShape(value[0] as "square" | "circle")
                      }
                      variant="outline"
                    >
                      <ToggleGroupItem value="square">
                        <Square />
                        方形
                      </ToggleGroupItem>
                      <ToggleGroupItem value="circle">
                        <Circle />
                        圓形
                      </ToggleGroupItem>
                    </ToggleGroup>
                  </Field>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="error-correction"
              className="rounded-lg border bg-white px-4"
            >
              <AccordionTrigger className="py-4 text-base font-semibold">
                容錯率
              </AccordionTrigger>
              <AccordionContent className="p-1">
                <RadioGroup
                  value={errorCorrection}
                  onValueChange={(value) =>
                    setErrorCorrection(value as ErrorCorrection)
                  }
                  className="grid gap-3 md:grid-cols-2"
                >
                  {errorCorrectionOptions.map((option) => (
                    <ChoiceCard
                      key={option.value}
                      value={option.value}
                      title={option.title}
                      description={option.description}
                      active={errorCorrection === option.value}
                    />
                  ))}
                </RadioGroup>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="logo"
              className="rounded-lg border bg-white px-4"
            >
              <AccordionTrigger className="py-4 text-base font-semibold">
                Logo
              </AccordionTrigger>
              <AccordionContent className="space-y-4 p-1">
                <div className="grid gap-3 md:grid-cols-[1fr_auto]">
                  <InputGroup>
                    <InputGroupAddon>
                      <Globe />
                    </InputGroupAddon>
                    <InputGroupInput
                      value={logoKeyword}
                      onChange={(event) => setLogoKeyword(event.target.value)}
                      placeholder="搜尋 icon keyword，例如 globe"
                    />
                  </InputGroup>
                  <Button
                    render={
                      <Label htmlFor="logo-upload" className="cursor-pointer" />
                    }
                  >
                    <Upload />
                    上傳 Logo
                  </Button>
                  <input
                    id="logo-upload"
                    className="sr-only"
                    type="file"
                    accept="image/png,image/jpeg,image/svg+xml"
                    onChange={onUploadLogo}
                  />
                </div>
                <LogoPreview
                  dataUrl={activeLogoData}
                  keyword={selectedLogo.keyword}
                  fileName={uploadedLogoName}
                  foreground={foreground}
                />
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                  {logoOptions
                    .filter((item) =>
                      item.keyword.includes(logoKeyword.toLowerCase().trim()),
                    )
                    .map((item) => {
                      const Icon = item.icon;
                      return (
                        <Button
                          key={item.key}
                          type="button"
                          variant={
                            !logoDataUrl && logoKey === item.key
                              ? "default"
                              : "outline"
                          }
                          className="h-11 justify-start gap-2"
                          onClick={() => {
                            setLogoKey(item.key);
                            setLogoDataUrl(null);
                            setUploadedLogoName("");
                          }}
                        >
                          <Icon />
                          <span className="truncate">{item.keyword}</span>
                        </Button>
                      );
                    })}
                </div>
                <div className="grid gap-4 md:grid-cols-[1fr_220px]">
                  <Field>
                    <FieldLabel>Logo 尺寸：{logoSize}%</FieldLabel>
                    <Slider
                      value={logoSize}
                      min={18}
                      max={55}
                      step={1}
                      onValueChange={(value) =>
                        setLogoSize(sliderNumber(value))
                      }
                    />
                  </Field>
                  <div className="flex items-center gap-3">
                    <Switch
                      checked={hideLogoBackground}
                      onCheckedChange={setHideLogoBackground}
                      id="hide-logo-dots"
                    />
                    <Label htmlFor="hide-logo-dots">移除 Logo 背後點位</Label>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="frame"
              className="rounded-lg border bg-white px-4"
            >
              <AccordionTrigger className="py-4 text-base font-semibold">
                邊框
              </AccordionTrigger>
              <AccordionContent className="space-y-4 p-1">
                <FieldSet>
                  <FieldLabel>外框樣式</FieldLabel>
                  <RadioGroup
                    value={frame}
                    onValueChange={(value) => setFrame(value as FrameType)}
                    className="grid gap-3 md:grid-cols-2"
                  >
                    {frameOptions.map((option) => (
                      <FrameChoiceCard
                        key={option.value}
                        value={option.value}
                        title={option.title}
                        description={option.description}
                        active={frame === option.value}
                      />
                    ))}
                  </RadioGroup>
                </FieldSet>
                <div className="flex items-center gap-3">
                  <Switch
                    checked={frameColorEnabled}
                    onCheckedChange={setFrameColorEnabled}
                    id="frame-color"
                  />
                  <Label htmlFor="frame-color">自訂邊框顏色</Label>
                  <ColorPickerFormField
                    label="邊框顏色"
                    name="frameColor"
                    value={frameColor}
                    onChange={setFrameColor}
                    disabled={!frameColorEnabled}
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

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
                    frameClass(frame),
                  )}
                  style={{
                    borderColor: frameColorEnabled ? frameColor : foreground,
                    backgroundColor: transparentBackground
                      ? "transparent"
                      : background,
                  }}
                >
                  {!isReady ? (
                    <div className="space-y-3">
                      <Skeleton className="size-[280px]" />
                      <Skeleton className="mx-auto h-5 w-24" />
                    </div>
                  ) : payloadResult.success ? (
                    <>
                      <div
                        ref={previewRef}
                        className="size-[280px] overflow-hidden"
                      />
                      {caption.trim() ? (
                        <div
                          className="max-w-[280px] text-center font-bold leading-tight break-words"
                          style={{
                            color: captionColorEnabled
                              ? captionColor
                              : foreground,
                            fontSize: `${20 * (captionSize / 100)}px`,
                          }}
                        >
                          {caption}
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
                  value={downloadType}
                  onValueChange={(value) =>
                    setDownloadType(value as DownloadType)
                  }
                  className="grid gap-3 sm:grid-cols-2"
                >
                  {downloadOptions.map((option) => (
                    <ChoiceCard
                      key={option.value}
                      value={option.value}
                      title={option.title}
                      description={option.description}
                      active={downloadType === option.value}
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
                下載 {downloadType.toUpperCase()}
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>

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
                <a
                  href={buyMeACoffeeUrl}
                  target="_blank"
                  rel="noreferrer"
                />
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
            <span>
              ・使用次數 {downloadUsageCountFormatter.format(downloadUsageCount)}
            </span>
          </div>
        </div>
      </footer>

      {showScrollToTop ? (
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
      ) : null}

      <div
        className="pointer-events-none fixed -left-[999px] -top-[999px]"
        ref={hiddenLogoRef}
        aria-hidden="true"
      >
        <SelectedLogoIcon color={foreground} size={96} strokeWidth={2.4} />
      </div>
    </main>
  );
}

function ColorField({
  label,
  name,
  value,
  onChange,
  disabled,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  return (
    <Field>
      <FieldLabel>{label}</FieldLabel>
      <div className="flex gap-2">
        <Input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
        />
        <ColorPickerFormField
          label={`${label}色彩選擇器`}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
        />
      </div>
    </Field>
  );
}

function ColorPickerFormField({
  label,
  name,
  value,
  onChange,
  disabled,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  return (
    <form
      className="flex items-center gap-2"
      onSubmit={(event) => event.preventDefault()}
    >
      <span className="sr-only">{label}</span>
      <ColorPicker
        name={name}
        value={value}
        onValueChange={onChange}
        disabled={disabled}
        defaultFormat="hex"
      >
        <ColorPickerTrigger
          aria-label={label}
          className="h-9 w-16 rounded-lg border bg-muted p-1"
        >
          <ColorPickerSwatch className="size-full rounded-md" />
        </ColorPickerTrigger>
        <ColorPickerContent align="end">
          <ColorPickerArea />
          <div className="grid gap-3">
            <ColorPickerHueSlider />
            <ColorPickerAlphaSlider />
          </div>
          <div className="flex gap-2">
            <ColorPickerEyeDropper />
            <ColorPickerFormatSelect className="w-24" />
            <ColorPickerInput className="flex-1" withoutAlpha />
          </div>
        </ColorPickerContent>
      </ColorPicker>
    </form>
  );
}

function ChoiceCard({
  value,
  title,
  description,
  active,
  icon: Icon,
}: {
  value: string;
  title: string;
  description: string;
  active: boolean;
  icon?: LucideIcon;
}) {
  return (
    <Label
      className={cn(
        "flex cursor-pointer items-start gap-3 rounded-lg border bg-white p-3 text-sm transition-colors hover:bg-muted/60",
        active && "border-primary bg-muted text-foreground",
      )}
    >
      <RadioGroupItem value={value} className="mt-0.5" />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex items-center gap-2 font-medium">
          {Icon ? <Icon className="size-4" /> : null}
          {title}
        </span>
        <span className="text-xs leading-relaxed text-muted-foreground">
          {description}
        </span>
      </span>
    </Label>
  );
}

function FrameChoiceCard({
  value,
  title,
  description,
  active,
}: {
  value: FrameType;
  title: string;
  description: string;
  active: boolean;
}) {
  return (
    <Label
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-lg border bg-white p-3 text-sm transition-colors hover:bg-muted/60",
        active && "border-primary bg-muted text-foreground",
      )}
    >
      <RadioGroupItem value={value} />
      <span className="flex size-12 shrink-0 items-center justify-center rounded-md border bg-white text-slate-950">
        {value === "none" ? (
          <CircleOff className="size-6" />
        ) : (
          <FramePreview frame={value} />
        )}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="font-medium">{title}</span>
        <span className="text-xs leading-relaxed text-muted-foreground">
          {description}
        </span>
      </span>
    </Label>
  );
}

function LogoPreview({
  dataUrl,
  keyword,
  fileName,
  foreground,
}: {
  dataUrl?: string | null;
  keyword: string;
  fileName: string;
  foreground: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border bg-muted/40 p-3">
      <div className="flex size-14 items-center justify-center rounded-lg border bg-white">
        {dataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={dataUrl}
            alt="Logo 預覽"
            className="max-h-10 max-w-10 object-contain"
          />
        ) : (
          <CircleOff className="size-6" style={{ color: foreground }} />
        )}
      </div>
      <div className="min-w-0 text-sm">
        <div className="font-medium">Logo 預覽</div>
        <div className="truncate text-muted-foreground">
          {dataUrl ? fileName || `lucide-react: ${keyword}` : "目前未使用 Logo"}
        </div>
      </div>
    </div>
  );
}

function PickerGrid({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <div className="text-sm font-medium">{title}</div>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
        {children}
      </div>
    </div>
  );
}

function ShapeButton({
  active,
  label,
  onClick,
  children,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant={active ? "default" : "outline"}
            className="h-14 px-2"
            onClick={onClick}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

function CornerPreview({ type }: { type: CornerSquareType }) {
  return (
    <span
      className={cn(
        "block size-7 border-4 border-current",
        type === "dot" && "rounded-full",
        type === "extra-rounded" && "rounded-lg",
      )}
    />
  );
}

function FramePreview({ frame }: { frame: FrameType }) {
  return (
    <span
      className={cn(
        "block size-8 border-2 border-current bg-white",
        frameClass(frame, true),
      )}
    />
  );
}

function frameClass(frame: FrameType, compact = false) {
  const width = compact ? "border-2" : "border-4";
  return cn(
    frame === "none" && "border-0",
    frame === "soft-card" && `${width} rounded-2xl`,
    frame === "ticket" && `${width} rounded-[2rem] border-dashed`,
    frame === "device" && "rounded-[2rem] border-[14px]",
    frame === "badge" && `${width} rounded-full`,
    frame === "bracket" && `${width} rounded-sm border-dashed`,
    frame === "ribbon" && `${width} rounded-lg border-b-[18px]`,
    frame === "stamp" && `${width} rounded-lg border-dotted`,
  );
}
