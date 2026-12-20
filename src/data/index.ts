import { en } from "./en";
import { ar } from "./ar";
import type { Locale, SiteDictionary } from "./types";

export function normalizeLocale(raw: string): Locale {
  return raw === "ar" ? "ar" : "en";
}

export function getDict(lang: Locale): SiteDictionary {
  return lang === "ar" ? ar : en;
}
