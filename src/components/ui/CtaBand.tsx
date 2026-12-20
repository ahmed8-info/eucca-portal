import React from "react";
import { Button } from "./Button";

interface CtaBandProps {
  overline: string;
  title: string;
  subtitle?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBand({
  overline,
  title,
  subtitle,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CtaBandProps) {
  return (
    <section className="bg-wordmark-blue border-t-[3px] border-brand-gold">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="space-y-2.5 max-w-2xl">
          <p className="font-label text-paper/85">{overline}</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-paper leading-snug">
            {title}
          </h2>
          {subtitle && (
            <p className="font-body text-paper/85 text-base">{subtitle}</p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Button variant="reversed" href={primaryHref}>
            {primaryLabel}
          </Button>
          {secondaryLabel && secondaryHref && (
            <Button variant="outline-reversed" href={secondaryHref}>
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
