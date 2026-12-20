import React from "react";
import { normalizeLocale } from "@/data";
import { pagesW3 } from "@/data/pagesW3";
import { LoginTabs } from "@/components/interactive/LoginTabs";

export default async function LoginPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  const content = pagesW3[locale].login;

  return (
    <section className="bg-grey-10 min-h-[calc(100vh-220px)] flex items-center">
      <div className="w-full max-w-[1120px] mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-grey-30 bg-paper">
          {/* Authentication Panel */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
            <div className="space-y-3">
              <div className="w-12 h-[3px] bg-brand-gold" />
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-wordmark-blue">
                {content.title}
              </h1>
              <p className="font-body text-sm sm:text-base text-brand-grey leading-relaxed">
                {content.subtitle}
              </p>
            </div>

            <LoginTabs locale={locale} />
          </div>

          {/* Benefits Panel */}
          <aside className="lg:col-span-5 bg-flag-blue text-paper border-t-[3px] lg:border-t-0 lg:border-s-[3px] border-brand-gold p-6 sm:p-10 space-y-6">
            <div className="space-y-2">
              <p className="font-label text-paper/80">{content.benefitsOverline}</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                {content.benefitsTitle}
              </h2>
            </div>

            <ol className="divide-y divide-paper/20 border-t border-paper/20">
              {content.benefits.map((b) => (
                <li key={b.num} className="py-4 flex items-start gap-3.5">
                  <span className="font-ui text-xs font-bold text-paper/80 pt-1 shrink-0" dir="ltr">
                    {b.num}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-editorial text-lg font-bold text-paper leading-snug">
                      {b.title}
                    </h3>
                    <p className="font-ui text-xs text-paper/85 leading-relaxed">{b.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
