import React from "react";
import { Mail } from "lucide-react";
import { getDict, normalizeLocale } from "@/data";
import { pagesW3 } from "@/data/pagesW3";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { NewsDirectory } from "@/components/interactive/NewsDirectory";

export default async function NewsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  const dict = getDict(locale);
  const isAr = locale === "ar";
  const content = pagesW3[locale].news;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: isAr ? "الرئيسية" : "Home", href: `/${locale}/` },
          { label: isAr ? "الأخبار والإعلام" : "News & Media" },
        ]}
        title={content.heroTitle}
        subtitle={content.heroSubtitle}
      />

      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-16">
          <NewsDirectory dict={dict} />
        </div>
      </section>

      {/* Press Corner & Media Kit */}
      <section className="bg-grey-10 border-t border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <SectionHeader
                overline={content.pressOverline}
                title={content.pressTitle}
                dir={dict.dir}
              />
              <p className="font-body text-ink max-w-2xl">{content.pressBody}</p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Button variant="primary" href={`/${locale}/contact/`}>
                <Mail className="w-4 h-4" />
                <span dir="ltr">{content.pressEmail}</span>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.pressItems.map((item) => (
              <div key={item.title} className="eucca-card-subtle bg-paper border border-grey-30 p-6 space-y-2">
                <h3 className="font-editorial text-xl font-bold text-wordmark-blue">{item.title}</h3>
                <p className="font-ui text-sm text-ink leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
