"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { pagesW3 } from "@/data/pagesW3";
import type { NewsItem, SiteDictionary } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

interface NewsDirectoryProps {
  dict: SiteDictionary;
}

export function NewsDirectory({ dict }: NewsDirectoryProps) {
  const isAr = dict.locale === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const content = pagesW3[dict.locale].news;

  const [category, setCategory] = useState<"all" | NewsItem["categoryKey"]>("all");
  const [expanded, setExpanded] = useState(false);

  const featured = dict.news[0];

  const pool = useMemo(() => {
    const items = category === "all" ? dict.news.slice(1) : dict.news.filter((n) => n.categoryKey === category);
    return items;
  }, [dict.news, category]);

  const visibleItems = category === "all" && !expanded ? pool.slice(0, 3) : pool;

  return (
    <div className="space-y-12">
      {/* Featured Story */}
      {featured && (
        <article className="group eucca-card bg-paper border border-grey-30 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          <div className="lg:col-span-6 aspect-video lg:aspect-auto overflow-hidden bg-grey-10">
            {featured.image && (
              <img
                src={assetPath(featured.image)}
                alt={featured.title}
                className={`w-full h-full object-cover ${getImagePositionClass(featured.image)} eucca-img-zoom`}
              />
            )}
          </div>
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="w-12 h-[3px] bg-brand-gold eucca-gold-bar" />
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="active">{featured.category}</Badge>
                <span className="font-ui text-xs text-brand-grey inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {featured.date}
                </span>
                <span className="font-ui text-xs text-brand-grey">· {featured.readTime}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors leading-snug">
                {featured.title}
              </h2>
              <p className="font-body text-ink leading-relaxed">{featured.excerpt}</p>
            </div>
            <div>
              <Button variant="primary" href={`/${dict.locale}/news/sample-article/`}>
                <span>{isAr ? "اقرأ المقال كاملاً" : "Read Full Story"}</span>
                <ArrowIcon className="w-4 h-4 eucca-link-arrow" />
              </Button>
            </div>
          </div>
        </article>
      )}

      {/* Category Filters */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label={isAr ? "التصنيفات" : "Categories"}>
            {content.categories.map((cat) => {
              const active = category === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCategory(cat.key);
                    setExpanded(false);
                  }}
                  className={`font-ui px-3.5 py-2 text-xs font-bold rounded-[2px] border cursor-pointer transition-colors ${
                    active
                      ? "bg-flag-blue text-paper border-flag-blue"
                      : "bg-paper text-wordmark-blue border-grey-30 hover:border-flag-blue"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <p className="font-ui text-xs text-brand-grey" aria-live="polite">
            {isAr ? `عرض ${visibleItems.length} أخبار` : `Showing ${visibleItems.length} updates`}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleItems.map((item) => {
            const href = item.slug ?? `/${dict.locale}/news/sample-article/`;
            return (
              <article
                key={item.id}
                className="group eucca-card bg-paper border border-grey-30 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {item.image && (
                    <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                      <img
                        src={assetPath(item.image)}
                        alt={item.title}
                        className={`w-full h-full object-cover ${getImagePositionClass(item.image)} eucca-img-zoom`}
                      />
                    </div>
                  )}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-flag-blue font-bold">{item.category}</span>
                      <span className="font-ui text-xs text-brand-grey">{item.date}</span>
                    </div>
                    <h3 className="font-editorial text-xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors leading-snug">
                      <Link href={href} className="hover:underline">
                        {item.title}
                      </Link>
                    </h3>
                    <p className="font-body text-sm text-ink">{item.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t border-grey-20 flex items-center justify-between font-ui text-xs">
                  <span className="text-brand-grey">{item.readTime}</span>
                  <Link
                    href={href}
                    className="font-bold text-flag-blue inline-flex items-center gap-1 hover:text-wordmark-blue"
                  >
                    <span>{isAr ? "اقرأ المزيد" : "Read more"}</span>
                    <ArrowIcon className="w-3.5 h-3.5 eucca-link-arrow" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Load More Toggle */}
        {category === "all" && pool.length > 3 && (
          <div className="text-center pt-2">
            <Button variant="secondary" onClick={() => setExpanded((v) => !v)}>
              {expanded
                ? isAr
                  ? "عرض أقل"
                  : "Show Less"
                : isAr
                ? `عرض المزيد (${pool.length - 3})`
                : `Load More (${pool.length - 3})`}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
