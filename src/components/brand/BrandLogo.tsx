import React from "react";
import { assetPath } from "@/lib/assetPath";

interface BrandLogoProps {
  variant?: "full-color" | "reversed-white" | "one-color-black" | "cut-shape";
  withClearSpace?: boolean;
  className?: string;
}

/**
 * Official EU.C.C.A Vector Logo Component
 * Strict compliance with EUCCA-Identity-Guidelines.pdf:
 * - Full mark minimum 324px wide on screen with >= 22px (6.6%) clear space (pp. 5, 6, 19).
 * - Below 324px (mobile, favicons, avatars), use variant="cut-shape" ONLY (zero stars/lettering).
 * - Reversed-white and one-color-black use compound evenodd star knockouts (p. 8).
 * - Never add shadow, glow, border, rotation, or place over photography.
 */
export function BrandLogo({
  variant = "full-color",
  withClearSpace = false,
  className = "",
}: BrandLogoProps) {
  if (variant === "cut-shape") {
    return (
      <img
        src={assetPath("/brand/cut-shape-blue.svg")}
        alt="EU.C.C.A"
        width={48}
        height={33}
        className={`block shrink-0 select-none ${className}`}
      />
    );
  }

  const srcMap = {
    "full-color": "/brand/full-color-logo.svg",
    "reversed-white": "/brand/reversed-white-logo.svg",
    "one-color-black": "/brand/one-color-black-logo.svg",
  };

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${
        withClearSpace ? "p-[22px]" : ""
      } ${className}`}
    >
      <img
        src={assetPath(srcMap[variant])}
        alt="European Council for Culture Affairs (EU.C.C.A)"
        width={324}
        height={95}
        className="block w-[324px] min-w-[324px] h-[95px] select-none"
      />
    </span>
  );
}
