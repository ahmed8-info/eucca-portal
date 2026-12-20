"use client";

import { useEffect } from "react";
import type { Locale } from "@/data/types";

interface LocaleHtmlSyncProps {
  locale: Locale;
  dir: "ltr" | "rtl";
}

export function LocaleHtmlSync({ locale, dir }: LocaleHtmlSyncProps) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  return null;
}
