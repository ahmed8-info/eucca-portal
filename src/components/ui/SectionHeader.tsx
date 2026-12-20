import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface SectionHeaderProps {
  numeral?: string;
  overline: string;
  title: string;
  linkLabel?: string;
  linkHref?: string;
  dir?: "ltr" | "rtl";
}

export function SectionHeader({
  numeral,
  overline,
  title,
  linkLabel,
  linkHref,
  dir = "ltr",
}: SectionHeaderProps) {
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
      <div className="space-y-2.5 max-w-3xl">
        <div className="flex items-center gap-3">
          {numeral && <span className="font-numeral">{numeral}</span>}
          <span className="font-label text-brand-grey">{overline}</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-wordmark-blue leading-tight">
          {title}
        </h2>
      </div>
      {linkLabel && linkHref && (
        <Link
          href={linkHref}
          className="font-ui inline-flex items-center gap-1.5 text-sm font-bold text-flag-blue hover:text-wordmark-blue transition-colors shrink-0"
        >
          <span>{linkLabel}</span>
          <ArrowIcon className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}
