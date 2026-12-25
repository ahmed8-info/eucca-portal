import React from "react";
import { BookOpen } from "lucide-react";
import { normalizeLocale } from "@/data";
import { pagesW3 } from "@/data/pagesW3";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PartnershipForm } from "@/components/interactive/PartnershipForm";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

export default async function PartnershipsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  const isAr = locale === "ar";
  const dir = isAr ? "rtl" : "ltr";
  const content = pagesW3[locale].partnerships;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: isAr ? "الرئيسية" : "Home", href: `/${locale}/` },
          { label: isAr ? "الشراكات" : "Partnerships" },
        ]}
        title={content.heroTitle}
        subtitle={content.heroSubtitle}
      >
        <div className="pt-3">
          <Button variant="reversed" href="#partnership-inquiry">
            {isAr ? "تقدّم بطلب شراكة" : "Submit a Partnership Inquiry"}
          </Button>
        </div>
      </PageHero>

      {/* Why Partner + Summit Photo */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-16 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeader
                overline={content.whyOverline}
                title={content.whyTitle}
                dir={dir}
              />
              <p className="font-body text-ink leading-relaxed">{content.whyBody}</p>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-video w-full overflow-hidden border border-grey-30 bg-grey-10">
                <img
                  src={assetPath("/images/real-parliament-handshake.jpg")}
                  alt={content.heroTitle}
                  className={`w-full h-full object-cover ${getImagePositionClass("/images/real-parliament-handshake.jpg")}`}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.whyPillars.map((p) => (
              <div key={p.num} className="eucca-card-subtle bg-grey-10 border border-grey-30 p-6 space-y-2.5">
                <span className="font-numeral">{p.num}</span>
                <h3 className="font-editorial text-xl font-bold text-wordmark-blue">{p.title}</h3>
                <p className="font-body text-sm text-ink">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Five Partner Types */}
      <section className="bg-grey-10 border-y border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={content.typesOverline}
            title={content.typesTitle}
            dir={dir}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {content.partnerTypes.map((pt) => (
              <div key={pt.num} className="eucca-card-subtle bg-paper border border-grey-30 p-5 space-y-2.5">
                <span className="font-numeral">{pt.num}</span>
                <h3 className="font-editorial text-lg font-bold text-wordmark-blue leading-snug">
                  {pt.title}
                </h3>
                <p className="font-ui text-xs text-ink leading-relaxed">{pt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Cooperation Models */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={content.modelsOverline}
            title={content.modelsTitle}
            dir={dir}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.models.map((m, idx) => (
              <div
                key={m.num}
                className={`group eucca-card bg-paper border overflow-hidden flex flex-col ${
                  idx === 0
                    ? "border-flag-blue border-t-[3px] border-t-brand-gold"
                    : "border-grey-30 border-t-[3px] border-t-flag-blue"
                }`}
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
                    <span className="font-ui text-xs text-brand-grey">{m.format}</span>
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors">{m.title}</h3>
                  <p className="font-body text-sm text-ink">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Institutions Typographic Wall */}
      <section className="bg-grey-10 border-y border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={content.networkOverline}
            title={content.networkTitle}
            dir={dir}
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {content.partnersList.map((inst) => (
              <div
                key={inst.name}
                className="eucca-card-subtle bg-paper border border-grey-30 p-5 flex flex-col items-start gap-2.5"
              >
                <span
                  dir="ltr"
                  className="font-label px-2 py-1 bg-flag-blue-20 text-wordmark-blue font-bold rounded-[2px]"
                >
                  {inst.code}
                </span>
                <div>
                  <p className="font-editorial text-base font-bold text-wordmark-blue">
                    {inst.name}
                  </p>
                  <p className="font-ui text-xs text-brand-grey">{inst.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quarterly Magazine Teaser */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16">
          <div className="bg-wordmark-blue text-paper border-t-[3px] border-brand-gold p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-2">
              <div className="aspect-square w-28 sm:w-32 lg:w-full overflow-hidden border border-paper/20 bg-flag-blue">
                <img
                  src={assetPath("/images/real-parliament-emblem-portrait.jpg")}
                  alt={content.journalTitle}
                  className={`w-full h-full object-cover ${getImagePositionClass("/images/real-parliament-emblem-portrait.jpg")}`}
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <BookOpen className="w-5 h-5 text-paper/85" />
                <span className="font-label text-paper/80">{content.journalOverline}</span>
                <Badge variant="active">{content.journalIssue}</Badge>
              </div>
              <h2 className="font-display text-3xl font-bold">{content.journalTitle}</h2>
              <p className="font-body text-paper/90 max-w-2xl">{content.journalBody}</p>
            </div>
            <div className="lg:col-span-3 flex lg:justify-end">
              <Button variant="reversed" href={`/${locale}/news/sample-article/`}>
                {content.journalCta}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Inquiry Form */}
      <section id="partnership-inquiry" className="scroll-mt-24 bg-grey-10 border-t border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={isAr ? "تعاون معنا" : "Start a Conversation"}
            title={isAr ? "نموذج طلب الشراكة المؤسسية" : "Institutional Partnership Inquiry"}
            dir={dir}
          />
          <div className="max-w-4xl">
            <PartnershipForm locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}
