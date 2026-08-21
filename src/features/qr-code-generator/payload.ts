import { z } from "zod";

import type { ContentType, FormState } from "./types";

const urlSchema = z.url("請確認內容格式");
const emailSchema = z.email("請確認內容格式");

export function normalizeUrl(value: string) {
  if (!value.trim()) return "";
  if (/^https?:\/\//i.test(value)) return value.trim();
  return `https://${value.trim()}`;
}

export function buildPayload(type: ContentType, state: FormState) {
  if (type === "url") return normalizeUrl(state.url);
  if (type === "text") return state.text.trim();
  if (type === "email") {
    const subject = encodeURIComponent(state.emailSubject.trim());
    const body = encodeURIComponent(state.emailBody.trim());
    return `mailto:${state.email.trim()}${
      subject || body ? `?subject=${subject}&body=${body}` : ""
    }`;
  }

  const encryption =
    state.wifiEncryption === "nopass" ? "nopass" : state.wifiEncryption;
  const hidden = state.wifiHidden ? "true" : "false";
  return `WIFI:T:${encryption};S:${state.wifiSsid.trim()};P:${
    state.wifiPassword
  };H:${hidden};;`;
}

export function validatePayload(type: ContentType, state: FormState) {
  if (type === "url") return urlSchema.safeParse(normalizeUrl(state.url));
  if (type === "email") return emailSchema.safeParse(state.email.trim());
  if (type === "wifi") {
    return z.string().min(1, "請完成必要內容").safeParse(state.wifiSsid.trim());
  }
  return z.string().min(1, "請完成必要內容").safeParse(state.text.trim());
}
