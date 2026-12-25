import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { getDict, normalizeLocale } from "@/data";
import { pagesW3 } from "@/data/pagesW3";
import { PageHero } from "@/components/ui/PageHero";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CtaBand } from "@/components/ui/CtaBand";
import { ArticleShareBar } from "@/components/interactive/ArticleShareBar";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

export default async function SampleArticlePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  const dict = getDict(locale);
  const isAr = locale === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const art = pagesW3[locale].sampleArticle;
  const related = dict.news.slice(1, 4);

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: isAr ? "الرئيسية" : "Home", href: `/${locale}/` },
          { label: isAr ? "الأخبار" : "News", href: `/${locale}/news/` },
          { label: art.category },
        ]}
        title={art.title}
        subtitle={art.subtitle}
      >
        <div className="flex flex-wrap items-center gap-4 pt-3 text-xs font-ui text-paper/85">
          <Badge variant="cefr" className="border-paper">
            {art.category}
          </Badge>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {art.date}
          </span>
          <span>· {art.readTime}</span>
          <span>· {art.author}</span>
        </div>
      </PageHero>

      <article className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-16">
          <div className="max-w-4xl space-y-10">
            {/* Share & Print Toolbar */}
            <div className="pb-6 border-b border-grey-30 flex flex-wrap items-center justify-between gap-4">
              <span className="font-label text-brand-grey">{art.author}</span>
              <ArticleShareBar locale={locale} />
            </div>

            {/* Lead Photo */}
            <figure className="space-y-2.5">
              <div className="aspect-video w-full overflow-hidden border border-grey-30 bg-grey-10">
                <img
                  src={assetPath(art.image)}
                  alt={art.title}
                  className={`w-full h-full object-cover ${getImagePositionClass(art.image)}`}
                />
              </div>
              <figcaption className="font-label text-brand-grey">{art.imageCaption}</figcaption>
            </figure>

            {/* Lede */}
            <p className="font-editorial text-xl sm:text-2xl text-wordmark-blue leading-relaxed">
              {art.lede}
            </p>

            {/* Structured Body Sections */}
            <div className="space-y-8">
              {art.sections.map((sec, idx) => (
                <section key={sec.heading} className="space-y-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-wordmark-blue">
                    {sec.heading}
                  </h2>
                  <p className="font-body text-ink text-base leading-relaxed">{sec.body}</p>

                  {idx === 1 && (
                    <blockquote className="my-8 bg-grey-10 border-s-[3px] border-s-brand-gold p-6 sm:p-8 space-y-3">
                      <p className="font-editorial text-xl sm:text-2xl text-wordmark-blue italic leading-relaxed">
                        &ldquo;{art.pullQuote}&rdquo;
                      </p>
                      <footer className="font-label text-brand-grey">
                        — {art.pullQuoteAttr}
                      </footer>
                    </blockquote>
                  )}
                </section>
              ))}
            </div>

            {/* Topic Tags */}
            <div className="pt-6 border-t border-grey-30 flex flex-wrap items-center gap-2">
              <span className="font-label text-brand-grey me-2">
                {isAr ? "الوسوم:" : "Topics:"}
              </span>
              {art.tags.map((tag) => (
                <Badge key={tag} variant="planned">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Related Stories */}
      <section className="bg-grey-10 border-t border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={isAr ? "مزيد من القراءة" : "Related Updates"}
            title={isAr ? "أخبار ذات صلة" : "More from EU.C.C.A Newsroom"}
            linkLabel={isAr ? "جميع الأخبار" : "All news"}
            linkHref={`/${locale}/news/`}
            dir={dict.dir}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <article
                key={item.id}
                className="group eucca-card bg-paper border border-grey-30 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {item.image && (
                    <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                      <img
                        src={assetPath(item.image)}
                        alt={item.title}
                        className={`w-full h-full object-cover ${getImagePositionClass(item.image)} eucca-img-zoom`}
                      />
                    </div>
                  )}
                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-flag-blue font-bold">{item.category}</span>
                      <span className="font-ui text-xs text-brand-grey">{item.date}</span>
                    </div>
                    <h3 className="font-editorial text-xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors leading-snug">
                      <Link href={`/${locale}/news/`} className="hover:underline">
                        {item.title}
                      </Link>
                    </h3>
                    <p className="font-body text-sm text-ink line-clamp-2">{item.excerpt}</p>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 pt-2">
                  <Link
                    href={`/${locale}/news/`}
                    className="font-ui text-xs font-bold text-flag-blue inline-flex items-center gap-1"
                  >
                    <span>{isAr ? "العودة للأخبار" : "View Newsroom"}</span>
                    <ArrowIcon className="w-3.5 h-3.5 eucca-link-arrow" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        overline={isAr ? "التواصل الإعلامي" : "Press Office"}
        title={
          isAr
            ? "هل تبحث عن تصريح رسمي أو الحقيبة الإعلامية؟"
            : "Request official commentary or high-resolution brand assets"
        }
        primaryLabel={isAr ? "تواصل مع المكتب الإعلامي" : "Contact Press Office"}
        primaryHref={`/${locale}/contact/`}
      />
    </>
  );
}
