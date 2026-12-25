import React from "react";
import { normalizeLocale } from "@/data";
import { pagesW2 } from "@/data/pagesW2";
import { PageHero } from "@/components/ui/PageHero";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Accordion } from "@/components/ui/Accordion";
import { CtaBand } from "@/components/ui/CtaBand";
import { CertificateSpecimen } from "@/components/brand/CertificateSpecimen";
import { CourseEnrollmentSidebar } from "@/components/interactive/CourseEnrollmentSidebar";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

export default async function FrenchA1CoursePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  const isAr = locale === "ar";
  const content = pagesW2[locale].frenchCourse;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: isAr ? "الرئيسية" : "Home", href: `/${locale}/` },
          { label: isAr ? "البوابات" : "Portals", href: `/${locale}/portals/` },
          { label: isAr ? "بوابة اللغات" : "Languages Hub", href: `/${locale}/portals/languages/` },
          { label: isAr ? "الفرنسية A1" : "French A1" },
        ]}
        title={content.heroTitle}
        subtitle={content.heroSubtitle}
      >
        <div className="pt-3 flex flex-wrap items-center gap-3">
          <Badge variant="cefr" className="border-paper">
            CEFR A1
          </Badge>
          <span className="font-label text-paper/80">
            {isAr ? "بوابة اللغات الأوروبية · تسجيل مفتوح" : "European Languages Hub · Open Enrollment"}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-paper/20 mt-4">
          {content.meta.map((m) => (
            <div key={m.label} className="space-y-0.5">
              <p className="font-label text-paper/70">{m.label}</p>
              <p className="font-ui text-sm font-bold text-paper">{m.value}</p>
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
                    src={assetPath("/images/real-eu-interpreting-room.jpg")}
                    alt={content.heroTitle}
                    className={`w-full h-full object-cover ${getImagePositionClass("/images/real-eu-interpreting-room.jpg")}`}
                  />
                </div>
                <SectionHeader
                  overline={content.overviewOverline}
                  title={content.overviewTitle}
                  dir={isAr ? "rtl" : "ltr"}
                />
                <p className="font-body text-ink leading-relaxed">{content.overviewBody}</p>
              </div>

              {/* Learning Outcomes */}
              <div className="space-y-5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-wordmark-blue">
                  {content.outcomesTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {content.outcomes.map((o) => (
                    <div key={o.num} className="eucca-card-subtle bg-grey-10 border border-grey-30 p-5 space-y-2">
                      <span className="font-numeral">{o.num}</span>
                      <h3 className="font-editorial text-lg font-bold text-wordmark-blue">
                        {o.title}
                      </h3>
                      <p className="font-ui text-xs text-ink leading-relaxed">{o.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Syllabus Accordion */}
              <div className="space-y-5">
                <SectionHeader
                  overline={content.syllabusOverline}
                  title={content.syllabusTitle}
                  dir={isAr ? "rtl" : "ltr"}
                />
                <Accordion items={content.syllabus} defaultOpenIndex={0} />
              </div>

              {/* Upcoming Intakes Table */}
              <div className="space-y-5">
                <SectionHeader
                  overline={content.intakesOverline}
                  title={content.intakesTitle}
                  dir={isAr ? "rtl" : "ltr"}
                />
                <div className="overflow-x-auto border border-grey-30">
                  <table className="w-full border-collapse text-start">
                    <thead>
                      <tr className="bg-wordmark-blue text-paper">
                        {content.intakeHeaders.map((h) => (
                          <th key={h} className="font-label px-4 py-3 text-start font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-grey-30 font-ui text-sm bg-paper">
                      {content.intakeRows.map((row) => (
                        <tr key={row.date}>
                          <td className="px-4 py-3 font-bold text-flag-blue whitespace-nowrap">
                            {row.date}
                          </td>
                          <td className="px-4 py-3 text-wordmark-blue whitespace-nowrap">
                            {row.mode}
                          </td>
                          <td className="px-4 py-3 text-ink">{row.location}</td>
                          <td className="px-4 py-3 text-brand-grey whitespace-nowrap">
                            {row.status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Certification Specimen */}
              <div className="space-y-5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-wordmark-blue">
                  {content.certTitle}
                </h2>
                <p className="font-body text-ink">{content.certBody}</p>
                <CertificateSpecimen locale={locale} />
              </div>
            </div>

            {/* Sticky Enrollment Sidebar */}
            <div className="lg:col-span-4">
              <CourseEnrollmentSidebar locale={locale} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        overline={isAr ? "توسيع البحث" : "Continue Exploring"}
        title={
          isAr
            ? "تصفح جميع اللغات الأوروبية الـ 24 أو استكشف المنح الدراسية"
            : "Browse all 24 European languages or explore academic mobility grants"
        }
        primaryLabel={isAr ? "العودة لبوابة اللغات" : "Back to Languages Hub"}
        primaryHref={`/${locale}/portals/languages/`}
        secondaryLabel={isAr ? "المنح والتبادل" : "Academic Mobility"}
        secondaryHref={`/${locale}/portals/academic-mobility/`}
      />
    </>
  );
}
