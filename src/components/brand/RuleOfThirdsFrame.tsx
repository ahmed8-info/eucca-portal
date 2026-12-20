import React from "react";

interface RuleOfThirdsFrameProps {
  ratio?: "16:9" | "4:5" | "1:1";
  label: string;
  className?: string;
}

/**
 * Guidelines Page 16 Rule-of-Thirds editorial placeholder frame
 */
export function RuleOfThirdsFrame({
  ratio = "16:9",
  label,
  className = "",
}: RuleOfThirdsFrameProps) {
  const aspectClass =
    ratio === "1:1" ? "aspect-square" : ratio === "4:5" ? "aspect-[4/5]" : "aspect-video";

  return (
    <div
      className={`relative w-full overflow-hidden bg-grey-10 border border-grey-30 ${aspectClass} ${className}`}
    >
      <div className="pointer-events-none absolute inset-y-0 left-1/3 w-px bg-grey-30" />
      <div className="pointer-events-none absolute inset-y-0 left-2/3 w-px bg-grey-30" />
      <div className="pointer-events-none absolute inset-x-0 top-1/3 h-px bg-grey-30" />
      <div className="pointer-events-none absolute inset-x-0 top-2/3 h-px bg-grey-30" />
      <span className="font-label text-brand-grey absolute bottom-3 start-3">
        {label}
      </span>
    </div>
  );
}
