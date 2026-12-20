"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Search, X } from "lucide-react";
import type { SiteDictionary } from "@/data/types";
import { Badge } from "@/components/ui/Badge";

interface SearchModalProps {
  dict: SiteDictionary;
  isOpen: boolean;
  onClose: () => void;
}

interface SearchHit {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  href: string;
}

const QUICK_QUERIES = {
  en: ["French", "Fellowship", "Cairo", "Languages"],
  ar: ["الفرنسية", "زمالة", "القاهرة", "اللغات"],
};

export function SearchModal({ dict, isOpen, onClose }: SearchModalProps) {
  const isAr = dict.locale === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setQuery("");
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const allItems = useMemo<SearchHit[]>(() => {
    const base = `/${dict.locale}`;
    const portals: SearchHit[] = dict.portals.map((p) => ({
      id: `portal-${p.id}`,
      group: isAr ? "البوابات" : "Portals",
      title: p.title,
      subtitle: `${p.num} · ${p.shortDesc}`,
      href: p.href ?? `${base}/portals/`,
    }));
    const courses: SearchHit[] = dict.courses.map((c) => ({
      id: `course-${c.id}`,
      group: isAr ? "الدورات اللغوية" : "Courses",
      title: c.title,
      subtitle: `${c.languageName} · ${c.level} · ${c.modeLabel}`,
      href: c.slug ?? `${base}/portals/languages/`,
    }));
    const scholarships: SearchHit[] = dict.scholarships.map((s) => ({
      id: `sch-${s.id}`,
      group: isAr ? "المنح والزمالات" : "Scholarships",
      title: s.title,
      subtitle: `${s.fundingLabel} · ${s.country} · ${s.level}`,
      href: s.slug ?? `${base}/portals/academic-mobility/`,
    }));
    const branches: SearchHit[] = dict.branches.map((b) => ({
      id: `branch-${b.id}`,
      group: isAr ? "الفروع والمكاتب" : "Branches",
      title: b.name,
      subtitle: `${b.city}, ${b.country} · ${b.statusLabel}`,
      href: b.href ?? `${base}/branches/`,
    }));
    const news: SearchHit[] = dict.news.map((n) => ({
      id: `news-${n.id}`,
      group: isAr ? "الأخبار" : "News",
      title: n.title,
      subtitle: `${n.category} · ${n.date}`,
      href: n.slug ?? `${base}/news/`,
    }));
    return [...portals, ...courses, ...scholarships, ...branches, ...news];
  }, [dict, isAr]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, SearchHit[]>();
    for (const hit of matches) {
      const list = map.get(hit.group) ?? [];
      list.push(hit);
      map.set(hit.group, list);
    }
    return Array.from(map.entries());
  }, [matches]);

  if (!isOpen) return null;

  const base = `/${dict.locale}`;
  const shortcuts = [
    { label: isAr ? "بوابة اللغات الأوروبية" : "European Languages Hub", href: `${base}/portals/languages/` },
    { label: isAr ? "المنح والتبادل الأكاديمي" : "Academic Mobility & Grants", href: `${base}/portals/academic-mobility/` },
    { label: isAr ? "مركز القاهرة الإقليمي" : "Cairo Regional Centre", href: `${base}/cairo/` },
    { label: isAr ? "الشراكات المؤسسية" : "Institutional Partnerships", href: `${base}/partnerships/` },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/50 flex items-start justify-center pt-16 sm:pt-24 px-4 eucca-backdrop-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? "البحث في البوابة" : "Search EU.C.C.A"}
    >
      <div
        className="w-full max-w-[720px] bg-paper border border-flag-blue border-t-[3px] border-t-brand-gold max-h-[82vh] flex flex-col overflow-hidden eucca-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="p-4 sm:p-5 border-b border-grey-30 flex items-center gap-3">
          <Search className="w-5 h-5 text-flag-blue shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAr
                ? "ابحث في البوابات والدورات والمنح والفروع والأخبار..."
                : "Search portals, courses, scholarships, branches, and news..."
            }
            className="flex-1 bg-transparent font-ui text-sm sm:text-base text-ink placeholder:text-grey-60 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.nav.closeLabel}
            className="p-1.5 text-wordmark-blue hover:bg-grey-10 rounded-[2px] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results / Quick Links Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          {!query.trim() ? (
            <>
              <div className="space-y-3">
                <p className="font-label text-brand-grey">
                  {isAr ? "عمليات بحث سريعة" : "Quick Searches"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_QUERIES[dict.locale].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="font-ui px-3.5 py-2 text-xs font-bold bg-grey-10 text-wordmark-blue border border-grey-30 hover:border-flag-blue hover:-translate-y-px rounded-[2px] cursor-pointer transition-all duration-150"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-grey-20">
                <p className="font-label text-brand-grey">
                  {isAr ? "وصول سريع للبوابات الرئيسية" : "Direct Shortcuts"}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {shortcuts.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      onClick={onClose}
                      className="group eucca-card-subtle p-3.5 bg-paper border border-grey-30 flex items-center justify-between gap-3"
                    >
                      <span className="font-ui text-sm font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors">{s.label}</span>
                      <ArrowIcon className="w-4 h-4 text-flag-blue shrink-0 eucca-link-arrow" />
                    </Link>
                  ))}
                </div>
              </div>
            </>
          ) : matches.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="font-editorial text-xl font-bold text-wordmark-blue">
                {isAr ? "لا توجد نتائج مطابقة" : "No matching results found"}
              </p>
              <p className="font-ui text-xs text-brand-grey">
                {isAr
                  ? "جرّب البحث بكلمة أخرى مثل: الفرنسية، القاهرة، أو زمالة."
                  : "Try another term such as French, Cairo, Fellowship, or Languages."}
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <p className="font-ui text-xs text-brand-grey" aria-live="polite">
                {isAr
                  ? `تم العثور على ${matches.length} نتيجة لـ "${query.trim()}"`
                  : `Found ${matches.length} result${matches.length === 1 ? "" : "s"} for "${query.trim()}"`}
              </p>

              {grouped.map(([groupName, items]) => (
                <div key={groupName} className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <Badge variant="active">{groupName}</Badge>
                    <span className="font-ui text-xs text-brand-grey">{items.length}</span>
                  </div>
                  <div className="divide-y divide-grey-20 border border-grey-30">
                    {items.map((hit) => (
                      <Link
                        key={hit.id}
                        href={hit.href}
                        onClick={onClose}
                        className="group p-3.5 bg-paper hover:bg-grey-10 flex items-center justify-between gap-4 transition-colors"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <p className="font-editorial text-base font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors truncate">
                            {hit.title}
                          </p>
                          <p className="font-ui text-xs text-brand-grey truncate">{hit.subtitle}</p>
                        </div>
                        <ArrowIcon className="w-4 h-4 text-flag-blue shrink-0 eucca-link-arrow" />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
