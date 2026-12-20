"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/Button";
import type { SiteDictionary } from "@/data/types";

interface MobileDrawerProps {
  dict: SiteDictionary;
  isOpen: boolean;
  onClose: () => void;
}

export function MobileDrawer({ dict, isOpen, onClose }: MobileDrawerProps) {
  const pathname = usePathname() || `/${dict.locale}/`;
  if (!isOpen) return null;

  const targetLocale = dict.locale === "en" ? "ar" : "en";
  const swapped = pathname.replace(/^\/(en|ar)(\/|$)/, `/${targetLocale}$2`) || `/${targetLocale}/`;

  const navItems = [
    { label: dict.locale === "ar" ? "الرئيسية" : "Home", href: `/${dict.locale}/` },
    { label: dict.nav.about, href: `/${dict.locale}/about/` },
    { label: dict.nav.portals, href: `/${dict.locale}/portals/` },
    { label: dict.locale === "ar" ? "بوابة اللغات" : "Languages Hub", href: `/${dict.locale}/portals/languages/` },
    { label: dict.locale === "ar" ? "التعليم والمنح" : "Academic Mobility", href: `/${dict.locale}/portals/academic-mobility/` },
    { label: dict.nav.branches, href: `/${dict.locale}/branches/` },
    { label: dict.locale === "ar" ? "فرع القاهرة" : "Cairo Branch", href: `/${dict.locale}/cairo/` },
    { label: dict.nav.partnerships, href: `/${dict.locale}/partnerships/` },
    { label: dict.nav.news, href: `/${dict.locale}/news/` },
    { label: dict.nav.contact, href: `/${dict.locale}/contact/` },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/40 flex justify-end lg:hidden eucca-backdrop-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-[390px] bg-paper h-full flex flex-col border-s border-grey-30 overflow-y-auto eucca-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-[68px] px-4 flex items-center justify-between border-b border-grey-30 shrink-0">
          <Link href={`/${dict.locale}/`} onClick={onClose} className="inline-flex items-center gap-2.5">
            <BrandLogo variant="cut-shape" className="w-[36px] h-[25px]" />
            <span className="font-ui text-sm font-bold text-wordmark-blue tracking-wide">
              EU.C.C.A
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.nav.closeLabel}
            className="p-2 text-wordmark-blue cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 px-6 py-4 divide-y divide-grey-30">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="block py-4 font-editorial text-xl font-bold text-wordmark-blue hover:text-flag-blue"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-grey-30 space-y-3 bg-grey-10">
          <Button variant="primary" href={`/${dict.locale}/login/`} className="w-full" onClick={onClose}>
            {dict.nav.signIn}
          </Button>
          <Button variant="secondary" href={swapped} className="w-full" onClick={onClose}>
            {dict.locale === "en" ? "التبديل إلى العربية (AR)" : "Switch to English (EN)"}
          </Button>
        </div>
      </div>
    </div>
  );
}
