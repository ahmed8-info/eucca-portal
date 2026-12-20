"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Check } from "lucide-react";
import { EU_23_COMING_SOON } from "@/data/languages";
import type { SiteDictionary } from "@/data/types";

interface LanguageSwitcherModalProps {
  dict: SiteDictionary;
  isOpen: boolean;
  onClose: () => void;
}

export function LanguageSwitcherModal({
  dict,
  isOpen,
  onClose,
}: LanguageSwitcherModalProps) {
  const pathname = usePathname() || `/${dict.locale}/`;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const swapLocalePath = (target: "en" | "ar") => {
    if (pathname.startsWith("/en/")) return pathname.replace(/^\/en\//, `/${target}/`);
    if (pathname.startsWith("/ar/")) return pathname.replace(/^\/ar\//, `/${target}/`);
    if (pathname === "/en" || pathname === "/ar") return `/${target}/`;
    return `/${target}/`;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/40 flex items-center justify-center p-4 eucca-backdrop-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={dict.nav.langModalTitle}
    >
      <div
        className="w-full max-w-[740px] bg-paper border border-flag-blue p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6 eucca-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-grey-30">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-wordmark-blue">
              {dict.nav.langModalTitle}
            </h2>
            <p className="font-ui text-xs text-brand-grey">{dict.nav.langModalSub}</p>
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

        <div className="space-y-3">
          <p className="font-label text-brand-grey">{dict.nav.activeLangsLabel}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href={swapLocalePath("en")}
              onClick={onClose}
              dir="ltr"
              className={`eucca-card-subtle flex items-center justify-between p-4 border ${
                dict.locale === "en"
                  ? "bg-flag-blue text-paper border-flag-blue"
                  : "bg-grey-10 text-wordmark-blue border-flag-blue hover:bg-flag-blue-20/40"
              }`}
            >
              <div>
                <p className="font-editorial text-lg font-bold">English (EN)</p>
                <p className={`font-ui text-xs ${dict.locale === "en" ? "text-paper/80" : "text-brand-grey"}`}>
                  English · LTR
                </p>
              </div>
              {dict.locale === "en" && <Check className="w-5 h-5" />}
            </Link>

            <Link
              href={swapLocalePath("ar")}
              onClick={onClose}
              dir="rtl"
              className={`eucca-card-subtle flex items-center justify-between p-4 border ${
                dict.locale === "ar"
                  ? "bg-flag-blue text-paper border-flag-blue"
                  : "bg-grey-10 text-wordmark-blue border-flag-blue hover:bg-flag-blue-20/40"
              }`}
            >
              <div>
                <p className="font-editorial text-lg font-bold">العربية (AR)</p>
                <p className={`font-ui text-xs ${dict.locale === "ar" ? "text-paper/80" : "text-brand-grey"}`}>
                  العربية · RTL
                </p>
              </div>
              {dict.locale === "ar" && <Check className="w-5 h-5" />}
            </Link>
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-label text-brand-grey">{dict.nav.comingSoonLangsLabel}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {EU_23_COMING_SOON.map((lang) => (
              <div
                key={lang.code}
                className="px-3 py-2 bg-grey-10 border border-grey-30 flex items-center justify-between gap-2 text-brand-grey"
              >
                <span className="font-ui text-xs truncate">
                  {lang.native} <span className="uppercase opacity-75">({lang.code})</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
