"use client";

import React from "react";
import { Settings2 } from "lucide-react";
import type { Locale } from "@/data/types";
import { Button } from "@/components/ui/Button";

interface CookiePreferencesTriggerProps {
  locale: Locale;
}

export function CookiePreferencesTrigger({ locale }: CookiePreferencesTriggerProps) {
  const isAr = locale === "ar";
  return (
    <Button
      variant="primary"
      onClick={() => window.dispatchEvent(new Event("eucca:open-cookie-settings"))}
    >
      <Settings2 className="w-4 h-4" />
      <span>{isAr ? "إدارة تفضيلات ملفات الارتباط" : "Manage Cookie Preferences"}</span>
    </Button>
  );
}
