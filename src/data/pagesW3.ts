import type { Locale, NewsItem, RegionKey } from "./types";

export interface BranchesPageContent {
  heroTitle: string;
  heroSubtitle: string;
  regionLabels: Record<RegionKey, string>;
  legend: { hq: string; office: string; flagship: string; planned: string };
  subsiteOverline: string;
  subsiteTitle: string;
  subsites: { num: string; title: string; desc: string; image: string }[];
}

export interface CairoPageContent {
  heroTitle: string;
  heroSubtitle: string;
  urlBadge: string;
  aboutOverline: string;
  aboutTitle: string;
  aboutBody: string;
  addressLabel: string;
  address: string;
  hoursLabel: string;
  hours: string;
  phoneLabel: string;
  phone: string;
  emailLabel: string;
  email: string;
  coursesOverline: string;
  coursesTitle: string;
  eventsOverline: string;
  eventsTitle: string;
  events: { date: string; category: string; title: string; location: string; image: string }[];
  consularOverline: string;
  consularTitle: string;
  consularServices: { num: string; title: string; desc: string }[];
  teamOverline: string;
  teamTitle: string;
  team: { initials: string; name: string; role: string; bio: string }[];
}

export interface PartnershipsPageContent {
  heroTitle: string;
  heroSubtitle: string;
  whyOverline: string;
  whyTitle: string;
  whyBody: string;
  whyPillars: { num: string; title: string; desc: string }[];
  typesOverline: string;
  typesTitle: string;
  partnerTypes: { num: string; title: string; desc: string }[];
  modelsOverline: string;
  modelsTitle: string;
  models: { num: string; title: string; format: string; desc: string; image: string }[];
  networkOverline: string;
  networkTitle: string;
  partnersList: { code: string; name: string; city: string }[];
  journalOverline: string;
  journalTitle: string;
  journalIssue: string;
  journalBody: string;
  journalCta: string;
}

export interface NewsPageContent {
  heroTitle: string;
  heroSubtitle: string;
  categories: { key: "all" | NewsItem["categoryKey"]; label: string }[];
  pressOverline: string;
  pressTitle: string;
  pressBody: string;
  pressEmail: string;
  pressItems: { title: string; desc: string }[];
}

export interface ArticlePageContent {
  title: string;
  subtitle: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  imageCaption: string;
  lede: string;
  sections: { heading: string; body: string }[];
  pullQuote: string;
  pullQuoteAttr: string;
  tags: string[];
}

export interface ContactPageContent {
  heroTitle: string;
  heroSubtitle: string;
  channelsOverline: string;
  channelsTitle: string;
  channels: { label: string; email: string; desc: string }[];
  hqOverline: string;
  hqTitle: string;
  offices: { city: string; role: string; address: string; hours: string; phone: string; image: string }[];
}

export interface LoginPageContent {
  title: string;
  subtitle: string;
  benefitsOverline: string;
  benefitsTitle: string;
  benefits: { num: string; title: string; desc: string }[];
}

export type LegalTabKey = "privacy" | "cookies" | "accessibility" | "terms";

export interface LegalTabContent {
  key: LegalTabKey;
  tabLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  updated: string;
  sections: { heading: string; body: string; bullets?: string[] }[];
}

export interface PagesW3Content {
  branches: BranchesPageContent;
  cairo: CairoPageContent;
  partnerships: PartnershipsPageContent;
  news: NewsPageContent;
  sampleArticle: ArticlePageContent;
  contact: ContactPageContent;
  login: LoginPageContent;
  legal: Record<LegalTabKey, LegalTabContent>;
}

