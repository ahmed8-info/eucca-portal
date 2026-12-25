import React from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { normalizeLocale } from "@/data";
import { pagesW3 } from "@/data/pagesW3";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/interactive/ContactForm";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  const isAr = locale === "ar";
  const dir = isAr ? "rtl" : "ltr";
  const content = pagesW3[locale].contact;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: isAr ? "الرئيسية" : "Home", href: `/${locale}/` },
          { label: isAr ? "تواصل معنا" : "Contact" },
        ]}
        title={content.heroTitle}
        subtitle={content.heroSubtitle}
      />

      {/* Four Secretariat Channels */}
      <section className="bg-grey-10 border-b border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 space-y-8">
          <SectionHeader
            overline={content.channelsOverline}
            title={content.channelsTitle}
            dir={dir}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.channels.map((ch) => (
              <div key={ch.email} className="eucca-card-subtle bg-paper border border-grey-30 p-5 space-y-2.5">
                <Mail className="w-5 h-5 text-flag-blue" />
                <h3 className="font-editorial text-lg font-bold text-wordmark-blue">{ch.label}</h3>
                <p className="font-ui text-xs font-bold text-flag-blue" dir="ltr">
                  {ch.email}
                </p>
                <p className="font-ui text-xs text-brand-grey leading-relaxed">{ch.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + HQ Addresses */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <SectionHeader
                overline={isAr ? "نموذج المراسلة" : "Write to Us"}
                title={isAr ? "أرسل رسالة إلى الأمانة العامة" : "Direct Secretariat Message"}
                dir={dir}
              />
              <ContactForm locale={locale} />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <SectionHeader
                overline={content.hqOverline}
                title={content.hqTitle}
                dir={dir}
              />

              <div className="space-y-4">
                {content.offices.map((off) => (
                  <div
                    key={off.city}
                    className="group eucca-card bg-grey-10 border border-grey-30 border-t-[3px] border-t-flag-blue overflow-hidden flex flex-col"
                  >
                    <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                      <img
                        src={assetPath(off.image)}
                        alt={`${off.city} — ${off.role}`}
                        className={`w-full h-full object-cover ${getImagePositionClass(off.image)} eucca-img-zoom`}
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div>
                        <h3 className="font-editorial text-2xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors">
                          {off.city}
                        </h3>
                        <p className="font-label text-flag-blue">{off.role}</p>
                      </div>
                      <dl className="space-y-2 font-ui text-xs text-ink">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-flag-blue shrink-0 mt-0.5" />
                          <dd>{off.address}</dd>
                        </div>
                        <div className="flex items-start gap-2">
                          <Clock className="w-4 h-4 text-flag-blue shrink-0 mt-0.5" />
                          <dd>{off.hours}</dd>
                        </div>
                        <div className="flex items-start gap-2">
                          <Phone className="w-4 h-4 text-flag-blue shrink-0 mt-0.5" />
                          <dd dir="ltr">{off.phone}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-wordmark-blue text-paper border-t-[3px] border-brand-gold p-6 space-y-4">
                <p className="font-editorial text-lg font-bold">
                  {isAr
                    ? "تبحث عن فرع إقليمي مثل مركز القاهرة؟"
                    : "Looking for a regional office such as Cairo?"}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="reversed" href={`/${locale}/cairo/`} className="px-4 py-2 text-xs">
                    {isAr ? "مركز القاهرة" : "Cairo Centre"}
                  </Button>
                  <Button
                    variant="outline-reversed"
                    href={`/${locale}/branches/`}
                    className="px-4 py-2 text-xs"
                  >
                    {isAr ? "خريطة الفروع" : "All Branches"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
