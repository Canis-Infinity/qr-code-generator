"use client";

import * as React from "react";
import type QRCodeStyling from "qr-code-styling";

import { toast } from "@/components/ui/toast";

import {
  initialDesignState,
  initialFormState,
  logoOptions,
} from "./config";
import {
  blobToDataUrl,
  escapeSvgText,
  hashString,
  triggerDownload,
} from "./browser-utils";
import {
  fetchDownloadUsageCount,
  postDownloadUsage,
} from "./download-usage";
import { buildPayload, validatePayload } from "./payload";
import type { ContentType, FormState, QrDesignState } from "./types";

const supportedLogoTypes = ["image/png", "image/jpeg", "image/svg+xml"];

export function useQrCodeGenerator() {
  const previewRef = React.useRef<HTMLDivElement>(null);
  const hiddenLogoRef = React.useRef<HTMLDivElement>(null);
  const qrRef = React.useRef<QRCodeStyling | null>(null);
  const [isReady, setIsReady] = React.useState(false);
  const [contentType, setContentType] = React.useState<ContentType>("url");
  const [form, setForm] = React.useState<FormState>(initialFormState);
  const [design, setDesign] =
    React.useState<QrDesignState>(initialDesignState);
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
    logoOptions.find((item) => item.key === design.logoKey) ?? logoOptions[0];
  const activeLogoData =
    design.logoDataUrl ?? (design.logoKey === "none" ? undefined : undefined);
  const downloadItemKey = React.useMemo(
    () =>
      hashString(
        JSON.stringify({
          contentType,
          payload,
          caption: design.caption.trim(),
          captionSize: design.captionSize,
          captionColorEnabled: design.captionColorEnabled,
          captionColor: design.captionColor,
          foreground: design.foreground,
          background: design.background,
          transparentBackground: design.transparentBackground,
          gradientEnabled: design.gradientEnabled,
          gradientEnd: design.gradientEnd,
          dotType: design.dotType,
          cornerSquare: design.cornerSquare,
          cornerDot: design.cornerDot,
          shape: design.shape,
          logoKey: design.logoKey,
          logo: activeLogoData ? hashString(activeLogoData) : null,
          logoSize: design.logoSize,
          hideLogoBackground: design.hideLogoBackground,
          frame: design.frame,
          frameColorEnabled: design.frameColorEnabled,
          frameColor: design.frameColor,
          errorCorrection: design.errorCorrection,
        }),
      ),
    [activeLogoData, contentType, design, payload],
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

    void prepareQr();

    return () => {
      cancelled = true;
    };
  }, []);

  React.useEffect(() => {
    const controller = new AbortController();

    async function loadDownloadUsageCount() {
      try {
        const count = await fetchDownloadUsageCount(controller.signal);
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
    if (
      !hiddenLogoRef.current ||
      design.logoKey === "none" ||
      design.logoDataUrl
    ) {
      return;
    }
    const svg = hiddenLogoRef.current.querySelector("svg");
    if (!svg) return;
    const serialized = new XMLSerializer().serializeToString(svg);
    setDesignValue(
      "logoDataUrl",
      `data:image/svg+xml;charset=utf-8,${encodeURIComponent(serialized)}`,
    );
  }, [design.logoKey, design.logoDataUrl]);

  React.useEffect(() => {
    if (!qrRef.current || !previewRef.current || !payloadResult.success) return;

    previewRef.current.innerHTML = "";
    qrRef.current.update({
      data: payload,
      shape: design.shape,
      qrOptions: {
        errorCorrectionLevel: design.errorCorrection,
      },
      image: activeLogoData,
      imageOptions: {
        imageSize: design.logoSize / 100,
        margin: 6,
        hideBackgroundDots: design.hideLogoBackground,
        crossOrigin: "anonymous",
      },
      dotsOptions: {
        type: design.dotType,
        color: design.foreground,
        gradient: design.gradientEnabled
          ? {
              type: "linear",
              rotation: Math.PI / 4,
              colorStops: [
                { offset: 0, color: design.foreground },
                { offset: 1, color: design.gradientEnd },
              ],
            }
          : undefined,
      },
      cornersSquareOptions: {
        type: design.cornerSquare,
        color: design.foreground,
      },
      cornersDotOptions: {
        type: design.cornerDot,
        color: design.foreground,
      },
      backgroundOptions: {
        color: design.transparentBackground ? "transparent" : design.background,
      },
    });
    qrRef.current.append(previewRef.current);
  }, [activeLogoData, design, payload, payloadResult.success]);

  function setFormValue<Key extends keyof FormState>(
    key: Key,
    value: FormState[Key],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function setDesignValue<Key extends keyof QrDesignState>(
    key: Key,
    value: QrDesignState[Key],
  ) {
    setDesign((current) => ({ ...current, [key]: value }));
  }

  async function recordDownloadUsage(itemKey: string) {
    try {
      const count = await postDownloadUsage(itemKey);
      if (count !== null) setDownloadUsageCount(count);
    } catch (error) {
      console.error(error);
    }
  }

  function resetDesign() {
    setContentType("url");
    setForm(initialFormState);
    setDesign(initialDesignState);
    toast.add({
      type: "info",
      title: "已重設",
      description: "內容與 QR Code 外觀設定已回到預設值。",
    });
  }

  async function onUploadLogo(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!supportedLogoTypes.includes(file.type)) {
      toast.add({
        type: "error",
        title: "Logo 格式不支援",
        description: "請改用支援的圖片格式。",
      });
      return;
    }
    const logoDataUrl = await blobToDataUrl(file);
    setDesign((current) => ({
      ...current,
      logoDataUrl,
      uploadedLogoName: file.name,
    }));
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
    const hasCaption = design.caption.trim().length > 0;
    const width = 360;
    const qrSize = 280;
    const padding = 40;
    const captionHeight = hasCaption ? 56 : 0;
    const height = padding * 2 + qrSize + captionHeight;
    const frameStroke = design.frameColorEnabled
      ? design.frameColor
      : design.foreground;
    const bg = design.transparentBackground ? "transparent" : design.background;
    const textColor = design.captionColorEnabled
      ? design.captionColor
      : design.foreground;
    const radius =
      design.frame === "none"
        ? 0
        : design.frame === "ticket"
          ? 28
          : design.frame === "device"
            ? 36
            : 18;
    const frameMarkup =
      design.frame === "none"
        ? ""
        : `<rect x="12" y="12" width="${width - 24}" height="${
            height - 24
          }" rx="${radius}" fill="${bg}" stroke="${frameStroke}" stroke-width="${
            design.frame === "device" ? 16 : 4
          }"/>`;

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%" fill="${
        design.transparentBackground ? "none" : bg
      }"/>
      ${frameMarkup}
      <image href="${qrDataUrl}" x="${(width - qrSize) / 2}" y="${padding}" width="${qrSize}" height="${qrSize}"/>
      ${
        hasCaption
          ? `<text x="${width / 2}" y="${
              padding + qrSize + 38
            }" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.round(
              20 * (design.captionSize / 100),
            )}" font-weight="700" fill="${textColor}">${escapeSvgText(
              design.caption.trim(),
            )}</text>`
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
      if (design.downloadType === "svg") {
        triggerDownload(
          new Blob([svg], { type: "image/svg+xml" }),
          `${fileBase}.svg`,
        );
      } else {
        const image = new Image();
        image.decoding = "async";
        const svgUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
          svg,
        )}`;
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
        if (design.downloadType === "jpeg") {
          context.fillStyle = design.background;
          context.fillRect(0, 0, canvas.width, canvas.height);
        }
        context.drawImage(image, 0, 0);
        const mime =
          design.downloadType === "jpeg"
            ? "image/jpeg"
            : `image/${design.downloadType}`;
        const blob = await new Promise<Blob>((resolve, reject) =>
          canvas.toBlob(
            (value) => (value ? resolve(value) : reject(new Error("匯出失敗"))),
            mime,
            0.96,
          ),
        );
        triggerDownload(
          blob,
          `${fileBase}.${
            design.downloadType === "jpeg" ? "jpg" : design.downloadType
          }`,
        );
      }
      toast.add({
        type: "success",
        title: "下載已開始",
        description: `已輸出 ${design.downloadType.toUpperCase()} 檔案。`,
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

  return {
    activeLogoData,
    contentType,
    design,
    downloadQr,
    downloadUsageCount,
    form,
    hiddenLogoRef,
    isReady,
    onUploadLogo,
    payloadResult,
    previewRef,
    resetDesign,
    selectedLogo,
    setContentType,
    setDesignValue,
    setFormValue,
    showScrollToTop,
  };
}
