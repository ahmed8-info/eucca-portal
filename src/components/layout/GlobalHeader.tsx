"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Search, User, ChevronDown, Menu } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { PortalsMegaMenu } from "./PortalsMegaMenu";
import { LanguageSwitcherModal } from "./LanguageSwitcherModal";
import { MobileDrawer } from "./MobileDrawer";
import { SearchModal } from "./SearchModal";
import type { SiteDictionary } from "@/data/types";

interface GlobalHeaderProps {
  dict: SiteDictionary;
}

export function GlobalHeader({ dict }: GlobalHeaderProps) {
  const pathname = usePathname() || `/${dict.locale}/`;
  const [megaOpen, setMegaOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isLoginPage = pathname.includes("/login");
  const base = `/${dict.locale}`;

  const isHomeActive = pathname === base || pathname === `${base}/`;
  const isActive = (segment: string) =>
    pathname.startsWith(`${base}/${segment}/`) || pathname === `${base}/${segment}`;

  const targetLocale = dict.locale === "en" ? "ar" : "en";
  const quickSwapHref =
    pathname.replace(/^\/(en|ar)(\/|$)/, `/${targetLocale}$2`) || `/${targetLocale}/`;

  // Minimal Header on /login/ per Sitemap Page 14
  if (isLoginPage) {
    return (
      <>
        <header className="bg-paper border-b border-grey-30">
          <div className="max-w-[1440px] mx-auto px-4 lg:px-20 flex items-center justify-between gap-4 min-h-[68px] lg:min-h-[140px]">
            <Link href={`${base}/`} className="inline-flex items-center gap-2.5 shrink-0">
              <span className="hidden lg:inline-flex">
                <BrandLogo variant="full-color" withClearSpace />
              </span>
              <span className="inline-flex lg:hidden items-center gap-2.5 py-3">
                <BrandLogo variant="cut-shape" className="w-[36px] h-[25px]" />
                <span className="font-ui text-sm font-bold text-wordmark-blue">EU.C.C.A</span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setLangOpen(true)}
              className="font-ui inline-flex items-center gap-2 px-3 py-2 text-xs font-bold text-wordmark-blue border border-grey-30 hover:border-flag-blue rounded-[2px] cursor-pointer"
            >
              <Globe className="w-4 h-4" />
              <span>{dict.nav.switchLang}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>
        <LanguageSwitcherModal dict={dict} isOpen={langOpen} onClose={() => setLangOpen(false)} />
      </>
    );
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-paper">
        {/* Top Utility Bar — Petrol (#051E77) */}
        <div className="hidden lg:block bg-wordmark-blue text-paper">
          <div className="max-w-[1440px] mx-auto px-20 h-10 flex items-center justify-between gap-4">
            <p className="font-label text-paper/85 truncate">{dict.nav.utilityNotice}</p>
            <div className="flex items-center gap-5 shrink-0">
              <button
                type="button"
                onClick={() => setLangOpen(true)}
                className="font-ui inline-flex items-center gap-1.5 px-2.5 py-1 text-xs border border-paper/60 hover:border-paper hover:bg-paper/10 rounded-[2px] transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{dict.nav.switchLang}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="font-ui inline-flex items-center gap-1.5 px-2 py-1 text-xs text-paper/90 hover:text-paper hover:bg-paper/10 rounded-[2px] transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span>{dict.nav.search}</span>
              </button>
              <Link
                href={`${base}/login/`}
                className="font-ui inline-flex items-center gap-1.5 text-xs font-bold text-paper hover:text-flag-blue-20 transition-colors"
              >
                <User className="w-3.5 h-3.5" />
                <span>{dict.nav.signIn}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar — Paper (#FFFFFF) */}
        <div className="bg-paper border-b border-grey-30">
          <div className="max-w-[1440px] mx-auto px-4 lg:px-20 flex items-center justify-between gap-6 h-[68px] lg:h-[140px]">
            {/* Official Logo — strict 324px desktop / Cut-Shape mobile (Guidelines pp. 6 & 19) */}
            <Link href={`${base}/`} className="inline-flex items-center shrink-0" aria-label={dict.brandName}>
              <span className="hidden lg:inline-flex">
                <BrandLogo variant="full-color" className="my-[22px]" />
              </span>
              <span className="inline-flex lg:hidden items-center gap-2.5">
                <BrandLogo variant="cut-shape" className="w-[36px] h-[25px]" />
                <span className="font-ui text-sm font-bold text-wordmark-blue tracking-wide">
                  EU.C.C.A
                </span>
              </span>
            </Link>

            {/* Desktop Primary Navigation */}
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
              <Link
                href={`${base}/`}
                className={`font-ui text-sm font-bold py-2 border-b-2 transition-colors duration-200 ${
                  isHomeActive
                    ? "text-flag-blue border-brand-gold"
                    : "text-wordmark-blue border-transparent hover:text-flag-blue hover:border-flag-blue/40"
                }`}
              >
                {dict.nav.home}
              </Link>

              <Link
                href={`${base}/about/`}
                className={`font-ui text-sm font-bold py-2 border-b-2 transition-colors duration-200 ${
                  isActive("about")
                    ? "text-flag-blue border-brand-gold"
                    : "text-wordmark-blue border-transparent hover:text-flag-blue hover:border-flag-blue/40"
                }`}
              >
                {dict.nav.about}
              </Link>

              <button
                type="button"
                onClick={() => setMegaOpen((v) => !v)}
                aria-expanded={megaOpen}
                className={`font-ui inline-flex items-center gap-1 text-sm font-bold py-2 border-b-2 transition-colors duration-200 cursor-pointer ${
                  isActive("portals") || megaOpen
                    ? "text-flag-blue border-brand-gold"
                    : "text-wordmark-blue border-transparent hover:text-flag-blue hover:border-flag-blue/40"
                }`}
              >
                <span>{dict.nav.portals}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${megaOpen ? "rotate-180" : ""}`} />
              </button>

              <Link
                href={`${base}/branches/`}
                className={`font-ui text-sm font-bold py-2 border-b-2 transition-colors duration-200 ${
                  isActive("branches") || isActive("cairo")
                    ? "text-flag-blue border-brand-gold"
                    : "text-wordmark-blue border-transparent hover:text-flag-blue hover:border-flag-blue/40"
                }`}
              >
                {dict.nav.branches}
              </Link>

              <Link
                href={`${base}/partnerships/`}
                className={`font-ui text-sm font-bold py-2 border-b-2 transition-colors duration-200 ${
                  isActive("partnerships")
                    ? "text-flag-blue border-brand-gold"
                    : "text-wordmark-blue border-transparent hover:text-flag-blue hover:border-flag-blue/40"
                }`}
              >
                {dict.nav.partnerships}
              </Link>

              <Link
                href={`${base}/news/`}
                className={`font-ui text-sm font-bold py-2 border-b-2 transition-colors duration-200 ${
                  isActive("news")
                    ? "text-flag-blue border-brand-gold"
                    : "text-wordmark-blue border-transparent hover:text-flag-blue hover:border-flag-blue/40"
                }`}
              >
                {dict.nav.news}
              </Link>

              <Link
                href={`${base}/contact/`}
                className={`font-ui text-sm font-bold py-2 border-b-2 transition-colors duration-200 ${
                  isActive("contact")
                    ? "text-flag-blue border-brand-gold"
                    : "text-wordmark-blue border-transparent hover:text-flag-blue hover:border-flag-blue/40"
                }`}
              >
                {dict.nav.contact}
              </Link>
            </nav>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label={dict.nav.search}
                className="p-1.5 text-wordmark-blue hover:bg-grey-10 rounded-[2px] cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>
              <Link
                href={quickSwapHref}
                className="font-label px-2.5 py-1.5 border border-grey-30 text-wordmark-blue rounded-[2px]"
              >
                {dict.locale === "en" ? "AR" : "EN"}
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label={dict.nav.openMenu}
                className="p-1.5 text-wordmark-blue cursor-pointer"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <PortalsMegaMenu dict={dict} isOpen={megaOpen} onClose={() => setMegaOpen(false)} />
      <LanguageSwitcherModal dict={dict} isOpen={langOpen} onClose={() => setLangOpen(false)} />
      <SearchModal dict={dict} isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileDrawer dict={dict} isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
