"use client";

import React, { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import type { AudienceKey, SiteDictionary } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

interface PortalsDirectoryProps {
  dict: SiteDictionary;
}

const AUDIENCE_KEYS: AudienceKey[] = [
  "all",
  "students",
  "researchers",
  "professionals",
  "creatives",
  "entrepreneurs",
  "institutions",
];

const AUDIENCE_LABELS: Record<AudienceKey, { en: string; ar: string }> = {
  all: { en: "All Audiences", ar: "جميع الفئات" },
  students: { en: "Students", ar: "الطلاب" },
  researchers: { en: "Researchers", ar: "الباحثون" },
  professionals: { en: "Professionals", ar: "المهنيون" },
  creatives: { en: "Creatives & Heritage", ar: "المبدعون والثقافة" },
  entrepreneurs: { en: "Entrepreneurs", ar: "رواد الأعمال" },
  institutions: { en: "Institutions & Donors", ar: "المؤسسات والمانحون" },
};

export function PortalsDirectory({ dict }: PortalsDirectoryProps) {
  const isAr = dict.locale === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const [selectedAudience, setSelectedAudience] = useState<AudienceKey>("all");

  const filteredPortals = useMemo(() => {
    if (selectedAudience === "all") return dict.portals;
    return dict.portals.filter((p) => p.audiences.includes(selectedAudience));
  }, [dict.portals, selectedAudience]);

  return (
    <div className="space-y-8">
      {/* Filter Toolbar */}
      <div className="bg-grey-10 border border-grey-30 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="font-label text-wordmark-blue">
            {isAr ? "تصفية البوابات حسب الفئة المستهدفة" : "Filter Portals by Audience"}
          </p>
          <p className="font-ui text-xs text-brand-grey" aria-live="polite">
            {isAr
              ? `عرض ${filteredPortals.length} من ${dict.portals.length} بوابات`
              : `Showing ${filteredPortals.length} of ${dict.portals.length} portals`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label={isAr ? "الفئات" : "Audiences"}>
          {AUDIENCE_KEYS.map((key) => {
            const active = selectedAudience === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedAudience(key)}
                className={`font-ui px-3.5 py-2 text-xs font-bold rounded-[2px] border hover:-translate-y-px transition-all duration-150 cursor-pointer ${
                  active
                    ? "bg-flag-blue text-paper border-flag-blue"
                    : "bg-paper text-wordmark-blue border-grey-30 hover:border-flag-blue"
                }`}
              >
                {AUDIENCE_LABELS[key][dict.locale]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Portal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPortals.map((portal) => {
          const isActive = portal.status === "active";
          return (
            <article
              key={portal.id}
              className={`group ${
                isActive ? "eucca-card border-flag-blue" : "eucca-card-subtle border-grey-30"
              } bg-paper border overflow-hidden flex flex-col`}
            >
              <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                <img
                  src={assetPath(portal.image)}
                  alt={portal.title}
                  className={`w-full h-full object-cover ${getImagePositionClass(portal.image)} eucca-img-zoom`}
                />
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-numeral text-sm">{portal.num}</span>
                    <Badge variant={portal.status}>
                      {isActive ? dict.nav.activeBadge : dict.nav.comingSoonBadge}
                    </Badge>
                  </div>

                  <div className="space-y-1">
                    <h2 className="font-editorial text-2xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors leading-snug">
                      {portal.title}
                    </h2>
                    <p className="font-ui text-xs text-brand-grey" dir={isAr ? "ltr" : "rtl"}>
                      {portal.altTitle}
                    </p>
                  </div>

                  <p className="font-body text-sm text-ink leading-relaxed line-clamp-2">
                    {portal.longDesc}
                  </p>

                  <div className="pt-2 border-t border-grey-20">
                    <p className="font-label text-brand-grey">{portal.audienceLabel}</p>
                  </div>
                </div>

                <div className="pt-1">
                  {isActive && portal.href ? (
                    <Button variant="primary" href={portal.href}>
                      <span>{portal.ctaLabel}</span>
                      <ArrowIcon className="w-4 h-4 eucca-link-arrow" />
                    </Button>
                  ) : (
                    <div className="inline-flex items-center gap-2 px-3 py-2 bg-grey-10 border border-grey-30 rounded-[2px] text-xs font-ui text-brand-grey">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>{portal.ctaLabel}</span>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
