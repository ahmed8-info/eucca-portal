"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Globe, RotateCcw, Search } from "lucide-react";
import type { SiteDictionary } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

interface AcademicMobilityInteractiveProps {
  dict: SiteDictionary;
}

export function AcademicMobilityInteractive({ dict }: AcademicMobilityInteractiveProps) {
  const isAr = dict.locale === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const [query, setQuery] = useState("");
  const [funding, setFunding] = useState<"all" | "full" | "partial">("all");
  const [levelFilter, setLevelFilter] = useState("all");
  const [previewId, setPreviewId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dict.scholarships.filter((s) => {
      if (funding !== "all" && s.fundingType !== funding) return false;
      if (levelFilter !== "all" && !s.level.toLowerCase().includes(levelFilter.toLowerCase())) {
        return false;
      }
      if (q) {
        const hay = `${s.title} ${s.country} ${s.field} ${s.hostSummary} ${s.benefitSummary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [dict.scholarships, query, funding, levelFilter]);

  const reset = () => {
    setQuery("");
    setFunding("all");
    setLevelFilter("all");
    setPreviewId(null);
  };

  return (
    <section id="scholarship-finder" className="scroll-mt-28 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="space-y-2">
          <p className="font-label text-brand-grey">
            {isAr ? "البحث في المنح والزمالات الأوروبية" : "Unified Scholarship Finder"}
          </p>
          <h2 className="font-display text-3xl font-bold text-wordmark-blue">
            {isAr ? "دعوات المنح المفتوحة" : "Open Calls & Mobility Grants"}
          </h2>
        </div>
        <p className="font-ui text-xs text-brand-grey" aria-live="polite">
          {isAr
            ? `عرض ${filtered.length} من ${dict.scholarships.length} منح`
            : `Showing ${filtered.length} of ${dict.scholarships.length} calls`}
        </p>
      </div>

      {/* Search & Multi-Facet Filter Bar */}
      <div className="bg-grey-10 border border-grey-30 p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-6 space-y-1.5">
            <label htmlFor="sch-search" className="font-label text-wordmark-blue block">
              {isAr ? "ابحث بالتخصص أو الدولة أو العنوان" : "Search by Field, Country, or Title"}
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-brand-grey absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="sch-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isAr ? "مثال: فرنسا، دكتوراه، الثقافة..." : "e.g., Belgium, AI, Curatorship..."
                }
                className="w-full ps-10 pe-3 py-2.5 bg-paper border border-grey-30 rounded-[2px] font-ui text-sm text-ink placeholder:text-grey-60"
              />
            </div>
          </div>

          <div className="lg:col-span-4 space-y-1.5">
            <label htmlFor="sch-level" className="font-label text-wordmark-blue block">
              {isAr ? "الدرجة الأكاديمية" : "Academic Level"}
            </label>
            <select
              id="sch-level"
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="w-full px-3 py-2.5 bg-paper border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
            >
              <option value="all">{isAr ? "جميع الدرجات" : "All Levels"}</option>
              <option value={isAr ? "بكالوريوس" : "undergraduate"}>
                {isAr ? "بكالوريوس / جامعي" : "Undergraduate"}
              </option>
              <option value={isAr ? "ماجستير" : "master"}>
                {isAr ? "ماجستير / بحث" : "Master / Research"}
              </option>
              <option value={isAr ? "دكتوراه" : "phd"}>
                {isAr ? "دكتوراه / ما بعد الدكتوراه" : "PhD / Postdoc"}
              </option>
              <option value={isAr ? "مبدع" : "creatives"}>
                {isAr ? "إقامة فنية / مبدعون" : "Early-Career Creatives"}
              </option>
            </select>
          </div>

          <div className="lg:col-span-2 flex items-end">
            <Button variant="secondary" className="w-full" onClick={reset}>
              <RotateCcw className="w-4 h-4" />
              <span>{isAr ? "مسح" : "Reset"}</span>
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-grey-30">
          <span className="font-label text-brand-grey me-1">
            {isAr ? "نوع التمويل:" : "Funding:"}
          </span>
          {(
            [
              { key: "all", en: "All", ar: "الكل" },
              { key: "full", en: "Full Funding", ar: "تمويل كامل" },
              { key: "partial", en: "Partial Funding", ar: "تمويل جزئي" },
            ] as const
          ).map((f) => {
            const active = funding === f.key;
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={active}
                onClick={() => setFunding(f.key)}
                className={`font-ui px-3 py-1.5 text-xs font-bold rounded-[2px] border cursor-pointer transition-colors ${
                  active
                    ? "bg-flag-blue text-paper border-flag-blue"
                    : "bg-paper text-wordmark-blue border-grey-30 hover:border-flag-blue"
                }`}
              >
                {isAr ? f.ar : f.en}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="bg-paper border border-grey-30 p-8 text-center space-y-3">
          <h3 className="font-editorial text-xl font-bold text-wordmark-blue">
            {isAr ? "لم يتم العثور على منح مطابقة" : "No scholarships match your query"}
          </h3>
          <Button variant="secondary" onClick={reset}>
            {isAr ? "إظهار جميع المنح" : "Show All Calls"}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => {
            const showPreview = previewId === item.id;
            return (
              <article
                key={item.id}
                className={`group eucca-card bg-paper border overflow-hidden flex flex-col ${
                  item.featured ? "border-flag-blue" : "border-grey-30"
                }`}
              >
                <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                  <img
                    src={assetPath(item.image)}
                    alt={item.title}
                    className={`w-full h-full object-cover ${getImagePositionClass(item.image)} eucca-img-zoom`}
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <Badge variant={item.fundingType === "full" ? "active" : "planned"}>
                        {item.fundingLabel}
                      </Badge>
                      <span className="font-label text-brand-grey">{item.level}</span>
                    </div>

                    <h3 className="font-editorial text-2xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="font-ui text-xs text-brand-grey">{item.hostSummary}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-grey-20 font-ui text-xs text-ink">
                      <p className="flex items-center gap-2">
                        <Globe className="w-3.5 h-3.5 text-flag-blue shrink-0" />
                        <span>{item.country}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-flag-blue shrink-0" />
                        <span>
                          {isAr ? `الموعد النهائي: ${item.deadline}` : `Deadline: ${item.deadline}`}
                        </span>
                      </p>
                    </div>

                    <p className="font-body text-sm text-ink line-clamp-2">{item.benefitSummary}</p>
                  </div>

                  <div className="space-y-3">
                    {item.slug ? (
                      <Button variant="primary" href={item.slug}>
                        <span>{isAr ? "تفاصيل الزمالة والتقديم" : "View Full Fellowship Details"}</span>
                        <ArrowIcon className="w-4 h-4 eucca-link-arrow" />
                      </Button>
                    ) : (
                      <>
                        <Button
                          variant="secondary"
                          onClick={() => setPreviewId(showPreview ? null : item.id)}
                        >
                          {isAr ? "معاينة نموذج التقديم" : "Preview Application Guide"}
                        </Button>
                        {showPreview && (
                          <div className="p-3 bg-grey-10 border border-grey-30 text-xs font-ui text-ink space-y-2">
                            <p>
                              {isAr
                                ? "استعرض شروط البرنامج الكاملة ومستندات التقديم في صفحة زمالة 2027 الأوروبية."
                                : "Explore full programme terms and dossier requirements in our featured Fellowship 2027."}
                            </p>
                            <Link
                              href={`/${dict.locale}/portals/academic-mobility/scholarships/sample/`}
                              className="inline-flex items-center gap-1 font-bold text-flag-blue hover:underline"
                            >
                              <span>
                                {isAr ? "افتح صفحة زمالة 2027" : "Open Fellowship 2027"}
                              </span>
                              <ArrowIcon className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
