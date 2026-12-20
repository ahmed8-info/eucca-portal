"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { Locale } from "@/data/types";
import { Button } from "@/components/ui/Button";
import { GdprCheckbox } from "@/components/ui/GdprCheckbox";

interface PartnershipFormProps {
  locale: Locale;
}

const PARTNER_TYPES = {
  en: [
    "University / Research Centre",
    "Ministry / Diplomatic Mission",
    "Cultural House / Museum",
    "Foundation / Philanthropy",
    "Industry / Innovation Partner",
  ],
  ar: [
    "جامعة أو مركز بحثي",
    "وزارة أو بعثة دبلوماسية",
    "مؤسسة ثقافية أو متحف",
    "مؤسسة مانحة أو وقفية",
    "شريك صناعي أو ابتكار",
  ],
};

const COOP_MODELS = {
  en: [
    "Joint Language Cohorts",
    "Joint Mobility Fellowships",
    "Cultural Summits & Exhibitions",
  ],
  ar: [
    "دفعات لغوية مخصصة",
    "زمالات حراك أكاديمي مشتركة",
    "القمم والمعارض الثقافية",
  ],
};

export function PartnershipForm({ locale }: PartnershipFormProps) {
  const isAr = locale === "ar";
  const [org, setOrg] = useState("");
  const [partnerType, setPartnerType] = useState(PARTNER_TYPES[locale][0]);
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [model, setModel] = useState(COOP_MODELS[locale][0]);
  const [summary, setSummary] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="border-2 border-flag-blue bg-flag-blue-20/25 p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-flag-blue shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p className="font-label text-flag-blue font-bold">
              {isAr ? "مرجع الطلب · PTR-2027-0192" : "Inquiry Reference · PTR-2027-0192"}
            </p>
            <h3 className="font-editorial text-2xl font-bold text-wordmark-blue">
              {isAr ? "تم استلام مقترح الشراكة بنجاح" : "Partnership inquiry received"}
            </h3>
            <p className="font-ui text-sm text-ink">
              {isAr
                ? `شكراً لـ ${org}. سيراجع مكتب التعاون المؤسسي طلبك (${model}) ويتواصل مع ${contact} عبر ${email}.`
                : `Thank you, ${org}. Our institutional cooperation desk will review your proposal (${model}) and follow up with ${contact} at ${email}.`}
            </p>
          </div>
        </div>
        <Button
          variant="secondary"
          onClick={() => {
            setOrg("");
            setContact("");
            setEmail("");
            setSummary("");
            setConsent(false);
            setSubmitted(false);
          }}
        >
          {isAr ? "إرسال مقترح جديد" : "Submit Another Inquiry"}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!org.trim() || !contact.trim() || !email.trim() || !consent) return;
        setSubmitted(true);
      }}
      className="bg-paper border border-grey-30 p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="ptr-org" className="font-label text-wordmark-blue block">
            {isAr ? "اسم المؤسسة / الجهة" : "Organisation Name"}
          </label>
          <input
            id="ptr-org"
            type="text"
            required
            value={org}
            onChange={(e) => setOrg(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="ptr-type" className="font-label text-wordmark-blue block">
            {isAr ? "فئة الشريك" : "Partner Type"}
          </label>
          <select
            id="ptr-type"
            value={partnerType}
            onChange={(e) => setPartnerType(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink bg-paper"
          >
            {PARTNER_TYPES[locale].map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="ptr-contact" className="font-label text-wordmark-blue block">
            {isAr ? "اسم مسؤول التواصل" : "Contact Name"}
          </label>
          <input
            id="ptr-contact"
            type="text"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="ptr-email" className="font-label text-wordmark-blue block">
            {isAr ? "البريد المؤسسي" : "Work Email"}
          </label>
          <input
            id="ptr-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="ptr-model" className="font-label text-wordmark-blue block">
            {isAr ? "نموذج التعاون" : "Cooperation Model"}
          </label>
          <select
            id="ptr-model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink bg-paper"
          >
            {COOP_MODELS[locale].map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="ptr-summary" className="font-label text-wordmark-blue block">
          {isAr ? "ملخص المقترح" : "Proposal Summary"}
        </label>
        <textarea
          id="ptr-summary"
          rows={4}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
        />
      </div>

      <GdprCheckbox
        id="ptr-gdpr"
        checked={consent}
        onChange={setConsent}
        label={
          isAr
            ? "أوافق على معالجة بيانات طلب الشراكة وفق سياسة الخصوصية وحماية البيانات (GDPR)."
            : "I consent to institutional inquiry processing under the EU.C.C.A GDPR Privacy Policy."
        }
      />

      <Button type="submit" variant="primary" disabled={!consent || !org.trim() || !email.trim()}>
        {isAr ? "إرسال مقترح الشراكة" : "Submit Partnership Inquiry"}
      </Button>
    </form>
  );
}
