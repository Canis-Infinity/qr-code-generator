"use client";

import type * as React from "react";
import { Circle, Globe, Square, Upload } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { RadioGroup } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

import {
  cornerDotOptions,
  cornerSquareOptions,
  dotOptions,
  errorCorrectionOptions,
  frameOptions,
  logoOptions,
} from "./config";
import { sliderNumber } from "./browser-utils";
import {
  ChoiceCard,
  ColorField,
  ColorPickerFormField,
  CornerPreview,
  FrameChoiceCard,
  LogoPreview,
  PickerGrid,
  ShapeButton,
} from "./shared-controls";
import type {
  CornerDotType,
  CornerSquareType,
  DotType,
  ErrorCorrection,
  FrameType,
  LogoKey,
  QrDesignState,
} from "./types";

export function DesignSettings({
  activeLogoData,
  design,
  onUploadLogo,
  selectedLogo,
  setDesignValue,
}: {
  activeLogoData?: string | null;
  design: QrDesignState;
  onUploadLogo: (event: React.ChangeEvent<HTMLInputElement>) => void;
  selectedLogo: (typeof logoOptions)[number];
  setDesignValue: <Key extends keyof QrDesignState>(
    key: Key,
    value: QrDesignState[Key],
  ) => void;
}) {
  return (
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
      <AccordionItem value="text" className="rounded-lg border bg-white px-4">
        <AccordionTrigger className="py-4 text-base font-semibold">
          說明文字
        </AccordionTrigger>
        <AccordionContent className="grid gap-4 p-1 md:grid-cols-[1fr_220px]">
          <Field>
            <FieldLabel>顯示文字</FieldLabel>
            <Input
              value={design.caption}
              onChange={(event) => setDesignValue("caption", event.target.value)}
              placeholder="選填"
            />
          </Field>
          <Field>
            <FieldLabel>文字大小：{design.captionSize}%</FieldLabel>
            <Slider
              value={design.captionSize}
              min={60}
              max={160}
              step={5}
              onValueChange={(value) =>
                setDesignValue("captionSize", sliderNumber(value))
              }
            />
          </Field>
          <div className="flex items-center gap-3">
            <Switch
              checked={design.captionColorEnabled}
              onCheckedChange={(value) =>
                setDesignValue("captionColorEnabled", value)
              }
              id="caption-color"
            />
            <Label htmlFor="caption-color">自訂文字顏色</Label>
            <ColorPickerFormField
              label="文字顏色"
              name="captionColor"
              value={design.captionColor}
              onChange={(value) => setDesignValue("captionColor", value)}
              disabled={!design.captionColorEnabled}
            />
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="color" className="rounded-lg border bg-white px-4">
        <AccordionTrigger className="py-4 text-base font-semibold">
          顏色與背景
        </AccordionTrigger>
        <AccordionContent className="grid gap-4 p-1 md:grid-cols-2">
          <ColorField
            label="前景色"
            name="foreground"
            value={design.foreground}
            onChange={(value) => setDesignValue("foreground", value)}
          />
          <ColorField
            label="背景色"
            name="background"
            value={design.background}
            onChange={(value) => setDesignValue("background", value)}
            disabled={design.transparentBackground}
          />
          <div className="flex items-center gap-3">
            <Switch
              checked={design.transparentBackground}
              onCheckedChange={(value) =>
                setDesignValue("transparentBackground", value)
              }
              id="transparent-bg"
            />
            <Label htmlFor="transparent-bg">透明背景</Label>
          </div>
          <div className="flex items-center gap-3">
            <Switch
              checked={design.gradientEnabled}
              onCheckedChange={(value) =>
                setDesignValue("gradientEnabled", value)
              }
              id="gradient"
            />
            <Label htmlFor="gradient">前景漸層</Label>
            <ColorPickerFormField
              label="漸層色"
              name="gradientEnd"
              value={design.gradientEnd}
              onChange={(value) => setDesignValue("gradientEnd", value)}
              disabled={!design.gradientEnabled}
            />
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="design" className="rounded-lg border bg-white px-4">
        <AccordionTrigger className="py-4 text-base font-semibold">
          Shape
        </AccordionTrigger>
        <AccordionContent className="space-y-5 p-1">
          <PickerGrid title="模組樣式">
            {dotOptions.map((item) => (
              <ShapeButton
                key={item.value}
                active={design.dotType === item.value}
                label={item.label}
                onClick={() => setDesignValue("dotType", item.value as DotType)}
              >
                <span className={cn("shape-preview", item.className)} />
              </ShapeButton>
            ))}
          </PickerGrid>
          <PickerGrid title="標記邊框">
            {cornerSquareOptions.map((item) => (
              <ShapeButton
                key={item.value}
                active={design.cornerSquare === item.value}
                label={item.label}
                onClick={() =>
                  setDesignValue("cornerSquare", item.value as CornerSquareType)
                }
              >
                <CornerPreview type={item.value} />
              </ShapeButton>
            ))}
          </PickerGrid>
          <PickerGrid title="標記中心">
            {cornerDotOptions.map((item) => (
              <ShapeButton
                key={item.value}
                active={design.cornerDot === item.value}
                label={item.label}
                onClick={() =>
                  setDesignValue("cornerDot", item.value as CornerDotType)
                }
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
                value={[design.shape]}
                onValueChange={(value) =>
                  value[0] &&
                  setDesignValue("shape", value[0] as "square" | "circle")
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
            value={design.errorCorrection}
            onValueChange={(value) =>
              setDesignValue("errorCorrection", value as ErrorCorrection)
            }
            className="grid gap-3 md:grid-cols-2"
          >
            {errorCorrectionOptions.map((option) => (
              <ChoiceCard
                key={option.value}
                value={option.value}
                title={option.title}
                description={option.description}
                active={design.errorCorrection === option.value}
              />
            ))}
          </RadioGroup>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="logo" className="rounded-lg border bg-white px-4">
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
                value={design.logoKeyword}
                onChange={(event) =>
                  setDesignValue("logoKeyword", event.target.value)
                }
                placeholder="搜尋 icon keyword，例如 globe"
              />
            </InputGroup>
            <Button
              render={<Label htmlFor="logo-upload" className="cursor-pointer" />}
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
            fileName={design.uploadedLogoName}
            foreground={design.foreground}
          />
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {logoOptions
              .filter((item) =>
                item.keyword.includes(design.logoKeyword.toLowerCase().trim()),
              )
              .map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.key}
                    type="button"
                    variant={
                      !design.logoDataUrl && design.logoKey === item.key
                        ? "default"
                        : "outline"
                    }
                    className="h-11 justify-start gap-2"
                    onClick={() => {
                      setDesignValue("logoKey", item.key as LogoKey);
                      setDesignValue("logoDataUrl", null);
                      setDesignValue("uploadedLogoName", "");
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
              <FieldLabel>Logo 尺寸：{design.logoSize}%</FieldLabel>
              <Slider
                value={design.logoSize}
                min={18}
                max={55}
                step={1}
                onValueChange={(value) =>
                  setDesignValue("logoSize", sliderNumber(value))
                }
              />
            </Field>
            <div className="flex items-center gap-3">
              <Switch
                checked={design.hideLogoBackground}
                onCheckedChange={(value) =>
                  setDesignValue("hideLogoBackground", value)
                }
                id="hide-logo-dots"
              />
              <Label htmlFor="hide-logo-dots">移除 Logo 背後點位</Label>
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="frame" className="rounded-lg border bg-white px-4">
        <AccordionTrigger className="py-4 text-base font-semibold">
          邊框
        </AccordionTrigger>
        <AccordionContent className="space-y-4 p-1">
          <FieldSet>
            <FieldLabel>外框樣式</FieldLabel>
            <RadioGroup
              value={design.frame}
              onValueChange={(value) =>
                setDesignValue("frame", value as FrameType)
              }
              className="grid gap-3 md:grid-cols-2"
            >
              {frameOptions.map((option) => (
                <FrameChoiceCard
                  key={option.value}
                  value={option.value}
                  title={option.title}
                  description={option.description}
                  active={design.frame === option.value}
                />
              ))}
            </RadioGroup>
          </FieldSet>
          <div className="flex items-center gap-3">
            <Switch
              checked={design.frameColorEnabled}
              onCheckedChange={(value) =>
                setDesignValue("frameColorEnabled", value)
              }
              id="frame-color"
            />
            <Label htmlFor="frame-color">自訂邊框顏色</Label>
            <ColorPickerFormField
              label="邊框顏色"
              name="frameColor"
              value={design.frameColor}
              onChange={(value) => setDesignValue("frameColor", value)}
              disabled={!design.frameColorEnabled}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
