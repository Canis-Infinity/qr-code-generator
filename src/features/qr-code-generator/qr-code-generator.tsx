"use client";

import { ContentForm } from "./content-form";
import { DesignSettings } from "./design-settings";
import {
  GeneratorFooter,
  GeneratorHeader,
  HiddenLogoSprite,
  ScrollToTopButton,
} from "./page-chrome";
import { PreviewPanel } from "./preview-panel";
import { useQrCodeGenerator } from "./use-qr-code-generator";

export function QrCodeGenerator() {
  const generator = useQrCodeGenerator();
  const SelectedLogoIcon = generator.selectedLogo.icon;

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8fafc_0%,#eef2f7_46%,#f8fafc_100%)] text-slate-950">
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_390px] lg:px-8">
        <section className="space-y-5">
          <GeneratorHeader onReset={generator.resetDesign} />
          <ContentForm
            contentType={generator.contentType}
            form={generator.form}
            setContentType={generator.setContentType}
            setFormValue={generator.setFormValue}
          />
          <DesignSettings
            activeLogoData={generator.activeLogoData}
            design={generator.design}
            onUploadLogo={generator.onUploadLogo}
            selectedLogo={generator.selectedLogo}
            setDesignValue={generator.setDesignValue}
          />
        </section>

        <PreviewPanel
          design={generator.design}
          downloadQr={generator.downloadQr}
          isReady={generator.isReady}
          payloadResult={generator.payloadResult}
          previewRef={generator.previewRef}
          setDesignValue={generator.setDesignValue}
        />
      </div>

      <GeneratorFooter usageCount={generator.downloadUsageCount} />
      <ScrollToTopButton show={generator.showScrollToTop} />
      <HiddenLogoSprite hiddenLogoRef={generator.hiddenLogoRef}>
        <SelectedLogoIcon
          color={generator.design.foreground}
          size={96}
          strokeWidth={2.4}
        />
      </HiddenLogoSprite>
    </main>
  );
}
