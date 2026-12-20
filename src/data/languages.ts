export interface EuLanguage {
  code: string;
  english: string;
  arabic: string;
  native: string;
  active?: boolean;
}

/**
 * All 24 official languages of the European Union
 * (per Strategic Blueprint & EU official catalogue)
 */
export const EU_24_LANGUAGES: EuLanguage[] = [
  { code: "bg", english: "Bulgarian", arabic: "البلغارية", native: "Български" },
  { code: "hr", english: "Croatian", arabic: "الكرواتية", native: "Hrvatski" },
  { code: "cs", english: "Czech", arabic: "التشيكية", native: "Čeština" },
  { code: "da", english: "Danish", arabic: "الدنماركية", native: "Dansk" },
  { code: "nl", english: "Dutch", arabic: "الهولندية", native: "Nederlands" },
  { code: "en", english: "English", arabic: "الإنجليزية", native: "English", active: true },
  { code: "et", english: "Estonian", arabic: "الإستونية", native: "Eesti" },
  { code: "fi", english: "Finnish", arabic: "الفنلندية", native: "Suomi" },
  { code: "fr", english: "French", arabic: "الفرنسية", native: "Français" },
  { code: "de", english: "German", arabic: "الألمانية", native: "Deutsch" },
  { code: "el", english: "Greek", arabic: "اليونانية", native: "Ελληνικά" },
  { code: "hu", english: "Hungarian", arabic: "المجرية", native: "Magyar" },
  { code: "ga", english: "Irish", arabic: "الأيرلندية", native: "Gaeilge" },
  { code: "it", english: "Italian", arabic: "الإيطالية", native: "Italiano" },
  { code: "lv", english: "Latvian", arabic: "اللاتفية", native: "Latviešu" },
  { code: "lt", english: "Lithuanian", arabic: "الليتوانية", native: "Lietuvių" },
  { code: "mt", english: "Maltese", arabic: "المالطية", native: "Malti" },
  { code: "pl", english: "Polish", arabic: "البولندية", native: "Polski" },
  { code: "pt", english: "Portuguese", arabic: "البرتغالية", native: "Português" },
  { code: "ro", english: "Romanian", arabic: "الرومانية", native: "Română" },
  { code: "sk", english: "Slovak", arabic: "السلوفاكية", native: "Slovenčina" },
  { code: "sl", english: "Slovenian", arabic: "السلوفينية", native: "Slovenščina" },
  { code: "es", english: "Spanish", arabic: "الإسبانية", native: "Español" },
  { code: "sv", english: "Swedish", arabic: "السويدية", native: "Svenska" },
];

export const EU_23_COMING_SOON = EU_24_LANGUAGES.filter((l) => l.code !== "en");
