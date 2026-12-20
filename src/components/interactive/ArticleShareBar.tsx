"use client";

import React, { useState } from "react";
import { Printer, Share2 } from "lucide-react";
import type { Locale } from "@/data/types";
import { Button } from "@/components/ui/Button";

interface ArticleShareBarProps {
  locale: Locale;
}

export function ArticleShareBar({ locale }: ArticleShareBarProps) {
  const isAr = locale === "ar";
  const [msg, setMsg] = useState<string | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMsg(isAr ? "تم نسخ رابط المقال" : "Article link copied to clipboard");
    } catch {
      setMsg(
        isAr
          ? "انسخ الرابط مباشرة من شريط المتصفح"
          : "Copy the URL from your browser address bar"
      );
    }
    window.setTimeout(() => setMsg(null), 3000);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="secondary" onClick={handleCopy} className="px-4 py-2 text-xs">
        <Share2 className="w-4 h-4" />
        <span>{isAr ? "مشاركة الرابط" : "Share Link"}</span>
      </Button>
      <Button
        variant="ghost"
        onClick={() => window.print()}
        className="px-4 py-2 text-xs border border-grey-30"
      >
        <Printer className="w-4 h-4" />
        <span>{isAr ? "طباعة المقال" : "Print"}</span>
      </Button>
      {msg && (
        <span
          role="status"
          aria-live="polite"
          className="font-ui text-xs text-flag-blue bg-flag-blue-20/40 border border-flag-blue-60 px-3 py-1.5 rounded-[2px]"
        >
          {msg}
        </span>
      )}
    </div>
  );
}
