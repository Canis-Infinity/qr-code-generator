export type ContentType = "url" | "text" | "wifi" | "email";
export type DotType =
  | "square"
  | "dots"
  | "rounded"
  | "classy"
  | "classy-rounded"
  | "extra-rounded";
export type CornerSquareType = "square" | "dot" | "extra-rounded";
export type CornerDotType = "square" | "dot";
export type ErrorCorrection = "L" | "M" | "Q" | "H";
export type DownloadType = "png" | "jpeg" | "svg" | "webp";
export type FrameType =
  | "none"
  | "soft-card"
  | "ticket"
  | "device"
  | "badge"
  | "bracket"
  | "ribbon"
  | "stamp";
export type LogoKey =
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

export type FormState = {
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

export type QrDesignState = {
  caption: string;
  captionSize: number;
  captionColorEnabled: boolean;
  captionColor: string;
  foreground: string;
  background: string;
  transparentBackground: boolean;
  gradientEnabled: boolean;
  gradientEnd: string;
  dotType: DotType;
  cornerSquare: CornerSquareType;
  cornerDot: CornerDotType;
  shape: "square" | "circle";
  logoKey: LogoKey;
  logoKeyword: string;
  logoDataUrl: string | null;
  uploadedLogoName: string;
  logoSize: number;
  hideLogoBackground: boolean;
  frame: FrameType;
  frameColorEnabled: boolean;
  frameColor: string;
  errorCorrection: ErrorCorrection;
  downloadType: DownloadType;
};

export type Setter<T> = (value: T) => void;
