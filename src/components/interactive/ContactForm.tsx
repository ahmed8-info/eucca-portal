"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { Locale } from "@/data/types";
import { Button } from "@/components/ui/Button";
import { GdprCheckbox } from "@/components/ui/GdprCheckbox";

interface ContactFormProps {
  locale: Locale;
}

const DEPARTMENTS = {
  en: ["General Secretariat", "Languages Hub", "Academic Mobility", "Partnerships", "Press & Media"],
  ar: ["الأمانة العامة", "بوابة اللغات", "التعليم والمنح", "الشراكات", "الصحافة والإعلام"],
};

export function ContactForm({ locale }: ContactFormProps) {
  const isAr = locale === "ar";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dept, setDept] = useState(DEPARTMENTS[locale][0]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="border-2 border-flag-blue bg-flag-blue-20/25 p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-flag-blue shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p className="font-label text-flag-blue font-bold">
              {isAr ? "مرجع الرسالة · HQ-2027-0842" : "Message Reference · HQ-2027-0842"}
            </p>
            <h3 className="font-editorial text-2xl font-bold text-wordmark-blue">
              {isAr ? "تم إرسال رسالتك إلى الأمانة العامة" : "Message delivered to the Secretariat"}
            </h3>
            <p className="font-ui text-sm text-ink">
              {isAr
                ? `شكراً يا ${name}. تم توجيه استفسارك إلى مكتب (${dept}) وسيتم الرد على ${email}.`
                : `Thank you, ${name}. Your message has been routed to ${dept}, and a reply will be sent to ${email}.`}
            </p>
          </div>
        </div>
        <Button
          variant="secondary"
          onClick={() => {
            setName("");
            setEmail("");
            setSubject("");
            setMessage("");
            setConsent(false);
            setSubmitted(false);
          }}
        >
          {isAr ? "إرسال رسالة أخرى" : "Send Another Message"}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim() || !email.trim() || !subject.trim() || !consent) return;
        setSubmitted(true);
      }}
      className="bg-paper border border-grey-30 p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="cnt-name" className="font-label text-wordmark-blue block">
            {isAr ? "الاسم الكامل" : "Full Name"}
          </label>
          <input
            id="cnt-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="cnt-email" className="font-label text-wordmark-blue block">
            {isAr ? "البريد الإلكتروني" : "Email Address"}
          </label>
          <input
            id="cnt-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="cnt-dept" className="font-label text-wordmark-blue block">
            {isAr ? "المكتب المختص" : "Department"}
          </label>
          <select
            id="cnt-dept"
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink bg-paper"
          >
            {DEPARTMENTS[locale].map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="cnt-subject" className="font-label text-wordmark-blue block">
            {isAr ? "الموضوع" : "Subject"}
          </label>
          <input
            id="cnt-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="cnt-msg" className="font-label text-wordmark-blue block">
          {isAr ? "الرسالة" : "Message"}
        </label>
        <textarea
          id="cnt-msg"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
        />
      </div>

      <GdprCheckbox
        id="cnt-gdpr"
        checked={consent}
        onChange={setConsent}
        label={
          isAr
            ? "أوافق على معالجة بيانات رسالتي وفق سياسة الخصوصية وحماية البيانات (GDPR)."
            : "I consent to message processing under the EU.C.C.A GDPR Privacy Policy."
        }
      />

      <Button type="submit" variant="primary" disabled={!consent || !name.trim() || !email.trim()}>
        {isAr ? "إرسال الرسالة" : "Send Message"}
      </Button>
    </form>
  );
}
