"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, ArrowRight, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { SiteDictionary } from "@/data/types";

interface PortalsMegaMenuProps {
  dict: SiteDictionary;
  isOpen: boolean;
  onClose: () => void;
}

export function PortalsMegaMenu({ dict, isOpen, onClose }: PortalsMegaMenuProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  const ArrowIcon = dict.dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/30 flex items-start justify-center pt-28 lg:pt-44 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={dict.nav.megaTitle}
    >
      <div
        className="w-full max-w-[1120px] bg-paper border border-flag-blue p-6 sm:p-8 max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-grey-30">
          <div className="flex items-center gap-3">
            <span className="font-numeral">01–10</span>
            <h2 className="font-label text-wordmark-blue font-bold">
              {dict.nav.megaTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.nav.closeLabel}
            className="p-1.5 text-wordmark-blue hover:bg-grey-10 rounded-[2px] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {dict.portals.map((portal) => {
            const inner = (
              <div className="flex items-center justify-between gap-4 p-3.5 bg-grey-10 border border-grey-30 hover:border-flag-blue transition-colors h-full">
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-numeral">{portal.num}</span>
                    <p className="font-editorial text-lg font-bold text-wordmark-blue truncate">
                      {portal.title}
                    </p>
                  </div>
                  <p className="font-ui text-xs text-brand-grey truncate">
                    {portal.shortDesc}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant={portal.status === "active" ? "active" : "coming-soon"}>
                    {portal.status === "active" ? dict.nav.activeBadge : dict.nav.comingSoonBadge}
                  </Badge>
                  {portal.href && <ArrowIcon className="w-4 h-4 text-flag-blue" />}
                </div>
              </div>
            );

            return portal.href ? (
              <Link key={portal.id} href={portal.href} onClick={onClose} className="block">
                {inner}
              </Link>
            ) : (
              <Link
                key={portal.id}
                href={`/${dict.locale}/portals/`}
                onClick={onClose}
                className="block opacity-90"
              >
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
