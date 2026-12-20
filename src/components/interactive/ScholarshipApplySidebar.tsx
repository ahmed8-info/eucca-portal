"use client";

import React, { useState } from "react";
import { Bookmark, BookmarkCheck, CheckCircle2, Share2 } from "lucide-react";
import type { Locale } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface ScholarshipApplySidebarProps {
  locale: Locale;
}

export function ScholarshipApplySidebar({ locale }: ScholarshipApplySidebarProps) {
  const isAr = locale === "ar";
  const [saved, setSaved] = useState(false);
  const [applied, setApplied] = useState(false);
  const [shareMsg, setShareMsg] = useState<string | null>(null);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareMsg(isAr ? "تم نسخ رابط المنحة" : "Link copied to clipboard");
    } catch {
      setShareMsg(
        isAr
          ? "انسخ الرابط مباشرة من شريط المتصفح"
          : "Copy the page URL from your browser address bar"
      );
    }
    window.setTimeout(() => setShareMsg(null), 3000);
  };

  return (
    <aside className="lg:sticky lg:top-28 bg-paper border-2 border-flag-blue p-6 space-y-5">
      <div className="space-y-2 border-b border-grey-20 pb-4">
        <div className="w-10 h-[3px] bg-brand-gold" />
        <div className="flex items-center justify-between gap-2">
          <p className="font-label text-brand-grey">
            {isAr ? "ملخص البيانات الأساسية" : "Key Facts Summary"}
          </p>
          <Badge variant="active">{isAr ? "دعوة مفتوحة" : "Open Call"}</Badge>
        </div>
        <h2 className="font-display text-2xl font-bold text-wordmark-blue">
          {isAr ? "زمالة 2027" : "Fellowship 2027"}
        </h2>
      </div>

      <dl className="space-y-3 font-ui text-xs">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-grey-20">
          <dt className="text-brand-grey">{isAr ? "الموعد النهائي" : "Deadline"}</dt>
          <dd className="font-bold text-wordmark-blue">
            {isAr ? "30 يونيو 2027" : "30 Jun 2027"}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-grey-20">
          <dt className="text-brand-grey">{isAr ? "المدة المتبقية" : "Time Window"}</dt>
          <dd className="font-bold text-flag-blue">
            {isAr ? "193 يوماً (تقديري)" : "193 days remaining"}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-grey-20">
          <dt className="text-brand-grey">{isAr ? "نطاق التمويل" : "Funding Type"}</dt>
          <dd className="font-bold text-wordmark-blue">
            {isAr ? "تمويل كامل" : "Full Funding"}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-grey-20">
          <dt className="text-brand-grey">{isAr ? "المنحة الشهرية" : "Monthly Stipend"}</dt>
          <dd className="font-bold text-wordmark-blue">€1,250 / {isAr ? "شهر" : "mo"}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-brand-grey">{isAr ? "الدول المضيفة" : "Host Countries"}</dt>
          <dd className="font-bold text-wordmark-blue">
            {isAr ? "بلجيكا وفرنسا" : "Belgium & France"}
          </dd>
        </div>
      </dl>

      {applied ? (
        <div className="border border-flag-blue bg-flag-blue-20/30 p-4 space-y-3">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-flag-blue shrink-0 mt-0.5" />
            <p className="font-ui text-xs text-ink">
              {isAr
                ? "تم بدء مسودة طلبك بنجاح. سجّل الدخول عبر حساب EUCCA ID لاستكمال رفع المستندات وإرسال الملف."
                : "Application draft initiated — sign in with your EUCCA ID to upload documents and submit."}
            </p>
          </div>
          <Button variant="primary" href={`/${locale}/login/`} className="w-full">
            {isAr ? "الدخول إلى بوابة EUCCA ID" : "Continue to EUCCA ID"}
          </Button>
        </div>
      ) : (
        <Button variant="primary" className="w-full" onClick={() => setApplied(true)}>
          {isAr ? "ابدأ التقديم عبر EUCCA ID" : "Start Application via EUCCA ID"}
        </Button>
      )}

      <div className="grid grid-cols-2 gap-2">
        <Button variant="secondary" className="px-3 text-xs" onClick={() => setSaved(!saved)}>
          {saved ? (
            <BookmarkCheck className="w-4 h-4 text-flag-blue" />
          ) : (
            <Bookmark className="w-4 h-4" />
          )}
          <span>{saved ? (isAr ? "محفوظة" : "Saved") : isAr ? "حفظ" : "Save"}</span>
        </Button>
        <Button variant="secondary" className="px-3 text-xs" onClick={handleShare}>
          <Share2 className="w-4 h-4" />
          <span>{isAr ? "مشاركة" : "Share"}</span>
        </Button>
      </div>

      {shareMsg && (
        <p
          role="status"
          aria-live="polite"
          className="font-ui text-xs text-flag-blue bg-flag-blue-20/40 border border-flag-blue-60 px-3 py-2 rounded-[2px] text-center"
        >
          {shareMsg}
        </p>
      )}
    </aside>
  );
}
