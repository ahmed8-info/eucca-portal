"use client";

import React, { useState } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import type { Locale } from "@/data/types";
import { Button } from "@/components/ui/Button";
import { GdprCheckbox } from "@/components/ui/GdprCheckbox";

interface CourseEnrollmentSidebarProps {
  locale: Locale;
}

const INTAKES = {
  en: [
    { id: "feb", label: "15 Feb 2027 · Cairo / Hybrid", seats: "12 seats open" },
    { id: "apr", label: "05 Apr 2027 · Live Remote", seats: "Open cohort" },
    { id: "jun", label: "01 Jun 2027 · Self-Paced Online", seats: "Rolling access" },
  ],
  ar: [
    { id: "feb", label: "15 فبراير 2027 · القاهرة / هجين", seats: "12 مقعداً متاحاً" },
    { id: "apr", label: "05 أبريل 2027 · بث مباشر عن بُعد", seats: "دفعة مفتوحة" },
    { id: "jun", label: "01 يونيو 2027 · ذاتي عبر الإنترنت", seats: "تسجيل مستمر" },
  ],
};

const MODES = {
  en: ["Hybrid", "Live Remote", "Online"],
  ar: ["هجين", "بث مباشر", "أونلاين"],
};

export function CourseEnrollmentSidebar({ locale }: CourseEnrollmentSidebarProps) {
  const isAr = locale === "ar";
  const intakes = INTAKES[locale];
  const modes = MODES[locale];

  const [selectedIntake, setSelectedIntake] = useState(intakes[0].id);
  const [selectedMode, setSelectedMode] = useState(modes[0]);
  const [consent, setConsent] = useState(false);
  const [reserved, setReserved] = useState(false);

  const intakeLabel = intakes.find((i) => i.id === selectedIntake)?.label ?? intakes[0].label;

  return (
    <aside className="lg:sticky lg:top-28 bg-paper border-2 border-flag-blue p-6 space-y-5">
      <div className="space-y-1.5 border-b border-grey-20 pb-4">
        <div className="w-10 h-[3px] bg-brand-gold" />
        <p className="font-label text-brand-grey">
          {isAr ? "التسجيل والدفعات القادمة" : "Enrollment & Upcoming Intakes"}
        </p>
        <h2 className="font-display text-2xl font-bold text-wordmark-blue">
          {isAr ? "احجز مقعدك في المستوى A1" : "Reserve Your A1 Seat"}
        </h2>
        <p className="font-ui text-xs text-brand-grey">
          {isAr
            ? "الرسوم الدراسية: €180 (مع إمكانية الإعفاء ضمن منح التبادل الثقافي)"
            : "Standard tuition: €180 (fee-waiver grants available for eligible cohorts)"}
        </p>
      </div>

      {reserved ? (
        <div className="border border-flag-blue bg-flag-blue-20/30 p-4 space-y-3">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-flag-blue shrink-0 mt-0.5" />
            <div className="space-y-1 font-ui text-xs text-ink">
              <p className="font-bold text-wordmark-blue">
                {isAr ? "تم استلام طلب حجز المقعد" : "Seat reservation received"}
              </p>
              <p>{intakeLabel}</p>
              <p>
                {isAr ? `النمط المختار: ${selectedMode}` : `Selected mode: ${selectedMode}`}
              </p>
            </div>
          </div>
          <Button variant="secondary" className="w-full" onClick={() => setReserved(false)}>
            {isAr ? "تعديل الاختيار" : "Modify Selection"}
          </Button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!consent) return;
            setReserved(true);
          }}
          className="space-y-5"
        >
          <fieldset className="space-y-2">
            <legend className="font-label text-wordmark-blue mb-1">
              {isAr ? "1. اختر الدفعة" : "1. Select Intake"}
            </legend>
            {intakes.map((intake) => {
              const checked = selectedIntake === intake.id;
              return (
                <label
                  key={intake.id}
                  className={`flex items-start gap-2.5 p-3 border rounded-[2px] cursor-pointer transition-colors ${
                    checked
                      ? "border-flag-blue bg-flag-blue-20/25"
                      : "border-grey-30 hover:border-flag-blue-60"
                  }`}
                >
                  <input
                    type="radio"
                    name="intake"
                    checked={checked}
                    onChange={() => setSelectedIntake(intake.id)}
                    className="mt-0.5 accent-[#04218a]"
                  />
                  <div className="space-y-0.5">
                    <p className="font-ui text-xs font-bold text-wordmark-blue">{intake.label}</p>
                    <p className="font-ui text-[11px] text-brand-grey">{intake.seats}</p>
                  </div>
                </label>
              );
            })}
          </fieldset>

          <div className="space-y-2">
            <p className="font-label text-wordmark-blue">
              {isAr ? "2. نمط الدراسة" : "2. Study Mode"}
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {modes.map((mode) => {
                const active = selectedMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedMode(mode)}
                    className={`font-ui px-2 py-2 text-xs font-bold rounded-[2px] border cursor-pointer transition-colors ${
                      active
                        ? "bg-flag-blue text-paper border-flag-blue"
                        : "bg-paper text-wordmark-blue border-grey-30 hover:border-flag-blue"
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
          </div>

          <GdprCheckbox
            id="course-enroll-gdpr"
            checked={consent}
            onChange={setConsent}
            label={
              isAr
                ? "أوافق على معالجة بيانات التسجيل وفق سياسة الخصوصية وحماية البيانات (GDPR)."
                : "I agree to enrollment registration processing under the GDPR Privacy Policy."
            }
          />

          <div className="space-y-2.5">
            <Button type="submit" variant="primary" className="w-full" disabled={!consent}>
              {isAr ? "احجز مقعدك" : "Reserve Your Seat"}
            </Button>
            <Button variant="secondary" href={`/${locale}/login/`} className="w-full">
              {isAr ? "التسجيل عبر EUCCA ID" : "Enroll with EUCCA ID"}
            </Button>
          </div>
        </form>
      )}

      <div className="pt-3 border-t border-grey-20 flex items-start gap-2 font-ui text-[11px] text-brand-grey">
        <ShieldCheck className="w-4 h-4 text-flag-blue shrink-0 mt-0.5" />
        <span>
          {isAr
            ? "تُرسل تفاصيل التأكيد وإرشادات السداد مباشرة عبر حساب EUCCA ID."
            : "Confirmation details and payment instructions are sent via EUCCA ID."}
        </span>
      </div>
    </aside>
  );
}
