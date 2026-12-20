import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Building2, Calendar, Clock, Globe2, ShieldCheck } from "lucide-react";
import { getDict, normalizeLocale } from "@/data";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { NewsletterForm } from "@/components/interactive/NewsletterForm";
import { assetPath } from "@/lib/assetPath";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  const dict = getDict(locale);
  const isAr = locale === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <>
      {/* 01 · Split Hero (Flag Blue, Photo without logo overlay) */}
      <section className="bg-flag-blue text-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 eucca-fade-in">
              <div className="w-16 h-[3px] bg-brand-gold" />
              <p className="font-label text-paper/85">{dict.home.eyebrow}</p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.12] max-w-3xl">
                {dict.home.h1}
              </h1>
              <p className="font-body text-paper/90 text-base sm:text-lg max-w-2xl leading-relaxed">
                {dict.home.subheadline}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="reversed" href={`/${locale}/portals/`}>
                  <span>{dict.home.ctaExplore}</span>
                  <ArrowIcon className="w-4 h-4" />
                </Button>
                <Button variant="outline-reversed" href={`/${locale}/partnerships/`}>
                  {dict.home.ctaPartner}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="group space-y-2.5">
                <div className="aspect-video w-full overflow-hidden border border-paper/20 bg-wordmark-blue">
                  <img
                    src={assetPath("/images/hero-europe-architecture.jpg")}
                    alt={
                      isAr
                        ? "عمارة مؤسسية أوروبية حديثة بإضاءة طبيعية باردة"
                        : "Contemporary European institutional architecture in calm daylight"
                    }
                    className="w-full h-full object-cover eucca-img-zoom"
                  />
                </div>
                <figcaption className="font-label text-paper/75">
                  {isAr
                    ? "المجلس الأوروبي للشؤون الثقافية · بروكسل · باريس · القاهرة"
                    : "European Council for Culture Affairs · Brussels · Paris · Cairo"}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · Key Figures Strip */}
      <section className="bg-grey-10 border-y border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
            {dict.home.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="space-y-1 p-3 -m-3 border border-transparent hover:border-grey-30 hover:bg-paper hover:-translate-y-0.5 transition-all duration-200"
              >
                <p className="font-display text-3xl sm:text-4xl font-bold text-wordmark-blue">
                  <span dir="ltr" className="inline-block">
                    {kpi.value}
                  </span>
                </p>
                <p className="font-label text-brand-grey">{kpi.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · About Preview + 3 Principles */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeader
                overline={dict.home.aboutOverline}
                title={dict.home.aboutTitle}
                dir={dict.dir}
              />
              <p className="font-body text-ink text-base leading-relaxed max-w-2xl">
                {dict.home.aboutBody}
              </p>
              <div className="pt-1">
                <Button variant="secondary" href={`/${locale}/about/`}>
                  <span>{dict.home.aboutCta}</span>
                  <ArrowIcon className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <p className="font-label text-brand-grey">{dict.home.principlesTitle}</p>
              <div className="divide-y divide-grey-30 border-y border-grey-30">
                {dict.home.principles.map((p, idx) => (
                  <div
                    key={p.title}
                    className="py-5 flex items-start gap-4 hover:bg-grey-10/60 hover:ps-3 transition-all duration-200"
                  >
                    <span className="font-numeral pt-1 shrink-0">0{idx + 1}</span>
                    <div className="space-y-1">
                      <h3 className="font-editorial text-xl font-bold text-wordmark-blue">
                        {p.title}
                      </h3>
                      <p className="font-body text-sm text-ink">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 · Ten Specialised Portals Grid */}
      <section className="bg-grey-10 border-y border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20 space-y-10">
          <SectionHeader
            overline={dict.home.portalsOverline}
            title={dict.home.portalsTitle}
            linkLabel={dict.home.portalsViewAll}
            linkHref={`/${locale}/portals/`}
            dir={dict.dir}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {dict.portals.map((portal) => {
              const isActive = portal.status === "active";
              const cardInner = (
                <>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                    <img
                      src={assetPath(portal.image)}
                      alt={portal.title}
                      className="w-full h-full object-cover eucca-img-zoom"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-numeral">{portal.num}</span>
                        <Badge variant={portal.status}>
                          {isActive ? dict.nav.activeBadge : dict.nav.comingSoonBadge}
                        </Badge>
                      </div>
                      <h3 className="font-editorial text-lg font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors leading-snug">
                        {portal.title}
                      </h3>
                      <p className="font-ui text-xs text-ink leading-relaxed line-clamp-2">
                        {portal.shortDesc}
                      </p>
                    </div>
                    <div className="pt-2.5 border-t border-grey-20 flex items-center justify-between font-ui text-xs font-bold text-flag-blue">
                      {isActive ? (
                        <>
                          <span>{isAr ? "استكشف" : "Open"}</span>
                          <ArrowIcon className="w-3.5 h-3.5 eucca-link-arrow" />
                        </>
                      ) : (
                        <span className="text-brand-grey font-normal inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {isAr ? "قريباً" : "Opening soon"}
                        </span>
                      )}
                    </div>
                  </div>
                </>
              );

              if (isActive && portal.href) {
                return (
                  <Link
                    key={portal.id}
                    href={portal.href}
                    className="group eucca-card bg-paper border border-flag-blue overflow-hidden flex flex-col hover:bg-flag-blue-20/15"
                  >
                    {cardInner}
                  </Link>
                );
              }

              return (
                <div
                  key={portal.id}
                  className="group eucca-card-subtle bg-paper border border-grey-30 overflow-hidden flex flex-col"
                >
                  {cardInner}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05 · Two Flagship Spotlights */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20 space-y-10">
          <SectionHeader
            overline={dict.home.spotlightOverline}
            title={dict.home.spotlightTitle}
            dir={dict.dir}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {dict.home.spotlights.map((spot) => (
              <article
                key={spot.href}
                className="group eucca-card bg-paper border border-grey-30 flex flex-col overflow-hidden"
              >
                <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                  <img
                    src={assetPath(spot.image)}
                    alt={spot.title}
                    className="w-full h-full object-cover eucca-img-zoom"
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="w-10 h-[2px] bg-brand-gold eucca-gold-bar" />
                    <Badge variant="active">{spot.badge}</Badge>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors leading-snug">
                      {spot.title}
                    </h3>
                    <p className="font-body text-sm sm:text-base text-ink">{spot.body}</p>
                  </div>
                  <div>
                    <Button variant="primary" href={spot.href}>
                      <span>{spot.cta}</span>
                      <ArrowIcon className="w-4 h-4 eucca-link-arrow" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 06 · Mini Global Network Preview */}
      <section className="bg-grey-10 border-y border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20 space-y-10">
          <SectionHeader
            overline={dict.home.networkOverline}
            title={dict.home.networkTitle}
            linkLabel={dict.home.networkCta}
            linkHref={`/${locale}/branches/`}
            dir={dict.dir}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dict.home.networkRegions.map((reg, i) => {
              const Icon = i === 0 ? Building2 : i === 1 ? Globe2 : ShieldCheck;
              return (
                <div
                  key={reg.title}
                  className="group eucca-card-subtle bg-paper border border-grey-30 overflow-hidden flex flex-col"
                >
                  <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                    <img
                      src={assetPath(reg.image)}
                      alt={reg.title}
                      className="w-full h-full object-cover eucca-img-zoom"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <Icon className="w-5 h-5 text-flag-blue" />
                    <h3 className="font-editorial text-xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors">
                      {reg.title}
                    </h3>
                    <p className="font-body text-sm text-ink">{reg.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-wordmark-blue text-paper p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-t-[3px] border-brand-gold">
            <div className="space-y-1.5 max-w-2xl">
              <p className="font-label text-paper/80">
                {isAr ? "المركز الإقليمي · القاهرة" : "Regional Hub · Cairo"}
              </p>
              <p className="font-editorial text-xl font-bold">
                {isAr
                  ? "اكتشف كيف يربط فرع القاهرة (eucca.eu/cairo) الدورات والمنح والإرشاد القنصلي"
                  : "Explore how EU.C.C.A Cairo (eucca.eu/cairo) localises courses, events & consular liaison"}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button variant="reversed" href={`/${locale}/cairo/`}>
                <span>{isAr ? "فرع القاهرة" : "Visit Cairo Branch"}</span>
                <ArrowIcon className="w-4 h-4" />
              </Button>
              <Button variant="outline-reversed" href={`/${locale}/branches/`}>
                {isAr ? "خريطة الفروع" : "Interactive Map"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 07 · How to Engage with EU.C.C.A */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20 space-y-10">
          <SectionHeader
            overline={dict.home.engageOverline}
            title={dict.home.engageTitle}
            linkLabel={dict.home.engageLink}
            linkHref={`/${locale}/portals/`}
            dir={dict.dir}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {dict.home.engagePathways.map((item, idx) => (
              <Link
                key={item.step}
                href={item.href}
                className={`group eucca-card bg-paper border overflow-hidden flex flex-col hover:bg-flag-blue-20/15 ${
                  idx === 0
                    ? "border-flag-blue border-t-[3px] border-t-brand-gold"
                    : "border-grey-30 border-t-[3px] border-t-flag-blue"
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                  <img
                    src={assetPath(item.image)}
                    alt={item.title}
                    className="w-full h-full object-cover eucca-img-zoom"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-numeral">{item.step}</span>
                      <span className="font-label text-brand-grey">{item.tag}</span>
                    </div>
                    <h3 className="font-editorial text-xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm text-ink line-clamp-2">{item.desc}</p>
                  </div>
                  <div className="pt-2 border-t border-grey-20 font-ui text-xs font-bold text-flag-blue inline-flex items-center gap-1.5">
                    <span>{isAr ? "اكتشف المزيد" : "Explore"}</span>
                    <ArrowIcon className="w-3.5 h-3.5 eucca-link-arrow" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 08 · Partnerships CTA Band */}
      <CtaBand
        overline={dict.home.partnersCtaOverline}
        title={dict.home.partnersCtaTitle}
        primaryLabel={dict.home.partnersCtaButton}
        primaryHref={`/${locale}/partnerships/`}
        secondaryLabel={isAr ? "تواصل معنا" : "Contact HQ"}
        secondaryHref={`/${locale}/contact/`}
      />

      {/* 09 · Latest News (Top 3) */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20 space-y-10">
          <SectionHeader
            overline={dict.home.newsOverline}
            title={dict.home.newsTitle}
            linkLabel={dict.home.newsViewAll}
            linkHref={`/${locale}/news/`}
            dir={dict.dir}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dict.news.slice(0, 3).map((item) => {
              const targetHref = item.slug ?? `/${locale}/news/`;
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
                          className="w-full h-full object-cover eucca-img-zoom"
                        />
                      </div>
                    )}
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-flag-blue font-bold">{item.category}</span>
                        <span className="font-ui text-xs text-brand-grey inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.date}
                        </span>
                      </div>
                      <h3 className="font-editorial text-xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors leading-snug">
                        <Link href={targetHref} className="hover:underline">
                          {item.title}
                        </Link>
                      </h3>
                      <p className="font-body text-sm text-ink">{item.excerpt}</p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 pt-3 border-t border-grey-20 flex items-center justify-between font-ui text-xs">
                    <span className="text-brand-grey">{item.readTime}</span>
                    <Link
                      href={targetHref}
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
        </div>
      </section>

      {/* 10 · Newsletter Band */}
      <section className="bg-grey-10 border-t border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-16">
          <NewsletterForm dict={dict} />
        </div>
      </section>
    </>
  );
}
