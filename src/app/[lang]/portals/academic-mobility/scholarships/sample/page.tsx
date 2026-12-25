import React from "react";
import { CheckCircle2 } from "lucide-react";
import { normalizeLocale } from "@/data";
import { pagesW2 } from "@/data/pagesW2";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { ScholarshipApplySidebar } from "@/components/interactive/ScholarshipApplySidebar";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

export default async function ScholarshipDetailPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  const isAr = locale === "ar";
  const content = pagesW2[locale].scholarshipDetail;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: isAr ? "الرئيسية" : "Home", href: `/${locale}/` },
          { label: isAr ? "البوابات" : "Portals", href: `/${locale}/portals/` },
          {
            label: isAr ? "التعليم والمنح" : "Academic Mobility",
            href: `/${locale}/portals/academic-mobility/`,
          },
          { label: isAr ? "زمالة 2027" : "Fellowship 2027" },
        ]}
        title={content.heroTitle}
        subtitle={content.heroSubtitle}
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-paper/20 mt-4">
          {content.pills.map((p) => (
            <div key={p.label} className="space-y-0.5">
              <p className="font-label text-paper/70">{p.label}</p>
              <p className="font-ui text-sm font-bold text-paper">{p.value}</p>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Main Column */}
            <div className="lg:col-span-8 space-y-14">
              {/* Overview */}
              <div className="space-y-5">
                <div className="aspect-video w-full overflow-hidden border border-grey-30 bg-grey-10">
                  <img
                    src={assetPath("/images/real-academic-mou-charter.jpg")}
                    alt={content.heroTitle}
                    className={`w-full h-full object-cover ${getImagePositionClass("/images/real-academic-mou-charter.jpg")}`}
                  />
                </div>
                <SectionHeader
                  overline={content.overviewOverline}
                  title={content.overviewTitle}
                  dir={isAr ? "rtl" : "ltr"}
                />
                <p className="font-body text-ink leading-relaxed">{content.overviewBody}</p>
              </div>

              {/* Eligibility Matrix */}
              <div className="space-y-5">
                <SectionHeader
                  overline={content.eligOverline}
                  title={content.eligTitle}
                  dir={isAr ? "rtl" : "ltr"}
                />
                <div className="overflow-x-auto border border-grey-30">
                  <table className="w-full border-collapse text-start">
                    <thead>
                      <tr className="bg-wordmark-blue text-paper">
                        {content.eligHeaders.map((h) => (
                          <th key={h} className="font-label px-4 py-3 text-start font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-grey-30 font-ui text-sm bg-paper">
                      {content.eligRows.map((row) => (
                        <tr key={row.criterion}>
                          <td className="px-4 py-3 font-bold text-wordmark-blue whitespace-nowrap">
                            {row.criterion}
                          </td>
                          <td className="px-4 py-3 text-ink">{row.requirement}</td>
                          <td className="px-4 py-3 text-brand-grey">{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Financial Benefits */}
              <div className="space-y-5">
                <SectionHeader
                  overline={content.benefitsOverline}
                  title={content.benefitsTitle}
                  dir={isAr ? "rtl" : "ltr"}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {content.benefits.map((b) => (
                    <div key={b.num} className="eucca-card-subtle bg-grey-10 border border-grey-30 p-5 space-y-2">
                      <span className="font-numeral">{b.num}</span>
                      <h3 className="font-editorial text-lg font-bold text-wordmark-blue">
                        {b.title}
                      </h3>
                      <p className="font-ui text-xs text-ink leading-relaxed">{b.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Documents Checklist */}
              <div className="space-y-5">
                <SectionHeader
                  overline={content.docsOverline}
                  title={content.docsTitle}
                  dir={isAr ? "rtl" : "ltr"}
                />
                <ul className="divide-y divide-grey-30 border-y border-grey-30">
                  {content.documents.map((doc) => (
                    <li key={doc} className="py-3.5 flex items-start gap-3 font-ui text-sm text-ink">
                      <CheckCircle2 className="w-4 h-4 text-flag-blue shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Selection Timeline */}
              <div className="space-y-5">
                <SectionHeader
                  overline={content.timelineOverline}
                  title={content.timelineTitle}
                  dir={isAr ? "rtl" : "ltr"}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {content.timeline.map((t) => (
                    <div
                      key={t.step}
                      className="eucca-card-subtle bg-paper border border-grey-30 border-t-[3px] border-t-flag-blue p-5 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-flag-blue font-bold">{t.step}</span>
                        <span className="font-ui text-xs text-brand-grey">{t.date}</span>
                      </div>
                      <h3 className="font-editorial text-lg font-bold text-wordmark-blue">
                        {t.title}
                      </h3>
                      <p className="font-ui text-xs text-ink">{t.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visa & Consular Liaison Card */}
              <div className="bg-flag-blue-20/25 border border-flag-blue p-6 sm:p-8 space-y-4">
                <h2 className="font-display text-2xl font-bold text-wordmark-blue">
                  {content.visaTitle}
                </h2>
                <p className="font-body text-sm text-ink leading-relaxed">{content.visaBody}</p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="secondary" href={`/${locale}/cairo/`}>
                    {isAr ? "إرشادات فرع القاهرة" : "Cairo Hub Guidance"}
                  </Button>
                  <Button variant="secondary" href={`/${locale}/branches/`}>
                    {isAr ? "جميع الفروع" : "All Branches"}
                  </Button>
                </div>
              </div>
            </div>

            {/* Sticky Apply Sidebar */}
            <div className="lg:col-span-4">
              <ScholarshipApplySidebar locale={locale} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        overline={isAr ? "استعد للتقديم" : "Prepare Your Dossier"}
        title={
          isAr
            ? "هل تحتاج أولاً إلى شهادة لغة CEFR B2؟"
            : "Need a CEFR B2 language credential before applying?"
        }
        primaryLabel={isAr ? "استكشف بوابة اللغات" : "Explore Languages Hub"}
        primaryHref={`/${locale}/portals/languages/`}
        secondaryLabel={isAr ? "جميع المنح" : "All Scholarships"}
        secondaryHref={`/${locale}/portals/academic-mobility/`}
      />
    </>
  );
}
