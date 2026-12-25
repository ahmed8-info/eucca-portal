"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { SiteDictionary } from "@/data/types";
import { Button } from "@/components/ui/Button";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

interface HomeHeroShowcaseProps {
  dict: SiteDictionary;
}

interface HeroSlide {
  image: string;
  alt: string;
  label: string;
  caption: string;
  href: string;
}

export function HomeHeroShowcase({ dict }: HomeHeroShowcaseProps) {
  const isAr = dict.locale === "ar";
  const locale = dict.locale;
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  const slides: HeroSlide[] = [
    {
      image: "/images/real-parliament-delegation.jpg",
      alt: isAr
        ? "الوفد الرسمي للمجلس الأوروبي للشؤون الثقافية أمام البرلمان الأوروبي في بروكسل"
        : "EU.C.C.A official delegation at the European Parliament in Brussels",
      label: isAr ? "المجلس والرسالة" : "Council & Mission",
      caption: isAr
        ? "البرلمان الأوروبي، بروكسل · 27 دولة عضواً"
        : "European Parliament, Brussels · 27 EU Member States",
      href: `/${locale}/about/`,
    },
    {
      image: "/images/real-parliament-council.jpg",
      alt: isAr
        ? "جلسة حوار برلماني أوروبي وشراكات مؤسسية"
        : "European parliamentary dialogue and institutional council session",
      label: isAr ? "جلسات المجلس" : "Council Sessions",
      caption: isAr
        ? "الحوار البرلماني الأوروبي والشراكات المؤسسية"
        : "European Parliamentary Dialogue & Partnerships",
      href: `/${locale}/partnerships/`,
    },
    {
      image: "/images/real-academic-mou-charter.jpg",
      alt: isAr
        ? "توقيع اتفاقيات التعاون الأكاديمي والزمالات الجامعية الأوروبية"
        : "University cooperation charters and academic fellowship exchange",
      label: isAr ? "التبادل الأكاديمي" : "Academic Mobility",
      caption: isAr
        ? "اتفاقيات التعاون الجامعي والزمالات الأوروبية"
        : "University Cooperation Charters & Fellowships",
      href: `/${locale}/portals/academic-mobility/`,
    },
  ];

  const gateways = [
    {
      tag: isAr ? "التعلم والشهادات" : "Learning",
      title: isAr ? "بوابة اللغات" : "Languages Hub",
      meta: isAr ? "24 لغة أوروبية" : "24 EU Languages",
      href: `/${locale}/portals/languages/`,
    },
    {
      tag: isAr ? "الزمالات" : "Grants",
      title: isAr ? "التبادل والمنح" : "Academic Mobility",
      meta: isAr ? "زمالة 2027" : "Fellowships 2027",
      href: `/${locale}/portals/academic-mobility/`,
    },
    {
      tag: isAr ? "الشبكة" : "Network",
      title: isAr ? "الفروع العالمية" : "Global Branches",
      meta: isAr ? "القاهرة و+40 مركزاً" : "Cairo & 40+ Hubs",
      href: `/${locale}/branches/`,
    },
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 7000);

    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  const activeSlide = slides[activeIdx];
  const goPrev = () => setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % slides.length);

  return (
    <section
      className="bg-flag-blue text-paper border-b border-wordmark-blue"
      aria-label={
        isAr ? "الواجهة الرئيسية للمجلس الأوروبي للشؤون الثقافية" : "EU.C.C.A featured showcase"
      }
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Editorial Column — aligned to max-w-[1440px] gutter */}
        <div className="lg:col-span-6 eucca-hero-grid flex flex-col justify-between">
          <div className="w-full lg:max-w-[720px] lg:ms-auto px-6 lg:ps-20 lg:pe-12 xl:pe-14 py-10 lg:py-12 xl:py-14 flex-1 flex flex-col justify-between gap-8 eucca-fade-in">
            <div className="space-y-5">
              <div className="w-14 h-[3px] bg-brand-gold" />
              <p className="font-label text-paper/80">
                {isAr
                  ? "المجلس الأوروبي للشؤون الثقافية · 27 دولة عضواً"
                  : "European Council for Culture Affairs · 27 EU Member States"}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.1rem] font-bold leading-[1.12] text-paper">
                {isAr
                  ? "جسر أوروبا إلى العالم عبر الثقافة والعلوم و24 لغة أوروبية"
                  : "Connecting Europe with the World Through Culture, Science & 24 Languages"}
              </h1>
              <p className="font-body text-paper/85 text-base lg:text-[1.03rem] max-w-xl leading-relaxed">
                {dict.home.subheadline}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button variant="reversed" href={`/${locale}/portals/`}>
                  <span>{dict.home.ctaExplore}</span>
                  <ArrowIcon className="w-4 h-4 eucca-link-arrow" />
                </Button>
                <Button variant="outline-reversed" href={`/${locale}/partnerships/`}>
                  {dict.home.ctaPartner}
                </Button>
              </div>
            </div>

            {/* Quick-Access Gateway Strip */}
            <div className="pt-5 border-t border-paper/15 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {gateways.map((gw) => (
                <Link
                  key={gw.href}
                  href={gw.href}
                  className="group block p-3 border border-paper/15 hover:border-paper/45 hover:bg-paper/[0.06] transition-all duration-200"
                >
                  <p className="font-label text-paper/70">{gw.tag}</p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="font-ui text-xs sm:text-[13px] font-bold text-paper truncate">
                      {gw.title}
                    </span>
                    <ArrowIcon className="w-3.5 h-3.5 text-paper/80 eucca-link-arrow shrink-0" />
                  </div>
                  <p className="font-ui text-[11px] text-paper/70 mt-0.5 truncate">{gw.meta}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Bleed Architectural Showcase Column (zero overlays on photo!) */}
        <div className="lg:col-span-6 flex flex-col bg-wordmark-blue border-t lg:border-t-0 lg:border-s border-paper/15">
          {/* Pure Unobstructed Photo Stage */}
          <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] overflow-hidden bg-wordmark-blue">
            {slides.map((slide, idx) => {
              const active = idx === activeIdx;
              return (
                <img
                  key={slide.image}
                  src={assetPath(slide.image)}
                  alt={slide.alt}
                  aria-hidden={!active}
                  className={`absolute inset-0 w-full h-full object-cover ${getImagePositionClass(slide.image)} transition-opacity duration-500 ease-out motion-reduce:transition-none ${
                    active ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                  }`}
                />
              );
            })}
          </div>

          {/* Solid Petrol Caption & Controls Dock — strictly below photograph */}
          <div className="bg-wordmark-blue text-paper border-t border-paper/15">
            <div className="px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
              <div className="min-w-0 flex flex-wrap items-center gap-x-4 gap-y-1">
                <p className="font-ui text-xs text-paper/85 truncate">{activeSlide.caption}</p>
                <Link
                  href={activeSlide.href}
                  className="group inline-flex items-center gap-1.5 font-ui text-xs font-bold text-paper hover:text-flag-blue-20 transition-colors shrink-0"
                >
                  <span>{isAr ? "استكشف" : "Explore"}</span>
                  <ArrowIcon className="w-3.5 h-3.5 eucca-link-arrow" />
                </Link>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={isAr ? "الشريحة السابقة" : "Previous slide"}
                  className="w-8 h-8 inline-flex items-center justify-center border border-paper/25 hover:border-paper hover:bg-paper/10 transition-colors cursor-pointer rounded-[2px]"
                >
                  <PrevIcon className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={isAr ? "الشريحة التالية" : "Next slide"}
                  className="w-8 h-8 inline-flex items-center justify-center border border-paper/25 hover:border-paper hover:bg-paper/10 transition-colors cursor-pointer rounded-[2px]"
                >
                  <NextIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 3-Tab Architectural Selector Rail */}
            <div
              className="grid grid-cols-3 border-t border-paper/15"
              role="group"
              aria-label={isAr ? "شرائح العرض المعماري" : "Showcase slides"}
            >
              {slides.map((slide, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={slide.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveIdx(idx)}
                    className={`px-2.5 sm:px-4 py-3 text-start border-e border-paper/15 last:border-e-0 border-t-2 transition-colors cursor-pointer ${
                      active
                        ? "border-t-brand-gold bg-paper/[0.06] text-paper"
                        : "border-t-transparent text-paper/70 hover:text-paper hover:bg-paper/[0.04]"
                    }`}
                  >
                    <span className="font-ui text-[11px] sm:text-xs font-bold block truncate">
                      {slide.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
