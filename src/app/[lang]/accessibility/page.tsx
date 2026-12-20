import React from "react";
import { normalizeLocale } from "@/data";
import { LegalSuiteView } from "@/components/layout/LegalSuiteView";

export default async function AccessibilityPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  return <LegalSuiteView locale={locale} activeTab="accessibility" />;
}
