"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { SiteDictionary } from "@/data/types";

const STORAGE_KEY = "eucca_cookie_consent_v1";

interface CookieBannerProps {
  dict: SiteDictionary;
}

export function CookieBanner({ dict }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);
  const [customOpen, setCustomOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(true);
    }

    const reopen = () => {
      setCustomOpen(true);
      setVisible(true);
    };
    window.addEventListener("eucca:open-cookie-settings", reopen);
    return () => window.removeEventListener("eucca:open-cookie-settings", reopen);
  }, []);

  const persist = (mode: "all" | "essential" | "custom") => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          mode,
          essential: true,
          analytics: mode === "all" ? true : mode === "custom" ? analytics : false,
          timestamp: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setVisible(false);
    setCustomOpen(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={dict.cookie.overline}
      className="fixed bottom-0 inset-x-0 z-50 bg-wordmark-blue text-paper border-t-[3px] border-brand-gold"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <p className="font-label text-paper font-bold">{dict.cookie.overline}</p>
            <p className="font-ui text-xs text-paper/85 leading-relaxed">{dict.cookie.text}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Button variant="reversed" onClick={() => persist("all")} className="px-4 py-2 text-xs">
              {dict.cookie.acceptAll}
            </Button>
            <Button variant="outline-reversed" onClick={() => persist("essential")} className="px-4 py-2 text-xs">
              {dict.cookie.rejectOptional}
            </Button>
            <Button
              variant="outline-reversed"
              onClick={() => setCustomOpen((v) => !v)}
              className="px-4 py-2 text-xs"
            >
              {dict.cookie.customise}
            </Button>
          </div>
        </div>

        {customOpen && (
          <div className="pt-4 border-t border-paper/20 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3.5 border border-paper/25 bg-flag-blue/40 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <p className="font-ui text-xs font-bold">{dict.cookie.essentialTitle}</p>
                <span className="font-label text-paper/80">{dict.cookie.alwaysOn}</span>
              </div>
              <p className="font-ui text-xs text-paper/75">{dict.cookie.essentialDesc}</p>
            </div>
            <label className="p-3.5 border border-paper/25 bg-flag-blue/40 flex items-start justify-between gap-3 cursor-pointer">
              <div className="space-y-1">
                <p className="font-ui text-xs font-bold">{dict.cookie.analyticsTitle}</p>
                <p className="font-ui text-xs text-paper/75">{dict.cookie.analyticsDesc}</p>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-1 w-4 h-4 accent-[#ffffff]"
              />
            </label>
            <div className="sm:col-span-2 flex justify-end">
              <Button variant="reversed" onClick={() => persist("custom")} className="px-5 py-2 text-xs">
                {dict.cookie.savePreferences}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
