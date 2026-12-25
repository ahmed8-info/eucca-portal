import type { FaqItem, Locale } from "./types";

export interface AboutPageContent {
  heroTitle: string;
  heroSubtitle: string;
  visionOverline: string;
  visionTitle: string;
  visionBody: string;
  missionLabel: string;
  missionText: string;
  scopeBullets: string[];
  archiveCaption: string;
  multiOverline: string;
  multiTitle: string;
  multiBody: string;
  multiStats: { value: string; label: string }[];
  archOverline: string;
  archTitle: string;
  archTiers: { tier: string; title: string; count: string; desc: string; image: string }[];
  impactOverline: string;
  impactTitle: string;
  impactHeaders: [string, string, string, string];
  impactRows: { pillar: string; scope: string; services: string; audience: string }[];
  govOverline: string;
  govTitle: string;
  councilBodies: { num: string; title: string; desc: string }[];
  compOverline: string;
  compTitle: string;
  standards: { code: string; title: string; desc: string }[];
  galleryOverline: string;
  galleryTitle: string;
  galleryItems: { location: string; title: string; image: string }[];
}

export interface LanguagesPageContent {
  heroTitle: string;
  heroSubtitle: string;
  introOverline: string;
  introTitle: string;
  introBody: string;
  cefrOverline: string;
  cefrTitle: string;
  cefrLevels: { code: string; name: string; desc: string }[];
  modesOverline: string;
  modesTitle: string;
  modes: { num: string; title: string; schedule: string; desc: string; image: string }[];
  certOverline: string;
  certTitle: string;
  certBody: string;
  certBullets: string[];
  faqOverline: string;
  faqTitle: string;
}

export interface FrenchCourseContent {
  heroTitle: string;
  heroSubtitle: string;
  meta: { label: string; value: string }[];
  overviewOverline: string;
  overviewTitle: string;
  overviewBody: string;
  outcomesTitle: string;
  outcomes: { num: string; title: string; desc: string }[];
  syllabusOverline: string;
  syllabusTitle: string;
  syllabus: FaqItem[];
  intakesOverline: string;
  intakesTitle: string;
  intakeHeaders: [string, string, string, string];
  intakeRows: { date: string; mode: string; location: string; status: string }[];
  certTitle: string;
  certBody: string;
}

export interface MobilityPageContent {
  heroTitle: string;
  heroSubtitle: string;
  introOverline: string;
  introTitle: string;
  introBody: string;
  highlights: { value: string; label: string }[];
  uniOverline: string;
  uniTitle: string;
  uniNote: string;
  universities: { country: string; name: string; focus: string; seats: string; image: string }[];
  tracksOverline: string;
  tracksTitle: string;
  tracks: { num: string; duration: string; title: string; desc: string; image: string }[];
  recogOverline: string;
  recogTitle: string;
  recogBody: string;
  flowSteps: { step: string; title: string; desc: string }[];
  faqOverline: string;
  faqTitle: string;
}

export interface ScholarshipDetailContent {
  heroTitle: string;
  heroSubtitle: string;
  pills: { label: string; value: string }[];
  overviewOverline: string;
  overviewTitle: string;
  overviewBody: string;
  eligOverline: string;
  eligTitle: string;
  eligHeaders: [string, string, string];
  eligRows: { criterion: string; requirement: string; note: string }[];
  benefitsOverline: string;
  benefitsTitle: string;
  benefits: { num: string; title: string; desc: string }[];
  docsOverline: string;
  docsTitle: string;
  documents: string[];
  timelineOverline: string;
  timelineTitle: string;
  timeline: { step: string; date: string; title: string; desc: string }[];
  visaTitle: string;
  visaBody: string;
}

export interface PagesW2Content {
  about: AboutPageContent;
  languages: LanguagesPageContent;
  frenchCourse: FrenchCourseContent;
  mobility: MobilityPageContent;
  scholarshipDetail: ScholarshipDetailContent;
}

