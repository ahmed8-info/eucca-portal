"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import type { SiteDictionary } from "@/data/types";
import { Button } from "@/components/ui/Button";
import { GdprCheckbox } from "@/components/ui/GdprCheckbox";

interface NewsletterFormProps {
  dict: SiteDictionary;
}

export function NewsletterForm({ dict }: NewsletterFormProps) {
  const isAr = dict.locale === "ar";
  const [email, setEmail] = useState("");
  const [language, setLanguage] = useState(isAr ? "ar" : "en");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !consent) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setEmail("");
    setConsent(false);
    setSubmitted(false);
  };

  return (
    <div className="bg-paper border border-grey-30 p-6 sm:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          <div className="w-12 h-[3px] bg-brand-gold" />
          <p className="font-label text-brand-grey">{dict.home.newsletterOverline}</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-wordmark-blue leading-snug">
            {dict.home.newsletterTitle}
          </h2>
          <p className="font-ui text-xs text-brand-grey leading-relaxed">
            {isAr
              ? "نشرة شهرية موجزة بأحدث البرامج والمنح والفعاليات الثقافية الأوروبية."
              : "A concise monthly briefing covering new programmes, fellowships, and cultural events."}
          </p>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="border border-flag-blue bg-flag-blue-20/30 p-6 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-flag-blue shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-ui text-sm font-bold text-wordmark-blue">
                    {isAr ? "تم تسجيل تفضيل الاشتراك" : "Subscription preference recorded"}
                  </p>
                  <p className="font-body text-sm text-ink">{dict.home.newsletterSuccess}</p>
                  <p className="font-ui text-xs text-brand-grey">
                    {isAr
                      ? `البريد: ${email} · اللغة المفضلة: ${language.toUpperCase()}`
                      : `Email: ${email} · Preferred language: ${language.toUpperCase()}`}
                  </p>
                </div>
              </div>
              <Button variant="secondary" onClick={handleReset}>
                {isAr ? "إضافة بريد آخر" : "Subscribe another address"}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-8 space-y-1.5">
                  <label
                    htmlFor="newsletter-email"
                    className="font-label text-wordmark-blue block"
                  >
                    {dict.home.newsletterEmailLabel}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-brand-grey absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={dict.home.newsletterEmailPlaceholder}
                      className="w-full ps-10 pe-3 py-2.5 bg-paper border border-grey-30 rounded-[2px] font-ui text-sm text-ink placeholder:text-grey-60 focus:border-flag-blue"
                    />
                  </div>
                </div>

                <div className="sm:col-span-4 space-y-1.5">
                  <label
                    htmlFor="newsletter-lang"
                    className="font-label text-wordmark-blue block"
                  >
                    {dict.home.newsletterLangLabel}
                  </label>
                  <select
                    id="newsletter-lang"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-3 py-2.5 bg-paper border border-grey-30 rounded-[2px] font-ui text-sm text-ink focus:border-flag-blue"
                  >
                    <option value="en">English (EN)</option>
                    <option value="ar">العربية (AR)</option>
                    <option value="fr">Français (FR)</option>
                    <option value="de">Deutsch (DE)</option>
                  </select>
                </div>
              </div>

              <GdprCheckbox
                id="newsletter-gdpr"
                checked={consent}
                onChange={setConsent}
                label={dict.home.newsletterConsent}
              />

              <div className="pt-1">
                <Button type="submit" variant="primary" disabled={!consent || !email.trim()}>
                  {dict.home.newsletterSubmit}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
