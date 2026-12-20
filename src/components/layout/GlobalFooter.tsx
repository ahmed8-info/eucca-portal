"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/brand/BrandLogo";
import type { SiteDictionary } from "@/data/types";

interface GlobalFooterProps {
  dict: SiteDictionary;
}

export function GlobalFooter({ dict }: GlobalFooterProps) {
  const pathname = usePathname() || `/${dict.locale}/`;
  const isLoginPage = pathname.includes("/login");

  // Minimal legal footer on /login/ per Sitemap Page 14
  if (isLoginPage) {
    return (
      <footer className="bg-wordmark-blue text-paper border-t-[3px] border-brand-gold">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-ui text-paper/80">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {dict.footer.legalLinks.map((lnk) => (
              <Link key={lnk.href} href={lnk.href} className="hover:text-paper hover:underline underline-offset-4 transition-colors">
                {lnk.label}
              </Link>
            ))}
          </div>
          <span>{dict.footer.copyright}</span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-flag-blue text-paper border-t-[3px] border-brand-gold">
      {/* Main Footer Grid */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-5">
          <span className="hidden sm:inline-flex">
            <BrandLogo variant="reversed-white" />
          </span>
          <span className="inline-flex sm:hidden font-editorial text-2xl font-bold text-paper">
            EU.C.C.A
          </span>
          <p className="font-ui text-xs text-paper/85 leading-relaxed max-w-sm">
            {dict.footer.description}
          </p>
        </div>

        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {dict.footer.columns.map((col) => (
            <div key={col.heading} className="space-y-3">
              <p className="font-label text-paper font-bold">{col.heading}</p>
              <div className="w-6 h-[2px] bg-brand-gold" />
              <ul className="space-y-2.5">
                {col.links.map((lnk) => (
                  <li key={lnk.href + lnk.label}>
                    <Link
                      href={lnk.href}
                      className="font-ui text-xs text-paper/85 hover:text-paper hover:underline underline-offset-4 transition-colors"
                    >
                      {lnk.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Official Legal Bar — Petrol (#051E77) */}
      <div className="bg-wordmark-blue">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-ui text-xs text-paper/85">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {dict.footer.legalLinks.map((lnk) => (
              <Link key={lnk.href} href={lnk.href} className="hover:text-paper hover:underline underline-offset-4 transition-colors">
                {lnk.label}
              </Link>
            ))}
          </div>
          <span className="text-paper/80">{dict.footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