export const pagesW2: Record<Locale, PagesW2Content> = {
  en: {
    about: {
      heroTitle: "About the European Council for Culture Affairs",
      heroSubtitle:
        "A pan-European cultural, scientific, and linguistic institution connecting all 27 EU Member States with communities, learners, and universities worldwide.",
      visionOverline: "Vision, Mission & Scope",
      visionTitle: "Shared European heritage built as a single collaborative gateway",
      visionBody:
        "The European Council for Culture Affairs (EU.C.C.A) serves as a continental bridge for cultural diplomacy, academic mobility, and multilingual learning. Bringing together Europe's universities, research networks, cultural houses, and all 24 official European languages, it offers one accessible doorway for students, scholars, and citizens everywhere.",
      missionLabel: "Core Mission",
      missionText:
        "To widen equitable access to European languages, academic mobility, cultural dialogue, and open scientific cooperation across Europe, the Middle East, Africa, Asia, and the Americas.",
      scopeBullets: [
        "Pan-European scope connecting all 27 EU Member States.",
        "Ten specialised thematic portals unified under one EUCCA ID account.",
        "Open-access publishing commitment for funded research and curricula.",
        "Dedicated regional branches delivering courses, fellowships, and cultural events.",
      ],
      archiveCaption: "EU.C.C.A official delegation at the European Parliament, Brussels",
      multiOverline: "Native Multilingualism",
      multiTitle: "24 official European languages plus Arabic",
      multiBody:
        "Every service and publication is designed for genuine LTR and RTL parity — preserving typography discipline, clear navigation, and culturally attentive guidance across Europe and partner countries.",
      multiStats: [
        { value: "24", label: "Official EU Languages" },
        { value: "40+", label: "Regional & Global Hubs" },
        { value: "27", label: "EU Member States" },
        { value: "10", label: "Thematic Portals" },
      ],
      archOverline: "Global Presence",
      archTitle: "Three-Tier International Network",
      archTiers: [
        {
          tier: "Tier 01 · Central Seat",
          title: "European Headquarters (Brussels / Amsterdam)",
          count: "1 HQ",
          desc: "Central direction, academic quality assurance, European institutional relations, and cross-border partnership agreements.",
          image: "/images/real-parliament-council.jpg",
        },
        {
          tier: "Tier 02 · Coordination",
          title: "European Coordination Offices",
          count: "8 Offices",
          desc: "Liaison offices in Paris, Berlin, Rome, Madrid, Vienna, Stockholm, Warsaw, and Athens linking universities and cultural ministries.",
          image: "/images/real-diplomatic-reception.jpg",
        },
        {
          tier: "Tier 03 · Regional Centres",
          title: "MENA & Global Cultural Hubs",
          count: "40+ Hubs",
          desc: "Anchored by Cairo (eucca.eu/cairo) alongside 9 regional MENA hubs and international centres across Africa, Asia, and the Americas.",
          image: "/images/real-cairo-conference.jpg",
        },
      ],
      impactOverline: "Core Programmes & Impact",
      impactTitle: "What We Offer Communities & Partners",
      impactHeaders: ["Programme Pillar", "Geographic Scope", "Key Services & Formats", "Primary Audience"],
      impactRows: [
        {
          pillar: "Languages & Certification",
          scope: "24 Official EU Languages + Arabic",
          services: "CEFR A1–C2 courses (online, live remote, in-branch), placement checks, and verified credentials.",
          audience: "Students, professionals, lifelong learners",
        },
        {
          pillar: "Academic Mobility & Grants",
          scope: "27 EU Member States & Global Partners",
          services: "Scholarships, doctoral fellowships, semester exchanges, ECTS guidance, and EUCCA ID dossiers.",
          audience: "Undergraduates, graduates, researchers",
        },
        {
          pillar: "Cultural Heritage & Arts",
          scope: "Europe, MENA & International Hubs",
          services: "Exhibitions, literary translation programmes, museum residencies, and annual cultural summits.",
          audience: "Creatives, curators, public audiences",
        },
        {
          pillar: "Science & Digital Dialogue",
          scope: "Cross-Border Partner Networks",
          services: "Joint research chairs, open-access policy briefs, AI ethics forums, and faculty workshops.",
          audience: "Universities, ministries, innovators",
        },
      ],
      govOverline: "Council Governance",
      govTitle: "Leadership & Institutional Stewardship",
      councilBodies: [
        {
          num: "01",
          title: "Council Assembly",
          desc: "Sets pan-European cultural, educational, and linguistic priorities across all 27 Member States and approves annual programme calendars.",
        },
        {
          num: "02",
          title: "Academic & Cultural Advisory Board",
          desc: "Brings together university rectors, linguists, museum directors, and scientific fellows to safeguard CEFR and fellowship standards.",
        },
        {
          num: "03",
          title: "Regional Branch Directorate",
          desc: "Coordinates European offices and global hubs led by Cairo to deliver accessible local classes, events, and consular visa briefings.",
        },
      ],
      compOverline: "Public Commitments",
      compTitle: "Built to European Digital Standards",
      standards: [
        {
          code: "GDPR",
          title: "Data Protection & Privacy",
          desc: "Minimal data collection, explicit opt-in consent, granular cookie control, and transparent protection of learner and applicant records.",
        },
        {
          code: "OPEN ACCESS",
          title: "Shared European Knowledge",
          desc: "Publicly funded syllabi, policy briefs, and cultural archives remain freely discoverable for educators, students, and citizens.",
        },
        {
          code: "WCAG 2.1 AA",
          title: "Accessibility & Contrast",
          desc: "Keyboard-navigable controls, visible focus rings, semantic headings, proper RTL mirroring, and verified contrast ratios.",
        },
      ],
      galleryOverline: "Field Activities & Delegations",
      galleryTitle: "EU.C.C.A in Action Across Europe & Partner Regions",
      galleryItems: [
        {
          location: "Brussels, Belgium",
          title: "Official Delegation at the European Parliament",
          image: "/images/real-parliament-delegation.jpg",
        },
        {
          location: "Brussels, Belgium",
          title: "European Parliamentary Council Session",
          image: "/images/real-parliament-council.jpg",
        },
        {
          location: "European Parliament",
          title: "Bilateral Diplomatic Exchange & Dialogue",
          image: "/images/real-parliament-handshake.jpg",
        },
        {
          location: "University Partners",
          title: "Academic Cooperation Charter & MoU Signing",
          image: "/images/real-academic-mou-charter.jpg",
        },
        {
          location: "Cairo, Egypt",
          title: "Regional Institutional Conference & Policy Forum",
          image: "/images/real-cairo-conference.jpg",
        },
        {
          location: "Media & Press",
          title: "Official Press Briefing & Broadcast Interview",
          image: "/images/real-media-press-interview.jpg",
        },
      ],
    },
    languages: {
      heroTitle: "European Languages Hub",
      heroSubtitle:
        "CEFR-aligned programmes across all 24 official languages of the European Union — delivered online, in live remote cohorts, and across regional branches.",
      introOverline: "Portal 01 · Active",
      introTitle: "Structured multilingual learning from A1 Foundations to C2 Mastery",
      introBody:
        "Whether preparing for university mobility, diplomatic correspondence, or lifelong cultural exchange, every EU.C.C.A syllabus is mapped to the Common European Framework of Reference for Languages (CEFR).",
      cefrOverline: "Academic Framework",
      cefrTitle: "Six-Level CEFR Progression",
      cefrLevels: [
        { code: "A1", name: "Breakthrough", desc: "Everyday greetings, core syntax, and introducing yourself with confidence." },
        { code: "A2", name: "Waystage", desc: "Routine travel, practical correspondence, and simple cultural dialogue." },
        { code: "B1", name: "Threshold", desc: "Independent work and study interactions across familiar topics." },
        { code: "B2", name: "Vantage", desc: "University admission benchmark, structured essays, and live debate." },
        { code: "C1", name: "Effective", desc: "Research presentations, policy reading, and nuanced professional fluency." },
        { code: "C2", name: "Mastery", desc: "Near-native precision for translation, leadership, and academic publishing." },
      ],
      modesOverline: "Flexible Delivery",
      modesTitle: "Three Learning Modes",
      modes: [
        {
          num: "01",
          title: "Online Self-Paced",
          schedule: "Rolling access · Flexible weekly pace",
          desc: "Structured interactive modules, audio drills, and downloadable worksheets suited to working professionals and independent learners.",
          image: "/images/real-university-digital-studio.jpg",
        },
        {
          num: "02",
          title: "Live Remote Cohorts",
          schedule: "Fixed intakes · 2 sessions/week",
          desc: "Small-group interactive seminars led by certified European instructors connecting learners across time zones.",
          image: "/images/real-policy-roundtable.jpg",
        },
        {
          num: "03",
          title: "In-Branch Hybrid",
          schedule: "Regional hubs · Cairo & Athens",
          desc: "Combines in-person speaking workshops at EU.C.C.A hubs with digital coursework and library access.",
          image: "/images/real-eu-interpreting-room.jpg",
        },
      ],
      certOverline: "Verification & Credentials",
      certTitle: "Recognised CEFR Language Certificates",
      certBody:
        "Completing any CEFR tier awards an EU.C.C.A Certificate of Language Proficiency documenting contact hours, assessed competencies, and a unique verification ID.",
      certBullets: [
        "Standardised grading rubrics aligned to CEFR speaking, listening, reading, and writing.",
        "Digital verification registry linked directly to your unified EUCCA ID profile.",
        "Secure remote assessments designed with strict GDPR data safeguards.",
      ],
      faqOverline: "Frequently Asked Questions",
      faqTitle: "Languages Hub Policies & Enrollment",
    },
    frenchCourse: {
      heroTitle: "French Foundations — Level A1",
      heroSubtitle:
        "A 12-week CEFR A1 cohort establishing confident pronunciation, essential grammar, and practical everyday communication in French.",
      meta: [
        { label: "Duration", value: "12 Weeks · 48 hrs" },
        { label: "Delivery", value: "Hybrid / Live Remote / Online" },
        { label: "Next Intake", value: "15 Feb 2027" },
        { label: "Language of Support", value: "EN · AR" },
      ],
      overviewOverline: "Course Overview",
      overviewTitle: "Your structured entry point into Francophone Europe",
      overviewBody:
        "Designed for complete beginners preparing for cultural exchange, study mobility, or career growth across France, Belgium, and Luxembourg. Instruction balances spoken confidence with clear written foundations and authentic cultural contexts.",
      outcomesTitle: "CEFR A1 Learning Outcomes",
      outcomes: [
        { num: "01", title: "Everyday Dialogue", desc: "Introduce yourself, ask practical questions, and participate in simple polite conversations." },
        { num: "02", title: "Core Grammar & Verbs", desc: "Master present tense verbs, gender agreement, negation, and foundational sentence structures." },
        { num: "03", title: "Reading & Listening", desc: "Understand timetables, signage, short announcements, and slow, clearly articulated speech." },
        { num: "04", title: "Practical Writing", desc: "Draft short personal notes, registration forms, and concise formal greeting emails." },
      ],
      syllabusOverline: "Curriculum",
      syllabusTitle: "Four-Module Course Syllabus",
      syllabus: [
        {
          question: "Module 01 · Weeks 1–3: Sounds, Greetings & Identity",
          answer: "French phonetics, nasal vowels, formal vs. informal address (tu/vous), numbers, dates, nationality vocabulary, and introducing yourself in cultural and academic settings.",
        },
        {
          question: "Module 02 · Weeks 4–6: Daily Life, Cities & Schedules",
          answer: "Asking directions, telling time, navigating public transport, cafés and dining etiquette, regular -er verbs, articles, and possessive adjectives.",
        },
        {
          question: "Module 03 · Weeks 7–9: Work, Study & Preferences",
          answer: "Describing routines, academic interests, and cultural activities; near future (futur proche), modal verbs (vouloir, pouvoir, devoir), and writing short emails.",
        },
        {
          question: "Module 04 · Weeks 10–12: Travel, Appointments & A1 Assessment",
          answer: "Booking accommodation, medical and consular appointment vocabulary, past highlights intro (passé composé overview), and CEFR A1 oral + written evaluation.",
        },
      ],
      intakesOverline: "Schedule",
      intakesTitle: "Upcoming Intakes & Delivery Tracks",
      intakeHeaders: ["Start Date", "Mode", "Hub / Cohort", "Availability"],
      intakeRows: [
        { date: "15 Feb 2027", mode: "Hybrid", location: "Cairo Branch + Online", status: "12 seats open" },
        { date: "05 Apr 2027", mode: "Live Remote", location: "Global Cohort (CET / EET)", status: "Open registration" },
        { date: "01 Jun 2027", mode: "Online", location: "Self-Paced Platform", status: "Rolling access" },
      ],
      certTitle: "Completion & Certificate",
      certBody:
        "Learners attending at least 80% of live sessions and completing the Module 04 A1 assessment receive an EU.C.C.A Level A1 Certificate documenting 48 instructional hours.",
    },
    mobility: {
      heroTitle: "Academic Mobility & Scholarships",
      heroSubtitle:
        "Discover European fellowships, university exchange tracks, qualification recognition guidance, and unified EUCCA ID applications.",
      introOverline: "Portal 05 · Active",
      introTitle: "Connecting students, researchers, and partner universities across borders",
      introBody:
        "Academic Mobility consolidates funding calls and institutional exchange opportunities so applicants from the Middle East, Africa, Asia, and the Americas can prepare one transparent dossier for European study and research.",
      highlights: [
        { value: "4", label: "Featured Open Calls" },
        { value: "27", label: "EU Host Countries" },
        { value: "1 ID", label: "Unified EUCCA ID Dossier" },
      ],
      uniOverline: "Host Network",
      uniTitle: "Partner Universities Across Europe",
      uniNote: "Cooperative exchange seats span humanities, languages, digital innovation, and Mediterranean studies.",
      universities: [
        { country: "Belgium", name: "KU Leuven", focus: "Culture, Heritage & Humanities", seats: "Master / Research", image: "/images/real-brussels-university-hall.jpg" },
        { country: "France", name: "Sorbonne Nouvelle", focus: "European Languages & Diplomacy", seats: "Exchange / Master", image: "/images/real-kyiv-university-exchange.jpg" },
        { country: "Germany", name: "Freie Universität Berlin", focus: "Digital Humanities & AI Ethics", seats: "PhD / Postdoc", image: "/images/real-university-digital-studio.jpg" },
        { country: "Italy", name: "University of Bologna", focus: "Mediterranean Studies & Arts", seats: "Undergraduate / Master", image: "/images/real-university-rector-plaque.jpg" },
      ],
      tracksOverline: "Mobility Formats",
      tracksTitle: "Three Structured Exchange Tracks",
      tracks: [
        { num: "01", duration: "2–8 Weeks", title: "Short-Term Cultural & Summer Schools", desc: "Intensive thematic programmes combining language workshops, museum seminars, and European policy dialogues.", image: "/images/real-university-campus-visit.jpg" },
        { num: "02", duration: "1–2 Semesters", title: "Semester & Academic Year Mobility", desc: "Credit-bearing university exchanges aligned to ECTS transfer rules for undergraduate and Master students.", image: "/images/real-kyiv-university-exchange.jpg" },
        { num: "03", duration: "6–24 Months", title: "Doctoral & Faculty Fellowships", desc: "Joint supervision, laboratory access, and archival research residencies across European partner networks.", image: "/images/real-policy-roundtable.jpg" },
      ],
      recogOverline: "Recognition & Process",
      recogTitle: "ECTS Qualification Recognition & 4-Step Application",
      recogBody:
        "Guidance aligns with the Lisbon Recognition Convention and European Credit Transfer System (ECTS), helping home and host institutions map earned credits transparently before departure.",
      flowSteps: [
        { step: "01", title: "Create EUCCA ID", desc: "Set up a single verified profile for academic records and CEFR scores." },
        { step: "02", title: "Shortlist Calls", desc: "Filter scholarships by funding type, host country, and degree tier." },
        { step: "03", title: "Submit Dossier", desc: "Upload transcripts, motivation letter, and research or study plan." },
        { step: "04", title: "Selection & Visa", desc: "Receive review results and access regional consular liaison guidance." },
      ],
      faqOverline: "Frequently Asked Questions",
      faqTitle: "Scholarships & Mobility Guidance",
    },
    scholarshipDetail: {
      heroTitle: "European Cultural & Linguistic Fellowship 2027",
      heroSubtitle:
        "Full-funding Master and early-career research fellowship linking partner institutions in Belgium and France with emerging scholars worldwide.",
      pills: [
        { label: "Funding", value: "Full Funding" },
        { label: "Stipend", value: "€1,250 / month" },
        { label: "Deadline", value: "30 Jun 2027" },
        { label: "Duration", value: "12 Months" },
      ],
      overviewOverline: "Programme Overview",
      overviewTitle: "Supporting multilingual scholarship and cross-border cultural diplomacy",
      overviewBody:
        "Fellows split their residency between Brussels/Leuven and Paris, completing applied research in cultural heritage, literary translation, or European language education while participating in EU.C.C.A policy roundtables and public seminars.",
      eligOverline: "Eligibility Matrix",
      eligTitle: "Applicant Requirements",
      eligHeaders: ["Criterion", "Requirement", "Notes"],
      eligRows: [
        { criterion: "Academic Degree", requirement: "Bachelor's degree (or equivalent) completed by Jul 2027", note: "Humanities, languages, social sciences, or education" },
        { criterion: "Nationality / Origin", requirement: "Open to MENA, Africa, Asia, Americas & EU partner applicants", note: "Priority for bilateral exchange cohorts" },
        { criterion: "Language Proficiency", requirement: "CEFR B2 in English or French", note: "Conditional A2–B1 prep available via Languages Hub" },
        { criterion: "Proposal Quality", requirement: "1,000-word study or cultural research statement", note: "Evaluated on originality and cross-border impact" },
      ],
      benefitsOverline: "Financial Coverage",
      benefitsTitle: "Full Fellowship Benefits",
      benefits: [
        { num: "01", title: "Full Tuition Waiver", desc: "100% of host institutional enrollment, library, and academic seminar fees covered." },
        { num: "02", title: "€1,250 Monthly Stipend", desc: "Predictable living allowance covering accommodation, meals, and local transport." },
        { num: "03", title: "Round-Trip Travel Grant", desc: "Economy return airfare between home country and Brussels/Paris (up to €1,000)." },
        { num: "04", title: "Health & Visa Support", desc: "Comprehensive European health insurance plus consular liaison documentation letter." },
      ],
      docsOverline: "Application Dossier",
      docsTitle: "Required Documents Checklist",
      documents: [
        "Valid passport copy (minimum 18 months validity beyond Sep 2027).",
        "Academic transcripts and degree certificate (EN, FR, or certified translation).",
        "CEFR language proficiency certificate (B2 preferred) or proof of active EU.C.C.A enrollment.",
        "Statement of purpose / research proposal (maximum 1,000 words).",
        "Two academic or professional recommendation letters.",
        "Concise European-format curriculum vitae (CV, max 2 pages).",
      ],
      timelineOverline: "Selection Calendar",
      timelineTitle: "Four-Step Review Timeline",
      timeline: [
        { step: "Step 01", date: "30 Jun 2027", title: "Application Deadline", desc: "Submit complete EUCCA ID dossier before 23:59 CET." },
        { step: "Step 02", date: "Jul 2027", title: "Eligibility & Jury Review", desc: "Double-blind academic evaluation by European partner faculty." },
        { step: "Step 03", date: "Aug 2027", title: "Shortlist Interviews", desc: "30-minute remote panel conversation for shortlisted candidates." },
        { step: "Step 04", date: "Sep 2027", title: "Award & Pre-Departure", desc: "Official scholarship letters issued alongside consular visa briefing." },
      ],
      visaTitle: "Visa & Consular Liaison Guidance",
      visaBody:
        "Selected fellows receive verified scholarship confirmation letters and informational checklists coordinated through regional hubs such as Cairo to help prepare diplomatic mission appointments accurately.",
    },
  },
  ar: {
    about: {
      heroTitle: "عن المجلس الأوروبي للشؤون الثقافية",
      heroSubtitle:
        "مؤسسة ثقافية وعلمية ولغوية أوروبية تجمع الدول الأعضاء الـ 27 في الاتحاد الأوروبي وتربطها بالمجتمعات والمتعلمين والجامعات حول العالم.",
      visionOverline: "الرؤية والرسالة والنطاق",
      visionTitle: "تراث أوروبي مشترك في بوابة تعاونية موحدة",
      visionBody:
        "يمثّل المجلس الأوروبي للشؤون الثقافية (EU.C.C.A) جسراً قارياً للدبلوماسية الثقافية والحراك الأكاديمي وتعلّم اللغات المتعددة. ويجمع بين الجامعات الأوروبية وشبكات البحث والمؤسسات الثقافية وجميع اللغات الأوروبية الرسمية الـ 24 ضمن بوابة واحدة ميسّرة للطلاب والباحثين والجمهور العام.",
      missionLabel: "الرسالة الجوهرية",
      missionText:
        "توسيع فرص الوصول العادل إلى اللغات الأوروبية والتبادل الأكاديمي والحوار الثقافي والتعاون العلمي المفتوح عبر أوروبا والشرق الأوسط وأفريقيا وآسيا والأمريكتين.",
      scopeBullets: [
        "نطاق أوروبي شامل يربط الدول الأعضاء الـ 27 في الاتحاد الأوروبي.",
        "عشر بوابات تخصصية متكاملة تحت حساب واحد موحد (EUCCA ID).",
        "التزام بالنشر المفتوح للموارد التعليمية والبحوث الممولة.",
        "شبكة فروع إقليمية تقدم الدورات والزمالات والفعاليات الثقافية.",
      ],
      archiveCaption: "الوفد الرسمي للمجلس الأوروبي للشؤون الثقافية أمام البرلمان الأوروبي في بروكسل",
      multiOverline: "التعدد اللغوي الأصيل",
      multiTitle: "24 لغة أوروبية رسمية بالإضافة إلى العربية",
      multiBody:
        "صُممت كل خدمة ومحتوى في المنصة لتحقيق تكافؤ حقيقي بين الاتجاهين LTR وRTL مع الحفاظ على دقة الطباعة العربية واللاتينية وتنظيم القراءة والتوجيه الثقافي عبر أوروبا والدول الشريكة.",
      multiStats: [
        { value: "24", label: "لغة أوروبية رسمية" },
        { value: "+40", label: "مركزاً إقليمياً وعالمياً" },
        { value: "27", label: "دولة عضواً" },
        { value: "10", label: "بوابات تخصصية" },
      ],
      archOverline: "الحضور العالمي",
      archTitle: "الشبكة الدولية ذات المستويات الثلاثة",
      archTiers: [
        {
          tier: "المستوى 01 · المقر المركزي",
          title: "المقر الأوروبي الرئيسي (بروكسل / أمستردام)",
          count: "مقر واحد",
          desc: "التوجيه المركزي وضمان الجودة الأكاديمية والعلاقات المؤسسية الأوروبية واتفاقيات الشراكة الدولية.",
          image: "/images/real-parliament-council.jpg",
        },
        {
          tier: "المستوى 02 · التنسيق الأوروبي",
          title: "مكاتب التنسيق الأوروبية",
          count: "8 مكاتب",
          desc: "مكاتب اتصال متخصصة في باريس وبرلين وروما ومدريد وفيينا وستوكهولم ووارسو وأثينا للربط مع الجامعات والوزارات.",
          image: "/images/real-diplomatic-reception.jpg",
        },
        {
          tier: "المستوى 03 · المراكز الإقليمية",
          title: "المراكز الثقافية في الشرق الأوسط والعالم",
          count: "+40 مركزاً",
          desc: "يقودها مركز القاهرة (eucca.eu/cairo) مع 9 مراكز إقليمية عربية ومراكز دولية عبر أفريقيا وآسيا والأمريكتين.",
          image: "/images/real-cairo-conference.jpg",
        },
      ],
      impactOverline: "البرامج الرئيسية والأثر",
      impactTitle: "ماذا نقدّم للمجتمعات والشركاء",
      impactHeaders: ["الركيزة البرامجية", "النطاق الجغرافي", "أهم الخدمات والأنشطة", "الفئة المستفيدة"],
      impactRows: [
        {
          pillar: "اللغات والشهادات المعتمدة",
          scope: "24 لغة أوروبية رسمية + العربية",
          services: "دورات CEFR (A1–C2) عبر الإنترنت والفصول الحية والفروع، وتحديد المستوى والشهادات الرقمية.",
          audience: "الطلاب والمهنيون والمتعلمون",
        },
        {
          pillar: "التعليم والمنح والتبادل",
          scope: "27 دولة أوروبية وشركاء عالميون",
          services: "المنح الدراسية وزمالات الدكتوراه والتبادل الفصلي وإرشادات ECTS وملف EUCCA ID.",
          audience: "الطلاب والباحثون والأكاديميون",
        },
        {
          pillar: "الثقافة والتراث والفنون",
          scope: "أوروبا والشرق الأوسط والمراكز الدولية",
          services: "المعارض ومشاريع الترجمة الأدبية وإقامات المتاحف والقمم الثقافية السنوية.",
          audience: "المبدعون وأمناء المتاحف والجمهور",
        },
        {
          pillar: "العلوم والحوار الرقمي",
          scope: "شبكات بحثية عابرة للحدود",
          services: "كراسي بحثية مشتركة، أوراق سياسات مفتوحة، ومنتديات أخلاقيات الذكاء الاصطناعي.",
          audience: "الجامعات والوزارات والمبتكرون",
        },
      ],
      govOverline: "حوكمة المجلس",
      govTitle: "القيادة والإشراف المؤسسي",
      councilBodies: [
        {
          num: "01",
          title: "جمعية المجلس",
          desc: "تضع الأولويات الثقافية والتعليمية واللغوية عبر الدول الأعضاء الـ 27 وتعتمد الأجندة السنوية للبرامج.",
        },
        {
          num: "02",
          title: "المجلس الاستشاري الأكاديمي والثقافي",
          desc: "يضم رؤساء الجامعات وخبراء اللغويات ومديري المتاحف لضمان جودة معايير CEFR والزمالات البحثية.",
        },
        {
          num: "03",
          title: "إدارة الفروع الإقليمية",
          desc: "تنسّق عمل المكاتب الأوروبية والمراكز العالمية بقيادة القاهرة لتقديم الدورات والفعاليات والإرشاد القنصلي محلياً.",
        },
      ],
      compOverline: "الالتزامات العامة",
      compTitle: "مبني وفق المعايير الرقمية الأوروبية",
      standards: [
        {
          code: "GDPR",
          title: "حماية البيانات والخصوصية",
          desc: "حد أدنى من جمع البيانات، موافقة صريحة، تحكم كامل في ملفات الارتباط، وحماية شفافة لبيانات المتعلمين والمتقدمين.",
        },
        {
          code: "OPEN ACCESS",
          title: "المعرفة الأوروبية المفتوحة",
          desc: "تبقى المناهج وأوراق السياسات والأرشيفات الثقافية الممولة عاماً متاحة ومفتوحة للطلاب والباحثين والجمهور.",
        },
        {
          code: "WCAG 2.1 AA",
          title: "إتاحة الوصول وتباين الألوان",
          desc: "دعم كامل للوحة المفاتيح، حلقات تركيز واضحة، تسلسل عناوين سليم، انعكاس RTL أصيل، وتباين لوني موثق.",
        },
      ],
      galleryOverline: "الأنشطة الميدانية والوفود الرسمية",
      galleryTitle: "حضور EU.C.C.A في المؤسسات الأوروبية والأقاليم الشريكة",
      galleryItems: [
        {
          location: "بروكسل، بلجيكا",
          title: "الوفد الرسمي أمام البرلمان الأوروبي",
          image: "/images/real-parliament-delegation.jpg",
        },
        {
          location: "بروكسل، بلجيكا",
          title: "جلسة حوار داخل البرلمان الأوروبي",
          image: "/images/real-parliament-council.jpg",
        },
        {
          location: "البرلمان الأوروبي",
          title: "لقاء دبلوماسي وتعاون مؤسسي ثنائي",
          image: "/images/real-parliament-handshake.jpg",
        },
        {
          location: "الجامعات الشريكة",
          title: "توقيع اتفاقيات التعاون الأكاديمي والتبادل",
          image: "/images/real-academic-mou-charter.jpg",
        },
        {
          location: "القاهرة، مصر",
          title: "مؤتمر إقليمي وحوار للسياسات والثقافة",
          image: "/images/real-cairo-conference.jpg",
        },
        {
          location: "التغطية الإعلامية",
          title: "تصريحات رسمية ومقابلات صحفية مباشرة",
          image: "/images/real-media-press-interview.jpg",
        },
      ],
    },
    languages: {
      heroTitle: "بوابة اللغات الأوروبية",
      heroSubtitle:
        "برامج متوافقة مع إطار CEFR لجميع اللغات الرسمية الـ 24 للاتحاد الأوروبي — عبر الإنترنت وفي الفصول الحية والفروع الإقليمية.",
      introOverline: "بوابة 01 · نشط",
      introTitle: "تعلّم لغوي منهجي من مستوى التأسيس A1 حتى الإتقان C2",
      introBody:
        "سواء كنت تستعد للدراسة في أوروبا أو للمراسلات الدبلوماسية أو للتبادل الثقافي، فإن جميع مناهج EU.C.C.A مصممة وفق الإطار الأوروبي المرجعي الموحد للغات (CEFR).",
      cefrOverline: "الإطار الأكاديمي",
      cefrTitle: "المستويات الستة وفق إطار CEFR",
      cefrLevels: [
        { code: "A1", name: "تأسيسي", desc: "التحيات اليومية، القواعد الأساسية، والتعريف بالنفس بثقة." },
        { code: "A2", name: "ابتدائي", desc: "مواقف السفر الروتينية والمراسلات البسيطة والحوار الثقافي." },
        { code: "B1", name: "متوسط مستقل", desc: "التواصل العملي والأكاديمي في المواضيع المألوفة." },
        { code: "B2", name: "متوسط متقدم", desc: "معيار القبول الجامعي، المقالات المنظمة، والمناقشات الحية." },
        { code: "C1", name: "متقدم فعّال", desc: "العروض البحثية وقراءة السياسات والطلاقة المهنية الدقيقة." },
        { code: "C2", name: "إتقان كامل", desc: "دقة قريبة من الناطق الأصلي للترجمة والقيادة والنشر العلمي." },
      ],
      modesOverline: "مرونة التعلم",
      modesTitle: "ثلاثة أنماط للدراسة",
      modes: [
        {
          num: "01",
          title: "تعلم ذاتي عبر الإنترنت",
          schedule: "تسجيل مفتوح · وتيرة أسبوعية مرنة",
          desc: "وحدات تفاعلية منظمة وتدريبات صوتية وأوراق عمل قابلة للتنزيل تناسب المهنيين والمتعلمين المستقلين.",
          image: "/images/real-university-digital-studio.jpg",
        },
        {
          num: "02",
          title: "فصول بث مباشر",
          schedule: "دفعات مجدولة · جلستان أسبوعياً",
          desc: "حلقات تفاعلية في مجموعات صغيرة بقيادة مدربين أوروبيين معتمدين عبر مناطق زمنية متعددة.",
          image: "/images/real-policy-roundtable.jpg",
        },
        {
          num: "03",
          title: "هجين داخل الفرع",
          schedule: "مراكز إقليمية · القاهرة وأثينا",
          desc: "يجمع بين ورش المحادثة الحضورية في فروع EU.C.C.A والمحتوى الرقمي والمكتبة.",
          image: "/images/real-eu-interpreting-room.jpg",
        },
      ],
      certOverline: "التحقق والشهادات",
      certTitle: "شهادات CEFR المعتمدة",
      certBody:
        "يحصل المتعلم عند إتمام كل مستوى على شهادة كفاءة لغوية من EU.C.C.A توثق الساعات التدريبية والمهارات المقيّمة ورقم تحقق رقمي فريد.",
      certBullets: [
        "معايير تقييم موحدة للمحادثة والاستماع والقراءة والكتابة وفق CEFR.",
        "سجل تحقق رقمي مرتبط مباشرة بحساب EUCCA ID الخاص بك.",
        "اختبارات آمنة عن بُعد متوافقة بالكامل مع ضوابط حماية البيانات GDPR.",
      ],
      faqOverline: "الأسئلة الشائعة",
      faqTitle: "سياسات بوابة اللغات والتسجيل",
    },
    frenchCourse: {
      heroTitle: "أساسيات اللغة الفرنسية — المستوى A1",
      heroSubtitle:
        "برنامج مكثف لمدة 12 أسبوعاً وفق إطار CEFR A1 لبناء النطق السليم والقواعد الجوهرية والتواصل اليومي بالفرنسية.",
      meta: [
        { label: "المدة", value: "12 أسبوعاً · 48 ساعة" },
        { label: "نمط الدراسة", value: "هجين / بث مباشر / أونلاين" },
        { label: "الدفعة القادمة", value: "15 فبراير 2027" },
        { label: "لغات الدعم", value: "العربية · الإنجليزية" },
      ],
      overviewOverline: "نظرة عامة",
      overviewTitle: "نقطة انطلاقك المنظمة نحو أوروبا الفرنكوفونية",
      overviewBody:
        "صُممت الدورة للمبتدئين تماماً الراغبين في التبادل الثقافي أو الدراسة أو العمل في فرنسا وبلجيكا ولوكسمبورغ، مع توازن دقيق بين الثقة في التحدث وأساسيات الكتابة ضمن سياقات ثقافية حقيقية.",
      outcomesTitle: "مخرجات التعلم للمستوى A1",
      outcomes: [
        { num: "01", title: "الحوار اليومي", desc: "التعريف بالنفس وطرح الأسئلة العملية والمشاركة في محادثات مهذبة بسيطة." },
        { num: "02", title: "القواعد والأفعال الأساسية", desc: "إتقان المضارع وتوافق النوع والنفي وتراكيب الجمل الجوهرية." },
        { num: "03", title: "القراءة والاستماع", desc: "فهم الجداول واللافتات والإعلانات القصيرة والكلام البطيء الواضح." },
        { num: "04", title: "الكتابة العملية", desc: "كتابة الملاحظات الشخصية ونماذج التسجيل ورسائل التحية الرسمية المختصرة." },
      ],
      syllabusOverline: "المنهج التفصيلي",
      syllabusTitle: "أربع وحدات دراسية",
      syllabus: [
        {
          question: "الوحدة 01 · الأسابيع 1–3: الأصوات والتحيات والهوية",
          answer: "الصوتيات الفرنسية والحروف الأنفية وأسلوب المخاطبة الرسمي وغير الرسمي (tu/vous) والأرقام والتواريخ ومفردات الجنسيات والتعريف بالنفس.",
        },
        {
          question: "الوحدة 02 · الأسابيع 4–6: الحياة اليومية والمدينة والمواعيد",
          answer: "السؤال عن الاتجاهات وقراءة الساعة واستخدام المواصلات وآداب المقاهي والأفعال القياسية (-er) وأدوات التعريف والملكية.",
        },
        {
          question: "الوحدة 03 · الأسابيع 7–9: العمل والدراسة والتفضيلات",
          answer: "وصف الروتين والاهتمامات الأكاديمية والأنشطة الثقافية والمستقبل القريب (futur proche) والأفعال الناقصة وكتابة رسائل قصيرة.",
        },
        {
          question: "الوحدة 04 · الأسابيع 10–12: السفر والمواعيد وتقييم A1",
          answer: "حجز الإقامة ومفردات المواعيد الطبية والقنصلية ومقدمة في الماضي المركب (passé composé) وتقييم شفهي وتحريري لمستوى A1.",
        },
      ],
      intakesOverline: "الجدول الزمني",
      intakesTitle: "الدفعات القادمة ومسارات الدراسة",
      intakeHeaders: ["تاريخ البدء", "النمط", "الفرع / المجموعة", "الإتاحة"],
      intakeRows: [
        { date: "15 فبراير 2027", mode: "هجين", location: "فرع القاهرة + أونلاين", status: "12 مقعداً متاحاً" },
        { date: "05 أبريل 2027", mode: "بث مباشر", location: "مجموعة عالمية (CET / EET)", status: "التسجيل مفتوح" },
        { date: "01 يونيو 2027", mode: "أونلاين", location: "منصة ذاتية التعلم", status: "تسجيل مستمر" },
      ],
      certTitle: "الإتمام والشهادة المعتمدة",
      certBody:
        "يحصل المتعلمون الذين يحضرون 80% على الأقل من الجلسات ويجتازون تقييم الوحدة الرابعة على شهادة EU.C.C.A للمستوى A1 موثقة بـ 48 ساعة تدريبية.",
    },
    mobility: {
      heroTitle: "التعليم والمنح والتبادل الأكاديمي",
      heroSubtitle:
        "اكتشف الزمالات الأوروبية ومسارات التبادل الجامعي وإرشادات معادلة الشهادات والتقديم الموحد عبر EUCCA ID.",
      introOverline: "بوابة 05 · نشط",
      introTitle: "ربط الطلاب والباحثين والجامعات الشريكة عبر الحدود",
      introBody:
        "تجمع بوابة التعليم والمنح دعوات التمويل وفرص التبادل الأكاديمي في مكان واحد لتسهيل تجهيز ملف تقديم شفاف للطلاب والباحثين من الشرق الأوسط وأفريقيا وآسيا والأمريكتين.",
      highlights: [
        { value: "4", label: "دعوات مفتوحة مميزة" },
        { value: "27", label: "دولة أوروبية مستضيفة" },
        { value: "1 ID", label: "ملف موحد EUCCA ID" },
      ],
      uniOverline: "شبكة الجامعات الشريكة",
      uniTitle: "جامعات أوروبية مضيفة",
      uniNote: "تغطي مقاعد التبادل مجالات العلوم الإنسانية واللغات والابتكار الرقمي والدراسات المتوسطية.",
      universities: [
        { country: "بلجيكا", name: "KU Leuven", focus: "الثقافة والتراث والعلوم الإنسانية", seats: "ماجستير / بحث", image: "/images/real-brussels-university-hall.jpg" },
        { country: "فرنسا", name: "Sorbonne Nouvelle", focus: "اللغات الأوروبية والدبلوماسية", seats: "تبادل / ماجستير", image: "/images/real-kyiv-university-exchange.jpg" },
        { country: "ألمانيا", name: "Freie Universität Berlin", focus: "الإنسانيات الرقمية وأخلاقيات AI", seats: "دكتوراه / ما بعد الدكتوراه", image: "/images/real-university-digital-studio.jpg" },
        { country: "إيطاليا", name: "University of Bologna", focus: "الدراسات المتوسطية والفنون", seats: "بكالوريوس / ماجستير", image: "/images/real-university-rector-plaque.jpg" },
      ],
      tracksOverline: "مسارات التبادل",
      tracksTitle: "ثلاثة مسارات منظمة للحراك الأكاديمي",
      tracks: [
        { num: "01", duration: "2–8 أسابيع", title: "المدارس الصيفية والبرامج القصيرة", desc: "برامج موضوعية مكثفة تجمع بين ورش اللغات والندوات المتحفية وحوارات السياسات الأوروبية.", image: "/images/real-university-campus-visit.jpg" },
        { num: "02", duration: "فصل–سنة دراسية", title: "التبادل الجامعي الفصلي والسنوي", desc: "دراسة معتمدة الساعات وفق نظام ECTS الأوروبي لطلاب البكالوريوس والماجستير.", image: "/images/real-kyiv-university-exchange.jpg" },
        { num: "03", duration: "6–24 شهراً", title: "زمالات الدكتوراه وأعضاء هيئة التدريس", desc: "إشراف بحثي مشترك وإتاحة المختبرات وإقامات بحثية في الأرشيفات الأوروبية.", image: "/images/real-policy-roundtable.jpg" },
      ],
      recogOverline: "الاعتماد والإجراءات",
      recogTitle: "معادلة الشهادات (ECTS) وخطوات التقديم الأربع",
      recogBody:
        "تتماشى الإرشادات مع اتفاقية لشبونة ونظام تحويل الساعات الأوروبي (ECTS) لمساعدة الجامعات على معادلة الساعات المكتسبة بشفافية قبل السفر.",
      flowSteps: [
        { step: "01", title: "إنشاء EUCCA ID", desc: "ملف واحد موثق لحفظ السجلات الأكاديمية ونتائج CEFR." },
        { step: "02", title: "تصفية الدعوات", desc: "اختيار المنح حسب نوع التمويل والدولة والدرجة الأكاديمية." },
        { step: "03", title: "رفع الملف", desc: "تقديم كشف الدرجات ورسالة الدافع ومقترح الدراسة أو البحث." },
        { step: "04", title: "القبول والتأشيرة", desc: "استلام نتائج التحكيم والوصول لإرشادات الاتصال القنصلي." },
      ],
      faqOverline: "الأسئلة الشائعة",
      faqTitle: "إرشادات المنح والتبادل الأكاديمي",
    },
    scholarshipDetail: {
      heroTitle: "الزمالة الأوروبية للثقافة واللغات 2027",
      heroSubtitle:
        "زمالة ممولة بالكامل لدرجة الماجستير والباحثين الشباب تربط مؤسسات شريكة في بلجيكا وفرنسا بالكفاءات العالمية.",
      pills: [
        { label: "التمويل", value: "تمويل كامل" },
        { label: "المنحة الشهرية", value: "€1,250 / شهر" },
        { label: "الموعد النهائي", value: "30 يونيو 2027" },
        { label: "المدة", value: "12 شهراً" },
      ],
      overviewOverline: "نظرة عامة على البرنامج",
      overviewTitle: "دعم البحث متعدد اللغات والدبلوماسية الثقافية العابرة للحدود",
      overviewBody:
        "يقضي الزملاء إقامتهم بين بروكسل/لوفان وباريس لإنجاز بحوث تطبيقية في التراث الثقافي أو الترجمة الأدبية أو تعليم اللغات الأوروبية، مع المشاركة في منتديات السياسات والندوات العامة لـ EU.C.C.A.",
      eligOverline: "مصفوفة الأهلية",
      eligTitle: "شروط التقديم للزمالة",
      eligHeaders: ["المعيار", "المتطلب", "ملاحظات"],
      eligRows: [
        { criterion: "الدرجة الأكاديمية", requirement: "درجة البكالوريوس (أو ما يعادلها) بحلول يوليو 2027", note: "العلوم الإنسانية واللغات والاجتماعية والتربية" },
        { criterion: "الجنسية / المنطقة", requirement: "متاحة لمواطني الشرق الأوسط وأفريقيا وآسيا والأمريكتين وأوروبا", note: "أولوية لمسارات التبادل الثنائي" },
        { criterion: "الكفاءة اللغوية", requirement: "مستوى CEFR B2 في الإنجليزية أو الفرنسية", note: "يتاح مسار تحضيري عبر بوابة اللغات" },
        { criterion: "جودة المقترح", requirement: "مقترح دراسي أو بحثي بحد أقصى 1,000 كلمة", note: "يُقيَّم بناءً على الأصالة والأثر المشترك" },
      ],
      benefitsOverline: "التغطية المالية",
      benefitsTitle: "مزايا التمويل الكامل",
      benefits: [
        { num: "01", title: "إعفاء كامل من الرسوم", desc: "تغطية 100% من رسوم التسجيل والمكتبات والندوات الأكاديمية." },
        { num: "02", title: "مخصص شهري €1,250", desc: "راتب معيشة شهري ثابت يغطي السكن والغذاء والمواصلات المحلية." },
        { num: "03", title: "منحة السفر ذهاباً وإياباً", desc: "تذاكر طيران اقتصادية بين بلد الإقامة وبروكسل/باريس (حتى €1,000)." },
        { num: "04", title: "التأمين ودعم التأشيرة", desc: "تأمين صحي أوروبي شامل بالإضافة إلى خطاب إرشاد قنصلي رسمي." },
      ],
      docsOverline: "ملف التقديم",
      docsTitle: "قائمة المستندات المطلوبة",
      documents: [
        "نسخة من جواز السفر ساري المفعول (18 شهراً على الأقل بعد سبتمبر 2027).",
        "كشوف الدرجات وشهادة التخرج (بالإنجليزية أو الفرنسية أو ترجمة معتمدة).",
        "شهادة كفاءة لغوية CEFR (يفضل B2) أو إثبات تسجيل نشط في بوابة اللغات.",
        "خطاب الدافع / مقترح البحث (بحد أقصى 1,000 كلمة).",
        "خطابا توصية أكاديميان أو مهنيان.",
        "سيرة ذاتية مختصرة وفق الصيغة الأوروبية (بحد أقصى صفحتان).",
      ],
      timelineOverline: "تقويم الاختيار",
      timelineTitle: "أربع خطوات لتقييم الطلبات",
      timeline: [
        { step: "الخطوة 01", date: "30 يونيو 2027", title: "الموعد النهائي", desc: "إرسال ملف EUCCA ID مكتملاً قبل 23:59 بتوقيت وسط أوروبا." },
        { step: "الخطوة 02", date: "يوليو 2027", title: "مراجعة الأهلية والتحكيم", desc: "تقييم أكاديمي مزدوج السرية من قبل لجنة الأساتذة الشركاء." },
        { step: "الخطوة 03", date: "أغسطس 2027", title: "مقابلات القائمة القصيرة", desc: "مقابلة مرئية مدتها 30 دقيقة للمرشحين المؤهلين." },
        { step: "الخطوة 04", date: "سبتمبر 2027", title: "إعلان النتائج والتحضير", desc: "إصدار خطابات القبول الرسمية وإرشادات التأشيرة القنصلية." },
      ],
      visaTitle: "إرشادات التأشيرة والاتصال القنصلي",
      visaBody:
        "يزوّد المجلس الفائزين بخطابات تأكيد رسمية وقوائم مراجعة بالتنسيق مع الفروع الإقليمية مثل القاهرة لتسهيل تجهيز مواعيد السفارات بدقة.",
    },
  },
};
