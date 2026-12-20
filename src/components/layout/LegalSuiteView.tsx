import React from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { pagesW3, type LegalTabKey } from "@/data/pagesW3";
import type { Locale } from "@/data/types";
import { PageHero } from "@/components/ui/PageHero";
import { CookiePreferencesTrigger } from "@/components/interactive/CookiePreferencesTrigger";

interface LegalSuiteViewProps {
  locale: Locale;
  activeTab: LegalTabKey;
}

const TAB_ORDER: LegalTabKey[] = ["privacy", "cookies", "accessibility", "terms"];

export function LegalSuiteView({ locale, activeTab }: LegalSuiteViewProps) {
  const isAr = locale === "ar";
  const allLegal = pagesW3[locale].legal;
  const current = allLegal[activeTab];

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: isAr ? "الرئيسية" : "Home", href: `/${locale}/` },
          { label: isAr ? "السياسات القانونية" : "Legal" },
          { label: current.tabLabel },
        ]}
        title={current.heroTitle}
        subtitle={current.heroSubtitle}
      >
        <p className="font-label text-paper/75 pt-2">{current.updated}</p>
      </PageHero>

      {/* Unified Tabbed Navigation */}
      <div className="bg-grey-10 border-b border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 flex flex-wrap gap-1 overflow-x-auto">
          {TAB_ORDER.map((key) => {
            const active = key === activeTab;
            return (
              <Link
                key={key}
                href={`/${locale}/${key}/`}
                aria-current={active ? "page" : undefined}
                className={`font-ui px-5 py-4 text-sm font-bold border-b-[3px] whitespace-nowrap transition-colors ${
                  active
                    ? "text-flag-blue border-brand-gold bg-paper"
                    : "text-brand-grey border-transparent hover:text-wordmark-blue"
                }`}
              >
                {allLegal[key].tabLabel}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Document Body */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-16">
          <div className="max-w-3xl space-y-10">
            {current.sections.map((sec) => (
              <article key={sec.heading} className="space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-wordmark-blue">
                  {sec.heading}
                </h2>
                <p className="font-body text-ink leading-relaxed">{sec.body}</p>
                {sec.bullets && (
                  <ul className="space-y-2.5 pt-1">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 font-ui text-sm text-ink">
                        <CheckCircle2 className="w-4 h-4 text-flag-blue shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}

            {activeTab === "cookies" && (
              <div className="pt-4 border-t border-grey-30">
                <CookiePreferencesTrigger locale={locale} />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
