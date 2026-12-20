import React from "react";
import { getDict, normalizeLocale } from "@/data";
import { GlobalHeader } from "@/components/layout/GlobalHeader";
import { GlobalFooter } from "@/components/layout/GlobalFooter";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { LocaleHtmlSync } from "@/components/layout/LocaleHtmlSync";
import { ScrollRevealObserver } from "@/components/layout/ScrollRevealObserver";

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ar" }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  const dict = getDict(locale);

  return (
    <div dir={dict.dir} lang={locale} className="min-h-screen flex flex-col bg-paper text-ink">
      <LocaleHtmlSync locale={locale} dir={dict.dir} />
      <ScrollRevealObserver />
      <GlobalHeader dict={dict} />
      <main className="flex-1">{children}</main>
      <GlobalFooter dict={dict} />
      <CookieBanner dict={dict} />
    </div>
  );
}