export const pagesW3: Record<Locale, PagesW3Content> = {
  en: {
    branches: {
      heroTitle: "Global Branches & Cultural Centres",
      heroSubtitle:
        "Explore European headquarters, eight European coordination offices, and regional hubs connecting communities across MENA, Africa, Asia, and the Americas.",
      regionLabels: {
        all: "All Regions",
        europe: "Europe",
        mena: "MENA",
        africa: "Africa",
        asia: "Asia",
        americas: "Americas",
      },
      legend: {
        hq: "Headquarters",
        office: "European Office",
        flagship: "Flagship Hub (Cairo)",
        planned: "Opening Soon",
      },
      subsiteOverline: "Localised Presence",
      subsiteTitle: "What Every Regional Centre Offers",
      subsites: [
        {
          num: "01",
          title: "Local Language Cohorts",
          desc: "In-person and hybrid CEFR courses scheduled around regional academic calendars with certified European instructors.",
          image: "/images/real-policy-roundtable.jpg",
        },
        {
          num: "02",
          title: "Regional Events & Summits",
          desc: "Public lectures, film evenings, literary translation salons, and bilateral university networking sessions.",
          image: "/images/real-cairo-conference.jpg",
        },
        {
          num: "03",
          title: "Consular & Academic Advisory",
          desc: "Dedicated briefings supporting scholarship candidates, visiting researchers, and cultural delegations preparing European travel.",
          image: "/images/real-parliament-handshake.jpg",
        },
      ],
    },
    cairo: {
      heroTitle: "EU.C.C.A Cairo Regional Centre",
      heroSubtitle:
        "Our anchor hub for the Middle East and North Africa — hosting CEFR language cohorts, fellowship advisory, public cultural dialogues, and consular liaison clinics.",
      urlBadge: "eucca.eu/cairo",
      aboutOverline: "Regional Anchor",
      aboutTitle: "A meeting place for European and Mediterranean exchange in Cairo",
      aboutBody:
        "Located in Zamalek, the Cairo Regional Centre connects Egyptian and regional students, educators, artists, and institutions directly with universities and cultural houses across all 27 EU Member States.",
      addressLabel: "Address",
      address: "18 Hassan Sabry Street, Zamalek, Cairo 11211, Egypt",
      hoursLabel: "Opening Hours",
      hours: "Sunday – Thursday · 09:00 – 17:00 EET",
      phoneLabel: "Telephone",
      phone: "+20 2 2736 0400",
      emailLabel: "Regional Desk",
      email: "cairo@eucca.eu",
      coursesOverline: "Local Learning",
      coursesTitle: "Open Language Cohorts in Cairo",
      eventsOverline: "Cultural Calendar",
      eventsTitle: "Upcoming Events in Cairo",
      events: [
        {
          date: "22 Jan 2027",
          category: "Advisory Clinic",
          title: "European Fellowship 2027 Information Evening",
          location: "Zamalek Reading Hall · Live Stream",
          image: "/images/real-cairo-conference.jpg",
        },
        {
          date: "04 Feb 2027",
          category: "Cultural Dialogue",
          title: "Mediterranean Translation & Contemporary Literature Forum",
          location: "Cairo Auditorium",
          image: "/images/real-policy-roundtable.jpg",
        },
        {
          date: "19 Feb 2027",
          category: "Open House",
          title: "Francophone & Multilingual Language Placement Day",
          location: "Language Commons, Floor 2",
          image: "/images/real-parliament-council.jpg",
        },
      ],
      consularOverline: "Mobility & Travel Support",
      consularTitle: "Consular Liaison & Visa Guidance",
      consularServices: [
        {
          num: "01",
          title: "Student Visa Checklists",
          desc: "Country-specific documentation guides tailored to scholarship holders and semester exchange students travelling to the EU.",
        },
        {
          num: "02",
          title: "Mobility Confirmation Letters",
          desc: "Verified award and enrollment letters prepared to accompany diplomatic and consular visa appointment dossiers.",
        },
        {
          num: "03",
          title: "Delegation & Researcher Briefings",
          desc: "Pre-departure orientation sessions covering residence registration, health coverage, and European university onboarding.",
        },
      ],
      teamOverline: "Regional Leadership",
      teamTitle: "Cairo Centre Directorate",
      team: [
        {
          initials: "NM",
          name: "Dr. Nadia Mansour",
          role: "Regional Director, MENA",
          bio: "Coordinates university partnerships, diplomatic outreach, and flagship cultural programming across North Africa and the Levant.",
        },
        {
          initials: "ML",
          name: "Marc Laurent",
          role: "Head of Language Programmes",
          bio: "Oversees CEFR curriculum delivery, teacher development, and remote assessment integrity across regional hubs.",
        },
        {
          initials: "SE",
          name: "Salma El-Sayed",
          role: "Scholarships & Consular Liaison Lead",
          bio: "Advises fellowship applicants on ECTS equivalence, dossier preparation, and diplomatic mission briefings.",
        },
      ],
    },
    partnerships: {
      heroTitle: "Institutional Partnerships & Cooperation",
      heroSubtitle:
        "Partner with the European Council for Culture Affairs to expand multilingual education, joint scientific research, and cross-border cultural exchange.",
      whyOverline: "Institutional Value",
      whyTitle: "One gateway linking 27 EU Member States with regional leadership",
      whyBody:
        "Partners work with EU.C.C.A through structured, transparent agreements covering academic mobility, bespoke language cohorts, joint publications, and international cultural forums.",
      whyPillars: [
        {
          num: "01",
          title: "Continental Reach",
          desc: "Connect simultaneously with institutions across 27 European Member States and regional centres spanning four continents.",
        },
        {
          num: "02",
          title: "Verified Quality Standards",
          desc: "All collaborative programmes adhere to CEFR assessment frameworks, ECTS credit transparency, and GDPR safeguards.",
        },
        {
          num: "03",
          title: "Long-Term Cultural Impact",
          desc: "Co-branded initiatives widen access for emerging scholars, translators, educators, and cultural practitioners.",
        },
      ],
      typesOverline: "Who We Collaborate With",
      typesTitle: "Five Partner Constituencies",
      partnerTypes: [
        { num: "01", title: "Universities & Research Centres", desc: "Dual-degree fellowships, joint laboratories, and faculty exchange chairs." },
        { num: "02", title: "Ministries & Diplomatic Missions", desc: "Bilateral cultural agreements, civil-service language tracks, and consular briefings." },
        { num: "03", title: "Cultural Houses & Museums", desc: "Curatorial residencies, travelling exhibitions, and heritage archive preservation." },
        { num: "04", title: "Foundations & Philanthropy", desc: "Scholarship endowments, open-access publishing funds, and youth mobility grants." },
        { num: "05", title: "Industry & Innovation Partners", desc: "AI ethics roundtables, applied fellowships, and workforce multilingual upskilling." },
      ],
      modelsOverline: "Cooperation Formats",
      modelsTitle: "Three Structured Partnership Models",
      models: [
        {
          num: "01",
          title: "Joint Language Cohorts",
          format: "Custom CEFR Tracks · 10–12 Weeks",
          desc: "Tailored online, live remote, or hybrid European language programmes built for university students, researchers, and public-sector teams.",
          image: "/images/real-policy-roundtable.jpg",
        },
        {
          num: "02",
          title: "Joint Mobility Fellowships",
          format: "Annual Calls · Joint Selection",
          desc: "Shared scholarship funds supporting Master, doctoral, and curatorial residencies across European partner faculties and cultural houses.",
          image: "/images/real-kyiv-university-exchange.jpg",
        },
        {
          num: "03",
          title: "Cultural Summits & Exhibitions",
          format: "Regional & European Venues",
          desc: "Co-convened conferences, translation salons, and open-access policy briefings published through the Council's editorial desk.",
          image: "/images/real-diplomatic-reception.jpg",
        },
      ],
      networkOverline: "Partner Ecosystem",
      networkTitle: "Academic & Cultural Institutions",
      partnersList: [
        { code: "KUL", name: "KU Leuven", city: "Leuven, Belgium" },
        { code: "SN3", name: "Sorbonne Nouvelle", city: "Paris, France" },
        { code: "FUB", name: "Freie Universität Berlin", city: "Berlin, Germany" },
        { code: "UBO", name: "University of Bologna", city: "Bologna, Italy" },
        { code: "UAM", name: "Universidad Autónoma", city: "Madrid, Spain" },
        { code: "UCY", name: "University of Athens", city: "Athens, Greece" },
        { code: "CU", name: "Cairo University", city: "Cairo, Egypt" },
        { code: "UW", name: "University of Warsaw", city: "Warsaw, Poland" },
      ],
      journalOverline: "Quarterly Publication",
      journalTitle: "European Cultural Review",
      journalIssue: "Issue 04 · Winter 2026/27",
      journalBody:
        "Our open-access quarterly journal brings together essays on multilingual education, Mediterranean heritage conservation, digital ethics, and scientific diplomacy authored by partner scholars across Europe and beyond.",
      journalCta: "Read Editorial Highlight",
    },
    news: {
      heroTitle: "News, Announcements & Media",
      heroSubtitle:
        "Official press releases, fellowship calls, language programme launches, and cultural dialogues across the EU.C.C.A network.",
      categories: [
        { key: "all", label: "All Updates" },
        { key: "governance", label: "Governance" },
        { key: "languages", label: "Languages" },
        { key: "scholarships", label: "Scholarships" },
        { key: "culture", label: "Culture" },
        { key: "branches", label: "Branches" },
        { key: "partnerships", label: "Partnerships" },
      ],
      pressOverline: "Press Corner",
      pressTitle: "Media Enquiries & Institutional Kit",
      pressBody:
        "Journalists, broadcasters, and partner communications teams may contact our press secretariat for official commentary, high-resolution imagery, interview requests, and approved brand marks.",
      pressEmail: "press@eucca.eu",
      pressItems: [
        { title: "Official Brand Marks", desc: "Vector full-color, reversed white, and compact emblem assets for editorial use." },
        { title: "Media Accreditation", desc: "Press passes for annual cultural summits, openings, and regional symposia." },
        { title: "Spokesperson Briefings", desc: "Direct interview scheduling with Council directors and academic leads." },
      ],
    },
    sampleArticle: {
      title: "EU.C.C.A Opens Unified Digital Gateway Across 27 EU Member States",
      subtitle:
        "Bringing ten thematic portals, all 24 official European languages, and regional cultural centres together in one accessible multilingual platform.",
      category: "Governance",
      date: "12 Dec 2026",
      readTime: "4 min read",
      author: "EU.C.C.A Editorial Secretariat",
      image: "/images/real-parliament-delegation.jpg",
      imageCaption: "EU.C.C.A official delegation at the European Parliament in Brussels marking the launch of the unified multilingual portal.",
      lede:
        "The European Council for Culture Affairs has inaugurated its unified digital gateway, establishing a single multilingual doorway for language learning, academic mobility, cultural dialogue, and institutional cooperation connecting all 27 EU Member States with partners worldwide.",
      sections: [
        {
          heading: "One Doorway Across Languages and Disciplines",
          body: "Learners, scholars, and partner institutions no longer need to navigate fragmented national portals to discover European opportunities. Ten specialised thematic portals operate under a single EUCCA ID profile — beginning with the European Languages Hub and Academic Mobility & Scholarships.",
        },
        {
          heading: "Native Parity for European Languages and Arabic",
          body: "Designed from the ground up for genuine LTR and RTL reading parity, the gateway ensures that Arabic-speaking students and researchers across MENA experience the exact same clarity, editorial hierarchy, and accessibility as European readers.",
        },
        {
          heading: "Strengthening Regional Hubs Led by Cairo",
          body: "Digital access pairs directly with in-person cultural diplomacy. Flagship regional centres such as Cairo complement online cohorts with speaking workshops, fellowship advisory clinics, translation salons, and consular visa briefings.",
        },
      ],
      pullQuote:
        "Cultural diplomacy flourishes when every learner and scholar — whether in Brussels, Cairo, Athens, or Nairobi — enters through the same clear, multilingual door.",
      pullQuoteAttr: "EU.C.C.A Council Assembly · December 2026",
      tags: ["Governance", "Digital Gateway", "24 EU Languages", "Cultural Diplomacy"],
    },
    contact: {
      heroTitle: "Contact the Secretariat",
      heroSubtitle:
        "Reach our European headquarters or regional desks for language enrollment, fellowship inquiries, press requests, and institutional cooperation.",
      channelsOverline: "Direct Desks",
      channelsTitle: "Secretariat Contact Channels",
      channels: [
        { label: "General Inquiries", email: "info@eucca.eu", desc: "Institutional information, events, and general correspondence." },
        { label: "Languages Hub", email: "languages@eucca.eu", desc: "CEFR courses, placement checks, and corporate or university cohorts." },
        { label: "Academic Mobility", email: "mobility@eucca.eu", desc: "Fellowship eligibility, ECTS guidance, and EUCCA ID dossiers." },
        { label: "Press & Media", email: "press@eucca.eu", desc: "Accreditation, interviews, and official media kit requests." },
      ],
      hqOverline: "European Headquarters",
      hqTitle: "Brussels & Amsterdam Seats",
      offices: [
        {
          city: "Brussels",
          role: "Institutional & Policy Seat",
          address: "Rue de la Loi 42, 1040 Brussels, Belgium",
          hours: "Mon – Fri · 09:00 – 17:30 CET",
          phone: "+32 2 555 0140",
          image: "/images/real-brussels-exterior.jpg",
        },
        {
          city: "Amsterdam",
          role: "Digital & Programmes Office",
          address: "Herengracht 210, 1016 BS Amsterdam, Netherlands",
          hours: "Mon – Fri · 09:00 – 17:30 CET",
          phone: "+31 20 555 0182",
          image: "/images/real-diplomatic-dialogue.jpg",
        },
      ],
    },
    login: {
      title: "EUCCA ID Portal",
      subtitle: "Single access to European language cohorts, scholarship applications, and verified certificates.",
      benefitsOverline: "Unified Account",
      benefitsTitle: "One profile across all ten EU.C.C.A portals",
      benefits: [
        { num: "01", title: "Saved Transcripts & CEFR Scores", desc: "Store language certificates and academic records once for multiple fellowship calls." },
        { num: "02", title: "Course Enrollment & Attendance", desc: "Manage hybrid, live remote, and self-paced cohorts alongside upcoming intake dates." },
        { num: "03", title: "Application Tracking", desc: "Follow fellowship review stages, interview invitations, and consular briefing checklists." },
        { num: "04", title: "GDPR Data Control", desc: "Download, update, or remove your personal profile transparently at any time." },
      ],
    },
    legal: {
      privacy: {
        key: "privacy",
        tabLabel: "Privacy Policy (GDPR)",
        heroTitle: "Privacy Policy & Data Protection",
        heroSubtitle: "How the European Council for Culture Affairs collects, safeguards, and processes personal information under the EU GDPR.",
        updated: "Last updated: December 2026",
        sections: [
          {
            heading: "1. Data Controller & Commitment",
            body: "EU.C.C.A processes personal data strictly in compliance with Regulation (EU) 2016/679 (General Data Protection Regulation — GDPR). Data collection is limited to what is necessary to deliver language instruction, fellowship evaluations, event bookings, and institutional correspondence.",
          },
          {
            heading: "2. Categories of Personal Data",
            body: "Depending on the services you select, we may process:",
            bullets: [
              "Identity and contact information (name, email, preferred language, country).",
              "Academic and CEFR language placement details submitted for courses or fellowships.",
              "Appointment and partnership inquiry notes submitted through official forms.",
            ],
          },
          {
            heading: "3. Your Rights Under GDPR",
            body: "You hold the right to access, rectify, export, restrict, or erase your personal data, and to withdraw consent at any time without affecting prior lawful processing. Contact privacy@eucca.eu to exercise any right.",
          },
        ],
      },
      cookies: {
        key: "cookies",
        tabLabel: "Cookie Policy",
        heroTitle: "Cookie Policy & Consent Controls",
        heroSubtitle: "Transparent disclosure of essential and optional cookies used across EU.C.C.A digital services.",
        updated: "Last updated: December 2026",
        sections: [
          {
            heading: "1. Essential Cookies",
            body: "Essential cookies are strictly required to remember your selected language (LTR/RTL), maintain navigation state, and record your GDPR cookie consent preferences. These cannot be switched off.",
          },
          {
            heading: "2. Optional Analytics",
            body: "Anonymous, privacy-preserving usage analytics remain disabled unless you explicitly opt in via the Cookie Preferences banner. No third-party advertising trackers are used on this portal.",
          },
          {
            heading: "3. Managing Your Preferences",
            body: "You may revisit or withdraw your consent at any time using the button below.",
          },
        ],
      },
      accessibility: {
        key: "accessibility",
        tabLabel: "Accessibility (WCAG 2.1 AA)",
        heroTitle: "Accessibility Statement",
        heroSubtitle: "Our commitment to equitable, barrier-free digital access aligned to WCAG 2.1 Level AA and EN 301 549.",
        updated: "Last updated: December 2026",
        sections: [
          {
            heading: "1. Conformance Standards",
            body: "EU.C.C.A strives to meet Web Content Accessibility Guidelines (WCAG) 2.1 Level AA across all English (LTR) and Arabic (RTL) portals.",
          },
          {
            heading: "2. Implemented Accessibility Measures",
            body: "Key usability measures across the gateway include:",
            bullets: [
              "High-contrast Flag Blue, Wordmark Blue, and Ink palettes verified at 4.5:1 or higher.",
              "Keyboard-accessible navigation, modals, accordions, and visible focus indicators.",
              "Proper semantic heading hierarchy, ARIA labels, and native RTL mirroring for Arabic.",
            ],
          },
          {
            heading: "3. Feedback & Support",
            body: "If you encounter an accessibility barrier, email accessibility@eucca.eu and our digital desk will respond within five working days with an accessible alternative.",
          },
        ],
      },
      terms: {
        key: "terms",
        tabLabel: "Terms of Use",
        heroTitle: "Terms of Use & Editorial Notice",
        heroSubtitle: "Conditions governing access to EU.C.C.A digital portals, publications, and institutional emblems.",
        updated: "Last updated: December 2026",
        sections: [
          {
            heading: "1. Use of Educational Resources",
            body: "Open-access articles, programme guides, and policy briefs published by EU.C.C.A may be cited for educational and non-commercial research with clear source attribution.",
          },
          {
            heading: "2. Brand Identity & Trademarks",
            body: "The EU.C.C.A emblem, wordmark, and cut blue shape are protected institutional marks and may not be altered, recoloured, stretched, or reproduced without written authorisation.",
          },
          {
            heading: "3. Applications & Accuracy",
            body: "Applicants submitting scholarship or course dossiers agree to provide accurate academic records. EU.C.C.A reserves the right to update cohort dates, fellowship deadlines, and policy documentation as programmes evolve.",
          },
        ],
      },
    },
  },
  ar: {
    branches: {
      heroTitle: "الفروع العالمية والمراكز الثقافية",
      heroSubtitle:
        "استكشف المقر الأوروبي ومكاتب التنسيق الثمانية والمراكز الإقليمية التي تربط المجتمعات في الشرق الأوسط وأفريقيا وآسيا والأمريكتين.",
      regionLabels: {
        all: "جميع المناطق",
        europe: "أوروبا",
        mena: "الشرق الأوسط وشمال أفريقيا",
        africa: "أفريقيا",
        asia: "آسيا",
        americas: "الأمريكتان",
      },
      legend: {
        hq: "المقر الرئيسي",
        office: "مكتب أوروبي",
        flagship: "المركز الإقليمي (القاهرة)",
        planned: "يُفتح قريباً",
      },
      subsiteOverline: "حضور محلي مخصص",
      subsiteTitle: "ما يقدّمه كل مركز إقليمي",
      subsites: [
        {
          num: "01",
          title: "دفعات اللغات المحلية",
          desc: "دورات CEFR حضورية وهجينة مجدولة وفق التقويم الأكاديمي الإقليمي بإشراف مدربين أوروبيين معتمدين.",
          image: "/images/real-policy-roundtable.jpg",
        },
        {
          num: "02",
          title: "الفعاليات والمنتديات الإقليمية",
          desc: "محاضرات عامة، أمسيات ثقافية، صالونات للترجمة الأدبية، ولقاءات تواصل بين الجامعات.",
          image: "/images/real-cairo-conference.jpg",
        },
        {
          num: "03",
          title: "الإرشاد القنصلي والأكاديمي",
          desc: "جلسات توجيهية تدعم المرشحين للمنح والباحثين الزائرين والوفود الثقافية أثناء التحضير للسفر إلى أوروبا.",
          image: "/images/real-parliament-handshake.jpg",
        },
      ],
    },
    cairo: {
      heroTitle: "مركز EU.C.C.A الإقليمي بالقاهرة",
      heroSubtitle:
        "مركزنا المحوري في الشرق الأوسط وشمال أفريقيا — يستضيف دورات اللغات CEFR وإرشاد المنح والحوارات الثقافية وعيادات التنسيق القنصلي.",
      urlBadge: "eucca.eu/cairo",
      aboutOverline: "المركز المحوري",
      aboutTitle: "ملتقى التبادل الأوروبي والمتوسطي في قلب القاهرة",
      aboutBody:
        "يقع مركز القاهرة الإقليمي في حي الزمالك، ويربط الطلاب والأكاديميين والمبدعين والمؤسسات في مصر والمنطقة مباشرة بالجامعات والمراكز الثقافية عبر الدول الأعضاء الـ 27 في الاتحاد الأوروبي.",
      addressLabel: "العنوان",
      address: "18 شارع حسن صبري، الزمالك، القاهرة 11211، مصر",
      hoursLabel: "ساعات العمل",
      hours: "الأحد – الخميس · 09:00 – 17:00 بتوقيت القاهرة",
      phoneLabel: "الهاتف",
      phone: "+20 2 2736 0400",
      emailLabel: "البريد الإقليمي",
      email: "cairo@eucca.eu",
      coursesOverline: "التعلم المحلي",
      coursesTitle: "دورات اللغات المفتوحة في القاهرة",
      eventsOverline: "الأجندة الثقافية",
      eventsTitle: "الفعاليات القادمة في القاهرة",
      events: [
        {
          date: "22 يناير 2027",
          category: "ندوة إرشادية",
          title: "الأمسية التعريفية لزمالة أوروبا 2027",
          location: "قاعة القراءة بالزمالك · بث مباشر",
          image: "/images/real-cairo-conference.jpg",
        },
        {
          date: "04 فبراير 2027",
          category: "حوار ثقافي",
          title: "منتدى الترجمة المتوسطية والأدب المعاصر",
          location: "مسرح مركز القاهرة",
          image: "/images/real-policy-roundtable.jpg",
        },
        {
          date: "19 فبراير 2027",
          category: "يوم مفتوح",
          title: "يوم تحديد المستوى للغات الأوروبية المتعددة",
          location: "جناح اللغات · الدور الثاني",
          image: "/images/real-parliament-council.jpg",
        },
      ],
      consularOverline: "دعم السفر والتنقل",
      consularTitle: "التنسيق القنصلي وإرشادات التأشيرات",
      consularServices: [
        {
          num: "01",
          title: "قوائم مستندات تأشيرة الدراسة",
          desc: "أدلة توثيق مخصصة لكل دولة أوروبية لدعم الحاصلين على المنح وطلاب التبادل الفصلي.",
        },
        {
          num: "02",
          title: "خطابات تأكيد المنح والدراسة",
          desc: "خطابات قبول وتسجيل موثقة تُرفق بملفات مواعيد التأشيرات في السفارات والقنصليات.",
        },
        {
          num: "03",
          title: "لقاءات التوجيه قبل السفر",
          desc: "جلسات إرشادية للباحثين والوفود تشمل تسجيل الإقامة والتأمين الصحي والاندماج الجامعي.",
        },
      ],
      teamOverline: "القيادة الإقليمية",
      teamTitle: "إدارة مركز القاهرة",
      team: [
        {
          initials: "NM",
          name: "د. نادية منصور",
          role: "المديرة الإقليمية للشرق الأوسط وشمال أفريقيا",
          bio: "تشرف على شراكات الجامعات والتواصل الدبلوماسي والبرامج الثقافية الرئيسية في المنطقة.",
        },
        {
          initials: "ML",
          name: "مارك لوران",
          role: "رئيس برامج اللغات",
          bio: "يقود تنفيذ مناهج CEFR وتطوير المدربين وضمان نزاهة التقييمات عن بُعد.",
        },
        {
          initials: "SE",
          name: "سلمى السيد",
          role: "مسؤولة المنح والتنسيق القنصلي",
          bio: "تقدّم الاستشارات للمتقدمين حول معادلة ECTS وتجهيز الملفات وإرشادات السفارات.",
        },
      ],
    },
    partnerships: {
      heroTitle: "الشراكات والتعاون المؤسسي",
      heroSubtitle:
        "شارك المجلس الأوروبي للشؤون الثقافية في توسيع تعليم اللغات والبحث العلمي المشترك والتبادل الثقافي العابر للحدود.",
      whyOverline: "القيمة المؤسسية",
      whyTitle: "بوابة واحدة تربط 27 دولة أوروبية بالقيادات الإقليمية",
      whyBody:
        "يتعاون الشركاء مع EU.C.C.A عبر اتفاقيات واضحة وشفافة تشمل الحراك الأكاديمي والدورات اللغوية المخصصة والمنشورات المشتركة والمنتديات الدولية.",
      whyPillars: [
        {
          num: "01",
          title: "انتشار أوروبي وعالمي",
          desc: "التواصل المباشر مع مؤسسات عبر الدول الأعضاء الـ 27 والمراكز الإقليمية في أربع قارات.",
        },
        {
          num: "02",
          title: "معايير جودة موثقة",
          desc: "تلتزم جميع البرامج المشتركة بأطر تقييم CEFR وشفافية ساعات ECTS وضوابط حماية البيانات GDPR.",
        },
        {
          num: "03",
          title: "أثر ثقافي مستدام",
          desc: "توسع المبادرات المشتركة فرص الوصول أمام الباحثين الشباب والمترجمين والمربين والمبدعين.",
        },
      ],
      typesOverline: "مجالات التعاون",
      typesTitle: "خمس فئات من الشركاء",
      partnerTypes: [
        { num: "01", title: "الجامعات ومراكز الأبحاث", desc: "زمالات الدرجات المشتركة، المختبرات البحثية، وكراسي تبادل الأساتذة." },
        { num: "02", title: "الوزارات والبعثات الدبلوماسية", desc: "الاتفاقيات الثقافية الثنائية، برامج اللغات للكوادر، وجلسات الإرشاد القنصلي." },
        { num: "03", title: "المؤسسات الثقافية والمتاحف", desc: "إقامات أمناء المتاحف، المعارض المتنقلة، وحفظ الأرشيف التراثي." },
        { num: "04", title: "المؤسسات المانحة والوقفية", desc: "صناديق المنح الدراسية، دعم النشر المفتوح، وبرامج حراك الشباب." },
        { num: "05", title: "شركاء الابتكار والقطاعات المهنية", desc: "منتديات أخلاقيات الذكاء الاصطناعي والزمالات التطبيقية وتطوير المهارات اللغوية." },
      ],
      modelsOverline: "صيغ العمل المشترك",
      modelsTitle: "ثلاثة نماذج للتعاون المؤسسي",
      models: [
        {
          num: "01",
          title: "دفعات لغوية مخصصة",
          format: "مسارات CEFR · 10–12 أسبوعاً",
          desc: "برامج أوروبية مصممة عبر الإنترنت أو بنظام هجين لطلاب الجامعات والباحثين والفرق الحكومية.",
          image: "/images/real-policy-roundtable.jpg",
        },
        {
          num: "02",
          title: "زمالات حراك أكاديمي مشتركة",
          format: "دعوات سنوية · تحكيم مشترك",
          desc: "منح مشتركة لدعم برامج الماجستير والدكتوراه والإقامات الثقافية في الكليات والمتاحف الأوروبية.",
          image: "/images/real-kyiv-university-exchange.jpg",
        },
        {
          num: "03",
          title: "القمم والمعارض الثقافية",
          format: "أوروبا والمراكز الإقليمية",
          desc: "تنظيم مؤتمرات وصالونات ترجمة وأوراق سياسات مفتوحة تُنشر عبر المكتب التحريري للمجلس.",
          image: "/images/real-diplomatic-reception.jpg",
        },
      ],
      networkOverline: "شبكة الشركاء",
      networkTitle: "المؤسسات الأكاديمية والثقافية",
      partnersList: [
        { code: "KUL", name: "KU Leuven", city: "لوفان، بلجيكا" },
        { code: "SN3", name: "Sorbonne Nouvelle", city: "باريس، فرنسا" },
        { code: "FUB", name: "Freie Universität Berlin", city: "برلين، ألمانيا" },
        { code: "UBO", name: "University of Bologna", city: "بولونيا، إيطاليا" },
        { code: "UAM", name: "Universidad Autónoma", city: "مدريد، إسبانيا" },
        { code: "UCY", name: "University of Athens", city: "أثينا، اليونان" },
        { code: "CU", name: "جامعة القاهرة", city: "القاهرة، مصر" },
        { code: "UW", name: "University of Warsaw", city: "وارسو، بولندا" },
      ],
      journalOverline: "الإصدار الفصلي",
      journalTitle: "المجلة الأوروبية للشؤون الثقافية",
      journalIssue: "العدد 04 · شتاء 2026/27",
      journalBody:
        "مجلة فصلية مفتوحة الوصول تضم مقالات بحثية حول تعليم اللغات المتعددة، وحفظ التراث المتوسطي، والأخلاقيات الرقمية، والدبلوماسية العلمية بأقلام باحثين من أوروبا والعالم.",
      journalCta: "اقرأ المقال الافتتاحي",
    },
    news: {
      heroTitle: "الأخبار والإعلانات والمركز الإعلامي",
      heroSubtitle:
        "البيانات الرسمية ودعوات المنح وإطلاق برامج اللغات والحوارات الثقافية عبر شبكة EU.C.C.A.",
      categories: [
        { key: "all", label: "جميع الأخبار" },
        { key: "governance", label: "الحوكمة" },
        { key: "languages", label: "اللغات" },
        { key: "scholarships", label: "المنح" },
        { key: "culture", label: "الثقافة" },
        { key: "branches", label: "الفروع" },
        { key: "partnerships", label: "الشراكات" },
      ],
      pressOverline: "ركن الصحافة",
      pressTitle: "الاستفسارات الإعلامية والحقيبة الصحفية",
      pressBody:
        "يمكن للصحفيين وفرق الاتصال المؤسسي التواصل مع المكتب الإعلامي للحصول على التصريحات الرسمية والصور عالية الدقة وتنسيق المقابلات والشعارات المعتمدة.",
      pressEmail: "press@eucca.eu",
      pressItems: [
        { title: "الشعارات الرسمية المعتمدة", desc: "ملفات فيكتور ملونة وبيضاء معكوسة وأيقونات للاستخدام التحريري." },
        { title: "الاعتماد الإعلامي", desc: "تصاريح تغطية القمم الثقافية السنوية والندوات الإقليمية." },
        { title: "مقابلات المتحدثين الرسميين", desc: "تنسيق مباشر للقاءات مع مديري المجلس ورؤساء البرامج الأكاديمية." },
      ],
    },
    sampleArticle: {
      title: "إطلاق البوابة الرقمية الموحدة لـ EU.C.C.A عبر 27 دولة أوروبية",
      subtitle:
        "جمع عشر بوابات تخصصية وجميع اللغات الأوروبية الرسمية الـ 24 والمراكز الثقافية الإقليمية في منصة واحدة ميسّرة متعددة اللغات.",
      category: "الحوكمة",
      date: "12 ديسمبر 2026",
      readTime: "4 دقائق قراءة",
      author: "الأمانة التحريرية لـ EU.C.C.A",
      image: "/images/real-parliament-delegation.jpg",
      imageCaption: "الوفد الرسمي للمجلس الأوروبي للشؤون الثقافية أمام البرلمان الأوروبي في بروكسل بمناسبة إطلاق البوابة الرقمية الموحدة.",
      lede:
        "دشّن المجلس الأوروبي للشؤون الثقافية بوابته الرقمية الموحدة، مرسخاً مدخلاً واحداً متعدد اللغات لتعلّم اللغات والحراك الأكاديمي والحوار الثقافي والتعاون المؤسسي بين الدول الأعضاء الـ 27 وشركاء أوروبا حول العالم.",
      sections: [
        {
          heading: "بوابة واحدة تجمع اللغات والتخصصات",
          body: "لم يعد الطلاب والباحثون والمؤسسات الشريكة بحاجة إلى التنقل بين منصات متفرقة للوصول إلى الفرص الأوروبية. تعمل البوابات التخصصية العشر تحت حساب موحد (EUCCA ID) بدءاً من بوابة اللغات الأوروبية وبوابة التعليم والمنح.",
        },
        {
          heading: "تكافؤ أصيل بين اللغات الأوروبية والعربية",
          body: "صُممت البوابة من الأساس لتحقيق تكافؤ حقيقي بين اتجاهي LTR وRTL، مما يمنح القراء والطلاب الناطقين بالعربية في الشرق الأوسط وشمال أفريقيا التجربة نفسها من الوضوح وسهولة القراءة وإتاحة الوصول.",
        },
        {
          heading: "تعزيز المراكز الإقليمية بقيادة القاهرة",
          body: "يتكامل الحضور الرقمي مع الدبلوماسية الثقافية المباشرة؛ حيث تدعم المراكز الإقليمية مثل القاهرة البرامج الرقمية بورش محادثة حضورية وعيادات إرشاد للمنح وصالونات ترجمة وجلسات تنسيق قنصلي.",
        },
      ],
      pullQuote:
        "تزدهر الدبلوماسية الثقافية حين يدخل كل متعلم وباحث — سواء في بروكسل أو القاهرة أو أثينا أو نيروبي — من الباب الواضح نفسه وبلغته الأم.",
      pullQuoteAttr: "جمعية مجلس EU.C.C.A · ديسمبر 2026",
      tags: ["الحوكمة", "البوابة الرقمية", "24 لغة أوروبية", "الدبلوماسية الثقافية"],
    },
    contact: {
      heroTitle: "تواصل مع الأمانة العامة",
      heroSubtitle:
        "تواصل مع مقرنا الأوروبي أو مكاتبنا الإقليمية حول تسجيل الدورات واستفسارات المنح والطلبات الإعلامية والتعاون المؤسسي.",
      channelsOverline: "قنوات مباشرة",
      channelsTitle: "مكاتب الاتصال بالأمانة العامة",
      channels: [
        { label: "الاستفسارات العامة", email: "info@eucca.eu", desc: "المعلومات المؤسسية والفعاليات والمراسلات العامة." },
        { label: "بوابة اللغات", email: "languages@eucca.eu", desc: "دورات CEFR وتحديد المستوى وبرامج الجامعات والمؤسسات." },
        { label: "التعليم والمنح", email: "mobility@eucca.eu", desc: "شروط الزمالات وإرشادات ECTS وملفات EUCCA ID." },
        { label: "الصحافة والإعلام", email: "press@eucca.eu", desc: "الاعتماد الإعلامي والمقابلات والحقيبة الصحفية الرسمية." },
      ],
      hqOverline: "المقر الأوروبي",
      hqTitle: "مقرا بروكسل وأمستردام",
      offices: [
        {
          city: "بروكسل",
          role: "المقر المؤسسي والسياسات",
          address: "Rue de la Loi 42, 1040 Brussels, Belgium",
          hours: "الإثنين – الجمعة · 09:00 – 17:30 CET",
          phone: "+32 2 555 0140",
          image: "/images/real-brussels-exterior.jpg",
        },
        {
          city: "أمستردام",
          role: "مكتب البرامج والمنصة الرقمية",
          address: "Herengracht 210, 1016 BS Amsterdam, Netherlands",
          hours: "الإثنين – الجمعة · 09:00 – 17:30 CET",
          phone: "+31 20 555 0182",
          image: "/images/real-diplomatic-dialogue.jpg",
        },
      ],
    },
    login: {
      title: "بوابة EUCCA ID",
      subtitle: "دخول موحد لدورات اللغات الأوروبية وطلبات المنح الدراسية والشهادات الموثقة.",
      benefitsOverline: "حساب موحد",
      benefitsTitle: "ملف واحد عبر جميع بوابات EU.C.C.A العشر",
      benefits: [
        { num: "01", title: "حفظ الشهادات ونتائج CEFR", desc: "ارفع مستنداتك الأكاديمية وشهادات اللغة مرة واحدة للتقديم على عدة منح." },
        { num: "02", title: "متابعة الدورات والحضور", desc: "أدر مساراتك الهجينة والمباشرة والذاتية وتواريخ الدفعات القادمة." },
        { num: "03", title: "تتبع طلبات الزمالات", desc: "تابع مراحل التحكيم ومواعيد المقابلات وقوائم الإرشاد القنصلي." },
        { num: "04", title: "تحكم كامل في البيانات (GDPR)", desc: "قم بتحديث بياناتك أو تنزيلها أو حذف حسابك بشفافية في أي وقت." },
      ],
    },
    legal: {
      privacy: {
        key: "privacy",
        tabLabel: "سياسة الخصوصية (GDPR)",
        heroTitle: "سياسة الخصوصية وحماية البيانات",
        heroSubtitle: "كيف يجمع المجلس الأوروبي للشؤون الثقافية البيانات الشخصية ويحميها ويعالجها وفق لائحة GDPR الأوروبية.",
        updated: "آخر تحديث: ديسمبر 2026",
        sections: [
          {
            heading: "1. مسؤولية حماية البيانات والالتزام",
            body: "يعالج EU.C.C.A البيانات الشخصية وفق اللائحة الأوروبية العامة لحماية البيانات (EU) 2016/679 (GDPR)، ويقتصر الجمع على ما يلزم لتقديم الدورات وتقييم المنح وحجز المواعيد والمراسلات المؤسسية.",
          },
          {
            heading: "2. فئات البيانات المعالجة",
            body: "وفقاً للخدمة التي تختارها، قد نعالج:",
            bullets: [
              "بيانات الهوية والتواصل (الاسم، البريد الإلكتروني، اللغة المفضلة، الدولة).",
              "المؤهلات الأكاديمية ونتائج تحديد مستوى CEFR للدورات أو المنح.",
              "ملاحظات طلبات المواعيد والشراكات المقدمة عبر النماذج الرسمية.",
            ],
          },
          {
            heading: "3. حقوقك وفق GDPR",
            body: "لك الحق في الوصول إلى بياناتك أو تصحيحها أو نقلها أو تقييدها أو حذفها، وسحب الموافقة في أي وقت عبر مراسلة privacy@eucca.eu.",
          },
        ],
      },
      cookies: {
        key: "cookies",
        tabLabel: "ملفات الارتباط",
        heroTitle: "سياسة ملفات الارتباط وإدارة الموافقة",
        heroSubtitle: "توضيح شفاف للملفات الأساسية والاختيارية المستخدمة عبر خدمات EU.C.C.A الرقمية.",
        updated: "آخر تحديث: ديسمبر 2026",
        sections: [
          {
            heading: "1. الملفات الأساسية",
            body: "ضرورية لتذكر اللغة المختارة (LTR/RTL) وضبط التنقل وحفظ تفضيلات موافقة الخصوصية الخاصة بك ولا يمكن تعطيلها.",
          },
          {
            heading: "2. التحليلات الاختيارية",
            body: "تظل إحصاءات الاستخدام المجهولة معطلة تماماً ما لم تمنح موافقتك الصريحة عبر شريط تفضيلات الخصوصية، ولا نستخدم أي متتبعات إعلانية خارجية.",
          },
          {
            heading: "3. تعديل التفضيلات",
            body: "يمكنك مراجعة اختياراتك أو تعديلها في أي وقت عبر الزر أدناه.",
          },
        ],
      },
      accessibility: {
        key: "accessibility",
        tabLabel: "إتاحة الوصول (WCAG 2.1 AA)",
        heroTitle: "بيان إتاحة الوصول الرقمي",
        heroSubtitle: "التزامنا بالوصول الرقمي العادل المتوافق مع معيار WCAG 2.1 AA والمواصفة الأوروبية EN 301 549.",
        updated: "آخر تحديث: ديسمبر 2026",
        sections: [
          {
            heading: "1. معايير التوافق",
            body: "يحرص المجلس الأوروبي للشؤون الثقافية على استيفاء إرشادات إتاحة محتوى الويب (WCAG) 2.1 المستوى AA عبر جميع البوابات الإنجليزية (LTR) والعربية (RTL).",
          },
          {
            heading: "2. إجراءات إتاحة الوصول المطبّقة",
            body: "تشمل أبرز الإجراءات المتاحة:",
            bullets: [
              "نسب تباين عالية للأزرق الرسمي والألوان الأساسية بمعدل 4.5:1 أو أعلى.",
              "دعم كامل للتنقل بلوحة المفاتيح والنوافذ المنبثقة وحلقات التركيز المرئية.",
              "تسلسل دلالي سليم للعناوين ووسوم ARIA وانعكاس RTL أصيل للغة العربية.",
            ],
          },
          {
            heading: "3. الملاحظات والدعم",
            body: "إذا واجهت أي عائق في الوصول إلى المحتوى، راسل accessibility@eucca.eu وسيرد فريقنا خلال خمسة أيام عمل ببديل ميسّر.",
          },
        ],
      },
      terms: {
        key: "terms",
        tabLabel: "الشروط والأحكام",
        heroTitle: "شروط الاستخدام والإشعار التحريري",
        heroSubtitle: "القواعد المنظمة للوصول إلى بوابات ومنشورات وشعارات المجلس الأوروبي للشؤون الثقافية.",
        updated: "آخر تحديث: ديسمبر 2026",
        sections: [
          {
            heading: "1. استخدام الموارد التعليمية",
            body: "يجوز الاستشهاد بالمقالات والأدلة وأوراق السياسات مفتوحة الوصول المنشورة على بوابة EU.C.C.A لأغراض تعليمية وبحثية غير تجارية مع الإشارة الواضحة إلى المصدر.",
          },
          {
            heading: "2. الهوية البصرية والعلامة المؤسسية",
            body: "يُعد شعار EU.C.C.A والشكل الأزرق المقتطع علامتين مؤسسيتين محميتين، ولا يجوز تعديلهما أو تغيير ألوانهما أو إعادة استخدامهما دون إذن خطي.",
          },
          {
            heading: "3. دقة الطلبات والمحتوى",
            body: "يلتزم المتقدمون للدورات والمنح بتقديم بيانات أكاديمية صحيحة ودقيقة، ويحتفظ المجلس بحق تحديث مواعيد الدفعات والمنح والإرشادات التنظيمية عند الحاجة.",
          },
        ],
      },
    },
  },
};
