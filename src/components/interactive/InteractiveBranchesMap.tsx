"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Globe2, MapPin } from "lucide-react";
import { pagesW3 } from "@/data/pagesW3";
import type { RegionKey, SiteDictionary } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

interface InteractiveBranchesMapProps {
  dict: SiteDictionary;
}

const REGION_ORDER: RegionKey[] = ["all", "europe", "mena", "africa", "asia", "americas"];

export function InteractiveBranchesMap({ dict }: InteractiveBranchesMapProps) {
  const isAr = dict.locale === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const content = pagesW3[dict.locale].branches;

  const [region, setRegion] = useState<RegionKey>("all");
  const [selectedId, setSelectedId] = useState<string>("cairo");

  const filteredBranches = useMemo(() => {
    if (region === "all") return dict.branches;
    return dict.branches.filter((b) => b.region === region);
  }, [dict.branches, region]);

  const activeBranch = useMemo(() => {
    const found = filteredBranches.find((b) => b.id === selectedId);
    return found ?? filteredBranches[0] ?? dict.branches[0];
  }, [filteredBranches, selectedId, dict.branches]);

  const handleRegionChange = (next: RegionKey) => {
    setRegion(next);
    const matching = next === "all" ? dict.branches : dict.branches.filter((b) => b.region === next);
    const preferred = matching.find((b) => b.id === "cairo") ?? matching[0];
    if (preferred) setSelectedId(preferred.id);
  };

  return (
    <div className="space-y-10">
      {/* Region Filter Chips */}
      <div className="bg-grey-10 border border-grey-30 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="font-label text-wordmark-blue">
            {isAr ? "تصفية الشبكة حسب الإقليم" : "Filter Network by Region"}
          </p>
          <p className="font-ui text-xs text-brand-grey" aria-live="polite">
            {isAr
              ? `عرض ${filteredBranches.length} من ${dict.branches.length} مركزاً ومكتباً`
              : `Showing ${filteredBranches.length} of ${dict.branches.length} hubs & offices`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label={isAr ? "المناطق" : "Regions"}>
          {REGION_ORDER.map((r) => {
            const active = region === r;
            return (
              <button
                key={r}
                type="button"
                aria-pressed={active}
                onClick={() => handleRegionChange(r)}
                className={`font-ui px-3.5 py-2 text-xs font-bold rounded-[2px] border cursor-pointer transition-colors ${
                  active
                    ? "bg-flag-blue text-paper border-flag-blue"
                    : "bg-paper text-wordmark-blue border-grey-30 hover:border-flag-blue"
                }`}
              >
                {content.regionLabels[r]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Schematic World Map + Live Preview Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-3">
          {/* Keep dir="ltr" strictly on geographic canvas so West->East mapX stays accurate */}
          <div
            dir="ltr"
            className="relative aspect-[2/1] w-full bg-grey-10 border border-grey-30 overflow-hidden"
            aria-label={isAr ? "خريطة الفروع العالمية التفاعلية" : "Interactive Global Branches Map"}
          >
            <svg
              viewBox="0 0 1000 500"
              className="w-full h-full block"
              aria-hidden="true"
            >
              {/* Subtle lat/lon graticule */}
              <g stroke="#d0d1d0" strokeWidth="0.7" opacity="0.6">
                <line x1="0" y1="125" x2="1000" y2="125" />
                <line x1="0" y1="250" x2="1000" y2="250" />
                <line x1="0" y1="375" x2="1000" y2="375" />
                <line x1="250" y1="0" x2="250" y2="500" />
                <line x1="500" y1="0" x2="500" y2="500" />
                <line x1="750" y1="0" x2="750" y2="500" />
              </g>

              {/* Minimalist Continental Silhouettes */}
              <g fill="#e0e0e0" stroke="#c1c1c1" strokeWidth="1.2">
                {/* North & Central America */}
                <path d="M80,75 L250,55 L295,125 L255,190 L220,235 L205,275 L175,265 L140,210 L105,165 L65,125 Z" />
                {/* Greenland */}
                <path d="M315,40 L390,32 L405,82 L345,105 Z" />
                {/* South America */}
                <path d="M235,290 L315,300 L355,355 L325,440 L285,465 L255,415 L235,345 Z" />
                {/* Europe */}
                <path d="M445,190 L470,115 L545,88 L595,112 L590,185 L540,198 L495,192 Z" />
                {/* Africa */}
                <path d="M435,215 L575,215 L620,265 L605,365 L555,420 L515,390 L485,305 L435,275 Z" />
                {/* Asia */}
                <path d="M585,105 L815,85 L905,155 L880,235 L805,275 L735,285 L685,245 L625,255 L585,200 Z" />
                {/* Japan */}
                <path d="M862,178 L882,175 L880,212 L860,215 Z" />
                {/* Maritime SE Asia / Indonesia */}
                <path d="M760,325 L845,320 L850,350 L765,352 Z" />
                {/* Australia */}
                <path d="M785,375 L895,370 L910,435 L825,445 L775,418 Z" />
              </g>
            </svg>

            {/* Clickable Branch Pins */}
            {filteredBranches.map((b) => {
              const isSelected = activeBranch.id === b.id;
              const pinStyle = isSelected
                ? "w-4 h-4 bg-wordmark-blue border-2 border-paper ring-2 ring-flag-blue z-20"
                : b.status === "hq" || b.status === "flagship"
                ? "w-3.5 h-3.5 bg-flag-blue border-2 border-paper z-10 hover:scale-125"
                : b.status === "office"
                ? "w-3 h-3 bg-flag-blue-80 border border-paper hover:scale-125"
                : "w-2.5 h-2.5 bg-paper border-2 border-flag-blue-60 hover:scale-125";

              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSelectedId(b.id)}
                  title={`${b.city} — ${b.statusLabel}`}
                  aria-label={`${b.name}, ${b.city}`}
                  aria-pressed={isSelected}
                  style={{ left: `${b.mapX}%`, top: `${b.mapY}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform cursor-pointer ${pinStyle}`}
                />
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-ui text-xs text-brand-grey">
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-flag-blue border border-paper inline-block" />
              {content.legend.hq} / {content.legend.flagship}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-flag-blue-80 inline-block" />
              {content.legend.office}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-paper border-2 border-flag-blue-60 inline-block" />
              {content.legend.planned}
            </span>
          </div>
        </div>

        {/* Live Selected Branch Preview Card */}
        <aside
          dir={dict.dir}
          className="group lg:col-span-4 bg-paper border-2 border-flag-blue overflow-hidden flex flex-col"
        >
          <div key={activeBranch.id} className="eucca-fade-in">
            <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
              <img
                src={assetPath(activeBranch.image)}
                alt={`${activeBranch.name} — ${activeBranch.city}`}
                className={`w-full h-full object-cover ${getImagePositionClass(activeBranch.image)} eucca-img-zoom`}
              />
            </div>
            <div className="p-6 space-y-5">
              <div className="space-y-3">
                <div className="w-10 h-[3px] bg-brand-gold eucca-gold-bar" />
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant={
                      activeBranch.status === "hq" || activeBranch.status === "flagship"
                        ? "cefr"
                        : activeBranch.status === "office"
                        ? "active"
                        : "planned"
                    }
                  >
                    {activeBranch.statusLabel}
                  </Badge>
                  <span className="font-ui text-xs text-flag-blue font-bold" dir="ltr">
                    {activeBranch.slugUrl}
                  </span>
                </div>

                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-bold text-wordmark-blue leading-snug">
                    {activeBranch.name}
                  </h2>
                  <p className="font-ui text-xs text-brand-grey inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-flag-blue shrink-0" />
                    <span>
                      {activeBranch.city}, {activeBranch.country}
                    </span>
                  </p>
                </div>

                <p className="font-body text-sm text-ink leading-relaxed">{activeBranch.summary}</p>
              </div>

              <div className="pt-3 border-t border-grey-20 flex items-center justify-between gap-2 font-ui text-xs">
                <span className="text-brand-grey inline-flex items-center gap-1.5">
                  <Globe2 className="w-3.5 h-3.5 text-flag-blue" />
                  {isAr ? "اللغات:" : "Languages:"}
                </span>
                <span className="font-bold text-wordmark-blue" dir="ltr">
                  {activeBranch.languages}
                </span>
              </div>

              {activeBranch.href ? (
                <Button variant="primary" href={activeBranch.href} className="w-full">
                  <span>{isAr ? "زيارة صفحة فرع القاهرة" : "Visit Cairo Branch"}</span>
                  <ArrowIcon className="w-4 h-4 eucca-link-arrow" />
                </Button>
              ) : (
                <Button variant="secondary" href={`/${dict.locale}/contact/`} className="w-full">
                  <span>{isAr ? "تواصل مع الأمانة العامة" : "Contact Secretariat"}</span>
                  <ArrowIcon className="w-4 h-4 eucca-link-arrow" />
                </Button>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Directory Table */}
      <div className="overflow-x-auto bg-paper border border-grey-30">
        <table className="w-full border-collapse text-start">
          <thead>
            <tr className="bg-wordmark-blue text-paper">
              <th className="font-label px-4 py-3 text-start font-bold">
                {isAr ? "المركز / المكتب" : "Centre / Office"}
              </th>
              <th className="font-label px-4 py-3 text-start font-bold">
                {isAr ? "المدينة والدولة" : "City & Country"}
              </th>
              <th className="font-label px-4 py-3 text-start font-bold">
                {isAr ? "اللغات" : "Languages"}
              </th>
              <th className="font-label px-4 py-3 text-start font-bold">
                {isAr ? "الحالة" : "Status"}
              </th>
              <th className="font-label px-4 py-3 text-start font-bold">
                {isAr ? "الموقع" : "Portal"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-grey-30 font-ui text-sm">
            {filteredBranches.map((b) => {
              const isSelected = activeBranch.id === b.id;
              return (
                <tr
                  key={b.id}
                  onClick={() => setSelectedId(b.id)}
                  className={`cursor-pointer transition-colors ${
                    isSelected ? "bg-flag-blue-20/30" : "hover:bg-grey-10/60"
                  }`}
                >
                  <td className="px-4 py-3 font-bold text-wordmark-blue whitespace-nowrap">
                    {b.name}
                  </td>
                  <td className="px-4 py-3 text-ink whitespace-nowrap">
                    {b.city}, {b.country}
                  </td>
                  <td className="px-4 py-3 text-brand-grey whitespace-nowrap" dir="ltr">
                    {b.languages}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Badge
                      variant={
                        b.status === "hq" || b.status === "flagship"
                          ? "cefr"
                          : b.status === "office"
                          ? "active"
                          : "planned"
                      }
                    >
                      {b.statusLabel}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap" dir="ltr">
                    {b.href ? (
                      <Link
                        href={b.href}
                        onClick={(e) => e.stopPropagation()}
                        className="font-bold text-flag-blue hover:underline"
                      >
                        {b.slugUrl}
                      </Link>
                    ) : (
                      <span className="text-brand-grey">{b.slugUrl}</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
