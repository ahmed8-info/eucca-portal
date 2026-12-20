export type Locale = "en" | "ar";

export type AudienceKey =
  | "all"
  | "students"
  | "researchers"
  | "professionals"
  | "creatives"
  | "entrepreneurs"
  | "institutions";

export type RegionKey = "all" | "europe" | "mena" | "africa" | "asia" | "americas";

export interface PortalItem {
  id: string;
  num: string;
  title: string;
  altTitle: string;
  shortDesc: string;
  longDesc: string;
  status: "active" | "coming-soon";
  audiences: AudienceKey[];
  audienceLabel: string;
  href?: string;
  ctaLabel: string;
  image: string;
}

export interface CourseItem {
  id: string;
  slug?: string;
  languageCode: string;
  languageName: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  mode: "hybrid" | "live-remote" | "online" | "in-branch";
  modeLabel: string;
  branch: "cairo" | "global" | "athens";
  branchLabel: string;
  title: string;
  duration: string;
  intake: string;
  featured?: boolean;
  image: string;
}

export interface ScholarshipItem {
  id: string;
  slug?: string;
  fundingType: "full" | "partial";
  fundingLabel: string;
  country: string;
  field: string;
  level: string;
  title: string;
  hostSummary: string;
  benefitSummary: string;
  deadline: string;
  featured?: boolean;
  image: string;
}

export interface BranchItem {
  id: string;
  name: string;
  city: string;
  country: string;
  region: Exclude<RegionKey, "all">;
  status: "hq" | "office" | "planned" | "flagship";
  statusLabel: string;
  slugUrl: string;
  summary: string;
  languages: string;
  mapX: number; // percentage 0..100 on schematic world map
  mapY: number; // percentage 0..100
  href?: string;
  image: string;
}

export interface NewsItem {
  id: string;
  slug?: string;
  date: string;
  category: string;
  categoryKey: "governance" | "languages" | "scholarships" | "culture" | "science" | "branches" | "partnerships";
  title: string;
  excerpt: string;
  image?: string;
  readTime: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavLabels {
  utilityNotice: string;
  switchLang: string;
  search: string;
  signIn: string;
  home: string;
  about: string;
  portals: string;
  branches: string;
  partnerships: string;
  news: string;
  contact: string;
  megaTitle: string;
  langModalTitle: string;
  langModalSub: string;
  activeLangsLabel: string;
  comingSoonLangsLabel: string;
  closeLabel: string;
  openMenu: string;
  activeBadge: string;
  comingSoonBadge: string;
  plannedBadge: string;
  phaseTwoNote: string;
}

export interface FooterLabels {
  description: string;
  columns: {
    heading: string;
    links: { label: string; href: string }[];
  }[];
  legalLinks: { label: string; href: string }[];
  copyright: string;
}

export interface CookieLabels {
  overline: string;
  text: string;
  acceptAll: string;
  rejectOptional: string;
  customise: string;
  savePreferences: string;
  essentialTitle: string;
  essentialDesc: string;
  analyticsTitle: string;
  analyticsDesc: string;
  alwaysOn: string;
}

export interface SiteDictionary {
  locale: Locale;
  dir: "ltr" | "rtl";
  brandName: string;
  brandAcronym: string;
  nav: NavLabels;
  footer: FooterLabels;
  cookie: CookieLabels;
  home: {
    eyebrow: string;
    h1: string;
    subheadline: string;
    ctaExplore: string;
    ctaPartner: string;
    kpis: { value: string; label: string }[];
    aboutOverline: string;
    aboutTitle: string;
    aboutBody: string;
    aboutCta: string;
    principlesTitle: string;
    principles: { title: string; desc: string }[];
    portalsOverline: string;
    portalsTitle: string;
    portalsViewAll: string;
    spotlightOverline: string;
    spotlightTitle: string;
    spotlights: {
      badge: string;
      title: string;
      body: string;
      cta: string;
      href: string;
      image: string;
    }[];
    networkOverline: string;
    networkTitle: string;
    networkRegions: { title: string; desc: string; image: string }[];
    networkCta: string;
    engageOverline: string;
    engageTitle: string;
    engageLink: string;
    engagePathways: { step: string; tag: string; title: string; desc: string; href: string; image: string }[];
    partnersCtaOverline: string;
    partnersCtaTitle: string;
    partnersCtaButton: string;
    newsOverline: string;
    newsTitle: string;
    newsViewAll: string;
    newsletterOverline: string;
    newsletterTitle: string;
    newsletterEmailLabel: string;
    newsletterEmailPlaceholder: string;
    newsletterLangLabel: string;
    newsletterConsent: string;
    newsletterSubmit: string;
    newsletterSuccess: string;
  };
  portals: PortalItem[];
  courses: CourseItem[];
  scholarships: ScholarshipItem[];
  branches: BranchItem[];
  news: NewsItem[];
  euLanguagesFaqs: FaqItem[];
  mobilityFaqs: FaqItem[];
}
