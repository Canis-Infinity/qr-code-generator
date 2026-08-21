import { cn } from "@/lib/utils";

import type { FrameType } from "./types";

export function frameClass(frame: FrameType, compact = false) {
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
