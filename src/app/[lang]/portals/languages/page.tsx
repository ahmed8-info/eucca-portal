import React from "react";
import { CheckCircle2 } from "lucide-react";
import { getDict, normalizeLocale } from "@/data";
import { pagesW2 } from "@/data/pagesW2";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Accordion } from "@/components/ui/Accordion";
import { CtaBand } from "@/components/ui/CtaBand";
import { CertificateSpecimen } from "@/components/brand/CertificateSpecimen";
import { PlacementTestModal } from "@/components/interactive/PlacementTestModal";
import { LanguagesHubInteractive } from "@/components/interactive/LanguagesHubInteractive";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

export default async function LanguagesHubPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  const dict = getDict(locale);
  const isAr = locale === "ar";
  const content = pagesW2[locale].languages;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: isAr ? "الرئيسية" : "Home", href: `/${locale}/` },
          { label: isAr ? "البوابات" : "Portals", href: `/${locale}/portals/` },
          { label: isAr ? "بوابة اللغات" : "Languages Hub" },
        ]}
        title={content.heroTitle}
        subtitle={content.heroSubtitle}
      >
        <div className="flex flex-wrap gap-3 pt-3">
          <Button variant="reversed" href="#course-finder">
            {isAr ? "تصفح الدورات المتاحة" : "Browse Available Courses"}
          </Button>
          <PlacementTestModal locale={locale} triggerVariant="outline-reversed" />
        </div>
      </PageHero>

      {/* Editorial Intro + Seminar Photo */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeader
                overline={content.introOverline}
                title={content.introTitle}
                dir={isAr ? "rtl" : "ltr"}
              />
              <p className="font-body text-ink text-base leading-relaxed">{content.introBody}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  variant="primary"
                  href={`/${locale}/portals/languages/courses/french-a1/`}
                >
                  {isAr ? "استكشف دورة الفرنسية A1" : "Explore French A1 Course"}
                </Button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-video w-full overflow-hidden border border-grey-30 bg-grey-10">
                <img
                  src={assetPath("/images/real-policy-roundtable.jpg")}
                  alt={content.introTitle}
                  className={`w-full h-full object-cover ${getImagePositionClass("/images/real-policy-roundtable.jpg")}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Level CEFR Progression Band */}
      <section className="bg-grey-10 border-y border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-16 space-y-8">
          <SectionHeader
            overline={content.cefrOverline}
            title={content.cefrTitle}
            dir={isAr ? "rtl" : "ltr"}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {content.cefrLevels.map((lvl) => (
              <div key={lvl.code} className="eucca-card-subtle bg-paper border border-grey-30 p-5 space-y-2.5">
                <Badge variant="cefr">{lvl.code}</Badge>
                <h3 className="font-editorial text-lg font-bold text-wordmark-blue">{lvl.name}</h3>
                <p className="font-ui text-xs text-ink leading-relaxed">{lvl.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 24 EU Languages Grid + Course Finder */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20">
          <LanguagesHubInteractive dict={dict} />
        </div>
      </section>

      {/* Three Learning Modes */}
      <section className="bg-grey-10 border-y border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={content.modesOverline}
            title={content.modesTitle}
            dir={isAr ? "rtl" : "ltr"}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.modes.map((m) => (
              <div
                key={m.num}
                className="group eucca-card bg-paper border border-grey-30 overflow-hidden flex flex-col"
              >
                <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                  <img
                    src={assetPath(m.image)}
                    alt={m.title}
                    className={`w-full h-full object-cover ${getImagePositionClass(m.image)} eucca-img-zoom`}
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-numeral">{m.num}</span>
                    <span className="font-ui text-xs text-brand-grey">{m.schedule}</span>
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors">{m.title}</h3>
                  <p className="font-body text-sm text-ink">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certification & Specimen */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeader
                overline={content.certOverline}
                title={content.certTitle}
                dir={isAr ? "rtl" : "ltr"}
              />
              <p className="font-body text-ink">{content.certBody}</p>
              <ul className="space-y-2.5">
                {content.certBullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 font-ui text-sm text-ink">
                    <CheckCircle2 className="w-4 h-4 text-flag-blue shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6">
              <CertificateSpecimen locale={locale} />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-grey-10 border-t border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={content.faqOverline}
            title={content.faqTitle}
            dir={isAr ? "rtl" : "ltr"}
          />
          <Accordion items={dict.euLanguagesFaqs} />
        </div>
      </section>

      <CtaBand
        overline={isAr ? "الخطوة التالية" : "Next Step"}
        title={
          isAr
            ? "استعرض تفاصيل دورة الفرنسية A1 أو تواصل لشراكات الجامعات"
            : "Explore French A1 Foundations or request institutional cohorts"
        }
        primaryLabel={isAr ? "دورة الفرنسية A1" : "Open French A1"}
        primaryHref={`/${locale}/portals/languages/courses/french-a1/`}
        secondaryLabel={isAr ? "الشراكات المؤسسية" : "Partnerships"}
        secondaryHref={`/${locale}/partnerships/`}
      />
    </>
  );
}
