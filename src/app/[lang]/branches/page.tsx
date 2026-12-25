import React from "react";
import { getDict, normalizeLocale } from "@/data";
import { pagesW3 } from "@/data/pagesW3";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CtaBand } from "@/components/ui/CtaBand";
import { InteractiveBranchesMap } from "@/components/interactive/InteractiveBranchesMap";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

export default async function BranchesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  const dict = getDict(locale);
  const isAr = locale === "ar";
  const content = pagesW3[locale].branches;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: isAr ? "الرئيسية" : "Home", href: `/${locale}/` },
          { label: isAr ? "الفروع العالمية" : "Branches" },
        ]}
        title={content.heroTitle}
        subtitle={content.heroSubtitle}
      />

      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-16">
          <InteractiveBranchesMap dict={dict} />
        </div>
      </section>

      <section className="bg-grey-10 border-t border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-10">
          <SectionHeader
            overline={content.subsiteOverline}
            title={content.subsiteTitle}
            dir={dict.dir}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.subsites.map((s) => (
              <div
                key={s.num}
                className="group eucca-card bg-paper border border-grey-30 overflow-hidden flex flex-col"
              >
                <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                  <img
                    src={assetPath(s.image)}
                    alt={s.title}
                    className={`w-full h-full object-cover ${getImagePositionClass(s.image)} eucca-img-zoom`}
                  />
                </div>
                <div className="p-6 space-y-3">
                  <span className="font-numeral">{s.num}</span>
                  <h3 className="font-editorial text-xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors">{s.title}</h3>
                  <p className="font-body text-sm text-ink">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        overline={isAr ? "المركز الإقليمي · القاهرة" : "Flagship Regional Hub"}
        title={
          isAr
            ? "اكتشف الدورات والفعاليات وحجز المواعيد في مركز القاهرة"
            : "Explore courses, cultural events & appointments at EU.C.C.A Cairo"
        }
        primaryLabel={isAr ? "زيارة مركز القاهرة" : "Visit Cairo Centre"}
        primaryHref={`/${locale}/cairo/`}
        secondaryLabel={isAr ? "الشراكات المؤسسية" : "Partnerships"}
        secondaryHref={`/${locale}/partnerships/`}
      />
    </>
  );
}
