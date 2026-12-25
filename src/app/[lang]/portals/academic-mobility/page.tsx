import React from "react";
import { Building2 } from "lucide-react";
import { getDict, normalizeLocale } from "@/data";
import { pagesW2 } from "@/data/pagesW2";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { CtaBand } from "@/components/ui/CtaBand";
import { AcademicMobilityInteractive } from "@/components/interactive/AcademicMobilityInteractive";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

export default async function AcademicMobilityPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  const dict = getDict(locale);
  const isAr = locale === "ar";
  const content = pagesW2[locale].mobility;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: isAr ? "الرئيسية" : "Home", href: `/${locale}/` },
          { label: isAr ? "البوابات" : "Portals", href: `/${locale}/portals/` },
          { label: isAr ? "التعليم والمنح" : "Academic Mobility" },
        ]}
        title={content.heroTitle}
        subtitle={content.heroSubtitle}
      >
        <div className="flex flex-wrap gap-3 pt-3">
          <Button variant="reversed" href="#scholarship-finder">
            {isAr ? "ابحث في المنح" : "Search Scholarships"}
          </Button>
          <Button
            variant="outline-reversed"
            href={`/${locale}/portals/academic-mobility/scholarships/sample/`}
          >
            {isAr ? "زمالة 2027 الأوروبية" : "View Fellowship 2027"}
          </Button>
        </div>
      </PageHero>

      {/* Overview + Courtyard Photo */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeader
                overline={content.introOverline}
                title={content.introTitle}
                dir={isAr ? "rtl" : "ltr"}
              />
              <p className="font-body text-ink leading-relaxed">{content.introBody}</p>
              <div className="grid grid-cols-3 gap-4 pt-2 border-t border-grey-30">
                {content.highlights.map((h) => (
                  <div key={h.label} className="space-y-0.5">
                    <p className="font-display text-3xl font-bold text-flag-blue">{h.value}</p>
                    <p className="font-label text-brand-grey">{h.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-video w-full overflow-hidden border border-grey-30 bg-grey-10">
                <img
                  src={assetPath("/images/real-academic-mou-charter.jpg")}
                  alt={content.introTitle}
                  className={`w-full h-full object-cover ${getImagePositionClass("/images/real-academic-mou-charter.jpg")}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Scholarship Search & Filter */}
      <section className="bg-grey-10 border-y border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20">
          <AcademicMobilityInteractive dict={dict} />
        </div>
      </section>

      {/* Partner Universities Teaser */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={content.uniOverline}
            title={content.uniTitle}
            dir={isAr ? "rtl" : "ltr"}
          />
          <p className="font-ui text-xs text-brand-grey">{content.uniNote}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.universities.map((u) => (
              <div
                key={u.name}
                className="group eucca-card bg-grey-10 border border-grey-30 overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                  <img
                    src={assetPath(u.image)}
                    alt={u.name}
                    className={`w-full h-full object-cover ${getImagePositionClass(u.image)} eucca-img-zoom`}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <Building2 className="w-4 h-4 text-flag-blue" />
                      <Badge variant="planned">{u.country}</Badge>
                    </div>
                    <h3 className="font-editorial text-lg font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors">{u.name}</h3>
                    <p className="font-ui text-xs text-ink">{u.focus}</p>
                  </div>
                  <p className="font-label text-brand-grey pt-2 border-t border-grey-30">
                    {u.seats}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exchange Tracks */}
      <section className="bg-grey-10 border-y border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={content.tracksOverline}
            title={content.tracksTitle}
            dir={isAr ? "rtl" : "ltr"}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.tracks.map((tr) => (
              <div
                key={tr.num}
                className="group eucca-card bg-paper border border-grey-30 overflow-hidden flex flex-col"
              >
                <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                  <img
                    src={assetPath(tr.image)}
                    alt={tr.title}
                    className={`w-full h-full object-cover ${getImagePositionClass(tr.image)} eucca-img-zoom`}
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-numeral">{tr.num}</span>
                    <span className="font-ui text-xs text-brand-grey">{tr.duration}</span>
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors">{tr.title}</h3>
                  <p className="font-body text-sm text-ink">{tr.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qualification Recognition & 4-Step Flow */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20 space-y-10">
          <SectionHeader
            overline={content.recogOverline}
            title={content.recogTitle}
            dir={isAr ? "rtl" : "ltr"}
          />
          <p className="font-body text-ink max-w-3xl">{content.recogBody}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.flowSteps.map((s) => (
              <div
                key={s.step}
                className="eucca-card-subtle bg-paper border border-grey-30 border-t-[3px] border-t-flag-blue p-5 space-y-2"
              >
                <span className="font-numeral">{s.step}</span>
                <h3 className="font-editorial text-lg font-bold text-wordmark-blue">{s.title}</h3>
                <p className="font-ui text-xs text-ink leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-grey-10 border-t border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={content.faqOverline}
            title={content.faqTitle}
            dir={isAr ? "rtl" : "ltr"}
          />
          <Accordion items={dict.mobilityFaqs} />
        </div>
      </section>

      <CtaBand
        overline={isAr ? "دعوة مفتوحة" : "Featured Open Call"}
        title={
          isAr
            ? "اطلع على تفاصيل الزمالة الأوروبية للثقافة واللغات 2027"
            : "Explore the European Cultural & Linguistic Fellowship 2027"
        }
        primaryLabel={isAr ? "تفاصيل الزمالة" : "Open Fellowship Detail"}
        primaryHref={`/${locale}/portals/academic-mobility/scholarships/sample/`}
        secondaryLabel={isAr ? "حساب EUCCA ID" : "EUCCA ID Sign In"}
        secondaryHref={`/${locale}/login/`}
      />
    </>
  );
}
