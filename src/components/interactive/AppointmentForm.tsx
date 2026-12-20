"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { Locale } from "@/data/types";
import { Button } from "@/components/ui/Button";
import { GdprCheckbox } from "@/components/ui/GdprCheckbox";

interface AppointmentFormProps {
  locale: Locale;
}

const SERVICES = {
  en: ["Language Advisory", "Scholarship Guidance", "Consular Information", "Institutional Visit"],
  ar: ["استشارة دورات اللغات", "إرشاد المنح الدراسية", "معلومات التأشيرات والقنصليات", "زيارة مؤسسية"],
};

export function AppointmentForm({ locale }: AppointmentFormProps) {
  const isAr = locale === "ar";
  const services = SERVICES[locale];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(services[0]);
  const [date, setDate] = useState("2027-02-10");
  const [slot, setSlot] = useState("10:00");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleReset = () => {
    setName("");
    setEmail("");
    setConsent(false);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="border-2 border-flag-blue bg-flag-blue-20/25 p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-flag-blue shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p className="font-label text-flag-blue font-bold">
              {isAr ? "تأكيد حجز الموعد · CAI-2027-0418" : "Appointment Confirmed · CAI-2027-0418"}
            </p>
            <h3 className="font-editorial text-2xl font-bold text-wordmark-blue">
              {isAr ? "تم تسجيل موعدك في فرع القاهرة" : "Your Cairo visit is scheduled"}
            </h3>
            <p className="font-ui text-sm text-ink">
              {isAr
                ? `${name} — ${service} يوم ${date} الساعة ${slot}. تم إرسال تفاصيل الدخول إلى ${email}.`
                : `${name} — ${service} on ${date} at ${slot}. Arrival instructions have been sent to ${email}.`}
            </p>
          </div>
        </div>
        <Button variant="secondary" onClick={handleReset}>
          {isAr ? "حجز موعد آخر" : "Book Another Appointment"}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim() || !email.trim() || !consent) return;
        setSubmitted(true);
      }}
      className="bg-paper border border-grey-30 p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="apt-name" className="font-label text-wordmark-blue block">
            {isAr ? "الاسم الكامل" : "Full Name"}
          </label>
          <input
            id="apt-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="apt-email" className="font-label text-wordmark-blue block">
            {isAr ? "البريد الإلكتروني" : "Email Address"}
          </label>
          <input
            id="apt-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="apt-service" className="font-label text-wordmark-blue block">
            {isAr ? "نوع الاستشارة" : "Service"}
          </label>
          <select
            id="apt-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink bg-paper"
          >
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="apt-date" className="font-label text-wordmark-blue block">
            {isAr ? "التاريخ المفضل" : "Preferred Date"}
          </label>
          <input
            id="apt-date"
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="apt-slot" className="font-label text-wordmark-blue block">
            {isAr ? "الوقت" : "Time Slot"}
          </label>
          <select
            id="apt-slot"
            value={slot}
            onChange={(e) => setSlot(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink bg-paper"
          >
            <option value="10:00">10:00 EET</option>
            <option value="12:00">12:00 EET</option>
            <option value="14:30">14:30 EET</option>
          </select>
        </div>
      </div>

      <GdprCheckbox
        id="apt-gdpr"
        checked={consent}
        onChange={setConsent}
        label={
          isAr
            ? "أوافق على معالجة بيانات حجز الموعد وفق سياسة الخصوصية وحماية البيانات (GDPR)."
            : "I consent to appointment data processing under the EU.C.C.A GDPR Privacy Policy."
        }
      />

      <Button type="submit" variant="primary" disabled={!consent || !name.trim() || !email.trim()}>
        {isAr ? "تأكيد حجز الموعد" : "Confirm Appointment"}
      </Button>
    </form>
  );
}
