import {
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  CircleOff,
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
  Star,
  Wifi,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type {
  CornerDotType,
  CornerSquareType,
  DotType,
  DownloadType,
  ErrorCorrection,
  FormState,
  FrameType,
  LogoKey,
  QrDesignState,
} from "./types";

export const buyMeACoffeeUrl = "https://www.buymeacoffee.com/iistw22788";
export const downloadUsageEndpoint = "/api/downloads";
export const downloadUsageCountFormatter = new Intl.NumberFormat("en-US");

export const initialFormState: FormState = {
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

export const initialDesignState: QrDesignState = {
  caption: "",
  captionSize: 100,
  captionColorEnabled: false,
  captionColor: "#111827",
  foreground: "#111827",
  background: "#ffffff",
  transparentBackground: false,
  gradientEnabled: false,
  gradientEnd: "#0f766e",
  dotType: "rounded",
  cornerSquare: "extra-rounded",
  cornerDot: "dot",
  shape: "square",
  logoKey: "none",
  logoKeyword: "",
  logoDataUrl: null,
  uploadedLogoName: "",
  logoSize: 34,
  hideLogoBackground: true,
  frame: "none",
  frameColorEnabled: false,
  frameColor: "#111827",
  errorCorrection: "Q",
  downloadType: "png",
};

export const logoOptions: Array<{
  key: LogoKey;
  keyword: string;
  icon: LucideIcon;
}> = [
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

export const dotOptions: Array<{
  label: string;
  value: DotType;
  className: string;
}> = [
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

export const cornerSquareOptions: Array<{
  label: string;
  value: CornerSquareType;
}> = [
  { label: "Square", value: "square" },
  { label: "Dot", value: "dot" },
  { label: "Extra", value: "extra-rounded" },
];

export const cornerDotOptions: Array<{
  label: string;
  value: CornerDotType;
}> = [
  { label: "Square", value: "square" },
  { label: "Dot", value: "dot" },
];

export const frameOptions: Array<{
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

export const errorCorrectionOptions: Array<{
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

export const downloadOptions: Array<{
  value: DownloadType;
  title: string;
  description: string;
}> = [
  { value: "png", title: "PNG", description: "透明背景與一般使用首選" },
  { value: "jpeg", title: "JPEG", description: "適合白底圖片與文件" },
  { value: "svg", title: "SVG", description: "向量格式，適合再編輯" },
  { value: "webp", title: "WEBP", description: "檔案較小，適合網頁" },
];
