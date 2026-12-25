import React from "react";
import { CheckCircle2 } from "lucide-react";
import { normalizeLocale } from "@/data";
import { pagesW2 } from "@/data/pagesW2";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CtaBand } from "@/components/ui/CtaBand";
import { Badge } from "@/components/ui/Badge";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  const isAr = locale === "ar";
  const content = pagesW2[locale].about;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: isAr ? "الرئيسية" : "Home", href: `/${locale}/` },
          { label: isAr ? "عن المجلس" : "About" },
        ]}
        title={content.heroTitle}
        subtitle={content.heroSubtitle}
      />

      {/* Vision, Mission & 27-State Scope */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <SectionHeader
                overline={content.visionOverline}
                title={content.visionTitle}
                dir={isAr ? "rtl" : "ltr"}
              />
              <p className="font-body text-ink text-base leading-relaxed">{content.visionBody}</p>

              <div className="bg-grey-10 border-s-[3px] border-s-flag-blue p-5 space-y-1.5">
                <p className="font-label text-flag-blue font-bold">{content.missionLabel}</p>
                <p className="font-editorial text-lg font-bold text-wordmark-blue">
                  {content.missionText}
                </p>
              </div>

              <ul className="space-y-2.5 pt-2">
                {content.scopeBullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 font-ui text-sm text-ink">
                    <CheckCircle2 className="w-4 h-4 text-flag-blue shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <figure className="space-y-2.5">
                <div className="aspect-square w-full overflow-hidden border border-grey-30 bg-grey-10">
                  <img
                    src={assetPath("/images/real-parliament-delegation.jpg")}
                    alt={content.archiveCaption}
                    className={`w-full h-full object-cover ${getImagePositionClass("/images/real-parliament-delegation.jpg")}`}
                  />
                </div>
                <figcaption className="font-label text-brand-grey">
                  {content.archiveCaption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Native Multilingualism */}
      <section className="bg-grey-10 border-y border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={content.multiOverline}
            title={content.multiTitle}
            dir={isAr ? "rtl" : "ltr"}
          />
          <p className="font-body text-ink max-w-3xl">{content.multiBody}</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {content.multiStats.map((st) => (
              <div key={st.label} className="eucca-card-subtle bg-paper border border-grey-30 p-6 space-y-1">
                <p className="font-display text-4xl font-bold text-flag-blue">
                  <span dir="ltr" className="inline-block">
                    {st.value}
                  </span>
                </p>
                <p className="font-label text-brand-grey">{st.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hub-and-Spoke 3-Tier Architecture Diagram */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20 space-y-10">
          <SectionHeader
            overline={content.archOverline}
            title={content.archTitle}
            linkLabel={isAr ? "استكشف شبكة الفروع" : "Explore Global Branches"}
            linkHref={`/${locale}/branches/`}
            dir={isAr ? "rtl" : "ltr"}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {content.archTiers.map((t, idx) => (
              <div
                key={t.tier}
                className={`group eucca-card bg-paper border overflow-hidden flex flex-col ${
                  idx === 0
                    ? "border-flag-blue border-t-[3px] border-t-brand-gold"
                    : "border-grey-30 border-t-[3px] border-t-flag-blue"
                }`}
              >
                <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                  <img
                    src={assetPath(t.image)}
                    alt={t.title}
                    className={`w-full h-full object-cover ${getImagePositionClass(t.image)} eucca-img-zoom`}
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-brand-grey">{t.tier}</span>
                    <Badge variant={idx === 0 ? "cefr" : idx === 1 ? "active" : "planned"}>
                      {t.count}
                    </Badge>
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors">{t.title}</h3>
                  <p className="font-body text-sm text-ink">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Programmes & Impact Table */}
      <section id="impact" className="scroll-mt-24 bg-grey-10 border-y border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20 space-y-8">
          <SectionHeader
            overline={content.impactOverline}
            title={content.impactTitle}
            dir={isAr ? "rtl" : "ltr"}
          />

          <div className="overflow-x-auto bg-paper border border-grey-30">
            <table className="w-full border-collapse text-start">
              <thead>
                <tr className="bg-wordmark-blue text-paper">
                  {content.impactHeaders.map((h) => (
                    <th key={h} className="font-label px-5 py-4 text-start font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-grey-30 font-ui text-sm">
                {content.impactRows.map((row, idx) => (
                  <tr key={row.pillar} className={idx === 0 ? "bg-flag-blue-20/20" : "bg-paper"}>
                    <td className="px-5 py-4 font-bold text-flag-blue whitespace-nowrap">
                      {row.pillar}
                    </td>
                    <td className="px-5 py-4 text-wordmark-blue whitespace-nowrap">
                      {row.scope}
                    </td>
                    <td className="px-5 py-4 text-ink min-w-[260px]">{row.services}</td>
                    <td className="px-5 py-4 text-brand-grey min-w-[200px]">{row.audience}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Council Governance */}
      <section id="governance" className="scroll-mt-24 bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20 space-y-10">
          <SectionHeader
            overline={content.govOverline}
            title={content.govTitle}
            dir={isAr ? "rtl" : "ltr"}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.councilBodies.map((p) => (
              <div key={p.num} className="eucca-card-subtle bg-paper border border-grey-30 p-6 space-y-3">
                <span className="font-numeral text-sm">{p.num}</span>
                <h3 className="font-editorial text-xl font-bold text-wordmark-blue">{p.title}</h3>
                <p className="font-body text-sm text-ink">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Public Commitments & Standards */}
      <section id="standards" className="scroll-mt-24 bg-grey-10 border-t border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20 space-y-10">
          <SectionHeader
            overline={content.compOverline}
            title={content.compTitle}
            dir={isAr ? "rtl" : "ltr"}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.standards.map((std) => (
              <div key={std.code} className="eucca-card-subtle bg-paper border border-grey-30 p-6 space-y-3">
                <Badge variant="cefr">{std.code}</Badge>
                <h3 className="font-editorial text-xl font-bold text-wordmark-blue">{std.title}</h3>
                <p className="font-body text-sm text-ink">{std.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Field Activities & Official Delegations Gallery */}
      <section className="bg-paper border-t border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-20 space-y-10">
          <SectionHeader
            overline={content.galleryOverline}
            title={content.galleryTitle}
            dir={isAr ? "rtl" : "ltr"}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.galleryItems.map((item) => (
              <figure
                key={item.title}
                className="group eucca-card-subtle bg-paper border border-grey-30 overflow-hidden flex flex-col"
              >
                <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                  <img
                    src={assetPath(item.image)}
                    alt={item.title}
                    className={`w-full h-full object-cover ${getImagePositionClass(item.image)} eucca-img-zoom`}
                  />
                </div>
                <figcaption className="p-5 space-y-1.5">
                  <p className="font-label text-flag-blue font-bold">{item.location}</p>
                  <p className="font-editorial text-lg font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors leading-snug">
                    {item.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        overline={isAr ? "التعاون المؤسسي" : "Institutional Cooperation"}
        title={
          isAr
            ? "انضم كشريك أكاديمي أو ثقافي أو استكشف فروعنا"
            : "Collaborate with EU.C.C.A or explore our global network"
        }
        primaryLabel={isAr ? "كن شريكاً معنا" : "Become a Partner"}
        primaryHref={`/${locale}/partnerships/`}
        secondaryLabel={isAr ? "الفروع العالمية" : "Global Branches"}
        secondaryHref={`/${locale}/branches/`}
      />
    </>
  );
}
