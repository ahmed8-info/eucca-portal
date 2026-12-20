import React from "react";
import { getDict, normalizeLocale } from "@/data";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { PortalsDirectory } from "@/components/interactive/PortalsDirectory";

export default async function PortalsOverviewPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  const dict = getDict(locale);
  const isAr = locale === "ar";

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: isAr ? "الرئيسية" : "Home", href: `/${locale}/` },
          { label: isAr ? "البوابات" : "Portals" },
        ]}
        title={
          isAr
            ? "البوابات التخصصية العشر (01–10)"
            : "Ten Specialised Portals (01–10)"
        }
        subtitle={
          isAr
            ? "منظومة رقمية متكاملة تجمع اللغات والعلوم والتكنولوجيا والثقافة والمنح الدراسية والفروع العالمية ضمن حساب EUCCA ID موحد."
            : "A unified digital ecosystem spanning languages, science, technology, culture, academic mobility, and global branches under one EUCCA ID."
        }
      />

      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-16">
          <PortalsDirectory dict={dict} />
        </div>
      </section>

      <CtaBand
        overline={isAr ? "هوية رقمية موحدة" : "Unified Digital Identity"}
        title={
          isAr
            ? "سجّل في EUCCA ID للوصول إلى الدورات والمنح بملف واحد"
            : "Create an EUCCA ID to manage courses & mobility calls in one dossier"
        }
        primaryLabel={isAr ? "دخول EUCCA ID" : "Sign In · EUCCA ID"}
        primaryHref={`/${locale}/login/`}
        secondaryLabel={isAr ? "تواصل معنا" : "Contact HQ"}
        secondaryHref={`/${locale}/contact/`}
      />
    </>
  );
}
