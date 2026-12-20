"use client";

import React, { useState } from "react";
import { CheckCircle2, Lock } from "lucide-react";
import type { Locale } from "@/data/types";
import { Button } from "@/components/ui/Button";
import { GdprCheckbox } from "@/components/ui/GdprCheckbox";

interface LoginTabsProps {
  locale: Locale;
}

export function LoginTabs({ locale }: LoginTabsProps) {
  const isAr = locale === "ar";
  const [tab, setTab] = useState<"signin" | "create">("signin");
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [consent, setConsent] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  if (signedIn) {
    return (
      <div className="space-y-6">
        <div className="border-2 border-flag-blue bg-flag-blue-20/25 p-6 space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-flag-blue shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-label text-flag-blue font-bold">
                {isAr ? "تم تسجيل الدخول · EUCCA ID" : "Authenticated · EUCCA ID"}
              </p>
              <h2 className="font-display text-2xl font-bold text-wordmark-blue">
                {isAr
                  ? `مرحباً${name ? `، ${name}` : ""}`
                  : `Welcome${name ? `, ${name}` : ""}`}
              </h2>
              <p className="font-ui text-xs text-ink">
                {isAr
                  ? `الحساب النشط: ${email} · يمكنك الآن متابعة دوراتك وطلبات المنح.`
                  : `Signed in as ${email}. Access your courses, fellowship dossier, and Cairo bookings below.`}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Button variant="primary" href={`/${locale}/portals/languages/`} className="w-full px-3 text-xs">
            {isAr ? "بوابة اللغات" : "Languages Hub"}
          </Button>
          <Button
            variant="secondary"
            href={`/${locale}/portals/academic-mobility/`}
            className="w-full px-3 text-xs"
          >
            {isAr ? "المنح والتبادل" : "Academic Mobility"}
          </Button>
          <Button variant="secondary" href={`/${locale}/cairo/`} className="w-full px-3 text-xs">
            {isAr ? "مركز القاهرة" : "Cairo Centre"}
          </Button>
        </div>

        <Button
          variant="ghost"
          onClick={() => {
            setSignedIn(false);
            setPassword("");
          }}
          className="px-0 text-xs"
        >
          {isAr ? "تسجيل الخروج" : "Sign out"}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div role="tablist" aria-label={isAr ? "خيارات الدخول" : "Authentication"} className="flex border-b border-grey-30">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "signin"}
          onClick={() => setTab("signin")}
          className={`font-ui px-5 py-3 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
            tab === "signin"
              ? "text-flag-blue border-brand-gold"
              : "text-brand-grey border-transparent hover:text-wordmark-blue"
          }`}
        >
          {isAr ? "تسجيل الدخول" : "Sign In"}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "create"}
          onClick={() => setTab("create")}
          className={`font-ui px-5 py-3 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
            tab === "create"
              ? "text-flag-blue border-brand-gold"
              : "text-brand-grey border-transparent hover:text-wordmark-blue"
          }`}
        >
          {isAr ? "إنشاء حساب EUCCA ID" : "Create Account"}
        </button>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!email.trim() || !password.trim()) return;
          if (tab === "create" && (!name.trim() || !consent)) return;
          setSignedIn(true);
        }}
        className="space-y-4"
      >
        {tab === "create" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="id-name" className="font-label text-wordmark-blue block">
                {isAr ? "الاسم الكامل" : "Full Name"}
              </label>
              <input
                id="id-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="id-country" className="font-label text-wordmark-blue block">
                {isAr ? "الدولة" : "Country / Region"}
              </label>
              <input
                id="id-country"
                type="text"
                required
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
              />
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="id-email" className="font-label text-wordmark-blue block">
            {isAr ? "البريد الإلكتروني" : "Email Address"}
          </label>
          <input
            id="id-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="id-pass" className="font-label text-wordmark-blue block">
            {isAr ? "كلمة المرور" : "Password"}
          </label>
          <input
            id="id-pass"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2.5 border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
          />
        </div>

        {tab === "create" && (
          <GdprCheckbox
            id="id-gdpr"
            checked={consent}
            onChange={setConsent}
            label={
              isAr
                ? "أوافق على سياسة الخصوصية وحماية البيانات (GDPR) والشروط والأحكام الخاصة بحساب EUCCA ID."
                : "I agree to the EU.C.C.A GDPR Privacy Policy and Terms of Use for my EUCCA ID account."
            }
          />
        )}

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          disabled={tab === "create" && !consent}
        >
          <Lock className="w-4 h-4" />
          <span>
            {tab === "signin"
              ? isAr
                ? "دخول إلى EUCCA ID"
                : "Sign In to EUCCA ID"
              : isAr
              ? "إنشاء حساب جديد"
              : "Create EUCCA ID"}
          </span>
        </Button>
      </form>
    </div>
  );
}
