"use client";

import * as React from "react";
import { CircleOff } from "lucide-react";
import type { LucideIcon } from "lucide-react";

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
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroupItem } from "@/components/ui/radio-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

import { frameClass } from "./frame";
import type { CornerSquareType, FrameType } from "./types";

export function ColorField({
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

export function ColorPickerFormField({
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

export function ChoiceCard({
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

export function FrameChoiceCard({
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

export function LogoPreview({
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

export function PickerGrid({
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

export function ShapeButton({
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

export function CornerPreview({ type }: { type: CornerSquareType }) {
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
