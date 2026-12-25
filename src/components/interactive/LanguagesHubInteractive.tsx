"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Calendar, RotateCcw } from "lucide-react";
import { EU_24_LANGUAGES } from "@/data/languages";
import type { SiteDictionary } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

interface LanguagesHubInteractiveProps {
  dict: SiteDictionary;
}

const LEVELS = ["all", "A1", "A2", "B1", "B2", "C1", "C2"] as const;

export function LanguagesHubInteractive({ dict }: LanguagesHubInteractiveProps) {
  const isAr = dict.locale === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const [selectedLang, setSelectedLang] = useState<string>("all");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [selectedMode, setSelectedMode] = useState<string>("all");
  const [selectedBranch, setSelectedBranch] = useState<string>("all");
  const [previewNoticeId, setPreviewNoticeId] = useState<string | null>(null);

  const availableLanguageCodes = useMemo(
    () => new Set(dict.courses.map((c) => c.languageCode)),
    [dict.courses]
  );

  const filteredCourses = useMemo(() => {
    return dict.courses.filter((c) => {
      if (selectedLang !== "all" && c.languageCode !== selectedLang) return false;
      if (selectedLevel !== "all" && c.level !== selectedLevel) return false;
      if (selectedMode !== "all" && c.mode !== selectedMode) return false;
      if (selectedBranch !== "all" && c.branch !== selectedBranch) return false;
      return true;
    });
  }, [dict.courses, selectedLang, selectedLevel, selectedMode, selectedBranch]);

  const handleLanguageTileClick = (code: string) => {
    const next = selectedLang === code ? "all" : code;
    setSelectedLang(next);
    setPreviewNoticeId(null);
    if (next !== "all") {
      const target = document.getElementById("course-finder");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const resetFilters = () => {
    setSelectedLang("all");
    setSelectedLevel("all");
    setSelectedMode("all");
    setSelectedBranch("all");
    setPreviewNoticeId(null);
  };

  const activeLangObj = EU_24_LANGUAGES.find((l) => l.code === selectedLang);

  return (
    <div className="space-y-16">
      {/* 24 Official EU Languages Grid */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-2">
            <p className="font-label text-brand-grey">
              {isAr ? "اللغات الرسمية للاتحاد الأوروبي" : "Official Languages of the European Union"}
            </p>
            <h2 className="font-display text-3xl font-bold text-wordmark-blue">
              {isAr ? "اختر لغة لتصفية الدورات المتاحة" : "Select a Language to Filter Courses"}
            </h2>
          </div>
          <p className="font-ui text-xs text-brand-grey">
            {isAr
              ? "النقاط الزرقاء تشير إلى اللغات التي تفتح بها دفعات حالياً أدناه."
              : "Flag-blue dots indicate languages with open cohorts listed below."}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {EU_24_LANGUAGES.map((lang) => {
            const hasCourse = availableLanguageCodes.has(lang.code);
            const active = selectedLang === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                aria-pressed={active}
                onClick={() => handleLanguageTileClick(lang.code)}
                className={`p-3 border rounded-[2px] text-start hover:-translate-y-0.5 hover:shadow-[0_6px_14px_-8px_rgba(4,33,138,0.16)] transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2 ${
                  active
                    ? "bg-flag-blue text-paper border-flag-blue"
                    : hasCourse
                    ? "bg-paper text-wordmark-blue border-flag-blue-60 hover:border-flag-blue hover:bg-flag-blue-20/20"
                    : "bg-grey-10/60 text-ink border-grey-30 hover:border-flag-blue-60"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-ui text-[11px] font-bold px-1.5 py-0.5 rounded-[2px] ${
                      active
                        ? "bg-paper/20 text-paper"
                        : "bg-flag-blue-20 text-wordmark-blue"
                    }`}
                    dir="ltr"
                  >
                    {lang.code.toUpperCase()}
                  </span>
                  {hasCourse && (
                    <span
                      className={`w-2 h-2 rounded-full ${active ? "bg-paper" : "bg-flag-blue"}`}
                      title={isAr ? "دفعات مفتوحة" : "Open cohorts available"}
                    />
                  )}
                </div>
                <div className="space-y-0.5">
                  <p className="font-ui text-sm font-bold leading-tight">
                    {isAr ? lang.arabic : lang.english}
                  </p>
                  <p
                    className={`font-ui text-[11px] leading-tight ${
                      active ? "text-paper/85" : "text-brand-grey"
                    }`}
                  >
                    {lang.native}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Live Course Finder */}
      <section id="course-finder" className="scroll-mt-28 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-2">
            <p className="font-label text-brand-grey">
              {isAr ? "محرك البحث التفاعلي عن الدورات" : "Interactive Course Finder"}
            </p>
            <h2 className="font-display text-3xl font-bold text-wordmark-blue">
              {isAr ? "استكشف دورات CEFR (A1–C2)" : "Explore CEFR Language Courses"}
            </h2>
          </div>
          <p className="font-ui text-xs text-brand-grey" aria-live="polite">
            {isAr
              ? `عرض ${filteredCourses.length} من ${dict.courses.length} دورات متاحة`
              : `Showing ${filteredCourses.length} of ${dict.courses.length} open courses`}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-grey-10 border border-grey-30 p-5 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="cf-lang" className="font-label text-wordmark-blue block">
                {isAr ? "اللغة" : "Language"}
              </label>
              <select
                id="cf-lang"
                value={selectedLang}
                onChange={(e) => {
                  setSelectedLang(e.target.value);
                  setPreviewNoticeId(null);
                }}
                className="w-full px-3 py-2.5 bg-paper border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
              >
                <option value="all">{isAr ? "جميع اللغات (24)" : "All EU Languages (24)"}</option>
                {EU_24_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {isAr ? `${l.arabic} (${l.native})` : `${l.english} (${l.native})`}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cf-mode" className="font-label text-wordmark-blue block">
                {isAr ? "نمط الدراسة" : "Delivery Mode"}
              </label>
              <select
                id="cf-mode"
                value={selectedMode}
                onChange={(e) => setSelectedMode(e.target.value)}
                className="w-full px-3 py-2.5 bg-paper border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
              >
                <option value="all">{isAr ? "جميع الأنماط" : "All Modes"}</option>
                <option value="hybrid">{isAr ? "هجين" : "Hybrid"}</option>
                <option value="live-remote">{isAr ? "بث مباشر" : "Live Remote"}</option>
                <option value="online">{isAr ? "ذاتي عبر الإنترنت" : "Online"}</option>
                <option value="in-branch">{isAr ? "حضوري بالفرع" : "In-Branch"}</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cf-branch" className="font-label text-wordmark-blue block">
                {isAr ? "الفرع / النطاق" : "Branch / Scope"}
              </label>
              <select
                id="cf-branch"
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="w-full px-3 py-2.5 bg-paper border border-grey-30 rounded-[2px] font-ui text-sm text-ink"
              >
                <option value="all">{isAr ? "جميع الفروع" : "All Locations"}</option>
                <option value="cairo">{isAr ? "القاهرة" : "Cairo"}</option>
                <option value="athens">{isAr ? "أثينا" : "Athens"}</option>
                <option value="global">{isAr ? "عالمي عبر الإنترنت" : "Global Online"}</option>
              </select>
            </div>

            <div className="flex items-end">
              <Button variant="secondary" className="w-full" onClick={resetFilters}>
                <RotateCcw className="w-4 h-4" />
                <span>{isAr ? "إعادة ضبط" : "Reset Filters"}</span>
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-grey-30">
            <span className="font-label text-brand-grey me-1">
              {isAr ? "مستوى CEFR:" : "CEFR Level:"}
            </span>
            {LEVELS.map((lvl) => {
              const active = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`font-ui px-3 py-1.5 text-xs font-bold rounded-[2px] border cursor-pointer transition-colors ${
                    active
                      ? "bg-flag-blue text-paper border-flag-blue"
                      : "bg-paper text-wordmark-blue border-grey-30 hover:border-flag-blue"
                  }`}
                >
                  {lvl === "all" ? (isAr ? "الكل" : "All") : lvl}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results */}
        {filteredCourses.length === 0 ? (
          <div className="bg-paper border border-grey-30 p-8 sm:p-10 text-center space-y-4">
            <p className="font-label text-brand-grey">
              {isAr ? "الدفعات القادمة" : "Upcoming Cohorts"}
            </p>
            <h3 className="font-editorial text-2xl font-bold text-wordmark-blue">
              {activeLangObj
                ? isAr
                  ? `تُفتح دفعات اللغة ${activeLangObj.arabic} قريباً`
                  : `New ${activeLangObj.english} cohorts are opening soon`
                : isAr
                ? "لا توجد دورات مطابقة لخيارات البحث الحالية"
                : "No courses match the selected filters"}
            </h3>
            <p className="font-body text-sm text-ink max-w-xl mx-auto">
              {isAr
                ? "تتوفر حالياً دفعات نشطة في الفرنسية والألمانية والإسبانية والإيطالية والهولندية واليونانية والبرتغالية."
                : "Active cohorts are currently open in French, German, Spanish, Italian, Dutch, Greek, and Portuguese."}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button variant="primary" onClick={resetFilters}>
                {isAr ? "عرض جميع الدورات النشطة" : "Show All Active Courses"}
              </Button>
              <Button
                variant="secondary"
                href={`/${dict.locale}/portals/languages/courses/french-a1/`}
              >
                {isAr ? "استكشف دورة الفرنسية A1" : "Explore French A1 Course"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const showNotice = previewNoticeId === course.id;
              return (
                <article
                  key={course.id}
                  className={`group eucca-card bg-paper border overflow-hidden flex flex-col ${
                    course.featured ? "border-flag-blue" : "border-grey-30"
                  }`}
                >
                  <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                    <img
                      src={assetPath(course.image)}
                      alt={course.title}
                      className={`w-full h-full object-cover ${getImagePositionClass(course.image)} eucca-img-zoom`}
                    />
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="cefr">{course.level}</Badge>
                        <Badge variant={course.featured ? "active" : "planned"}>
                          {course.modeLabel}
                        </Badge>
                      </div>
                      <p className="font-label text-brand-grey">
                        {course.languageName} · {course.branchLabel}
                      </p>
                      <h3 className="font-editorial text-xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors leading-snug">
                        {course.title}
                      </h3>
                      <div className="space-y-1.5 pt-2 border-t border-grey-20 font-ui text-xs text-ink">
                        <p className="flex items-center gap-2">
                          <BookOpen className="w-3.5 h-3.5 text-flag-blue shrink-0" />
                          <span>{course.duration}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-flag-blue shrink-0" />
                          <span>
                            {isAr ? `الدفعة القادمة: ${course.intake}` : `Next intake: ${course.intake}`}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {course.slug ? (
                        <Button variant="primary" href={course.slug} className="w-full">
                          <span>{isAr ? "تفاصيل الدورة والتسجيل" : "View Course Details"}</span>
                          <ArrowIcon className="w-4 h-4 eucca-link-arrow" />
                        </Button>
                      ) : (
                        <>
                          <Button
                            variant="secondary"
                            className="w-full"
                            onClick={() => setPreviewNoticeId(showNotice ? null : course.id)}
                          >
                            {isAr ? "معاينة هيكل الدورة" : "Preview Course Structure"}
                          </Button>
                          {showNotice && (
                            <div className="p-3 bg-grey-10 border border-grey-30 space-y-2 text-xs font-ui text-ink">
                              <p>
                                {isAr
                                  ? "اطلع على المنهج الكامل وجدول الدفعات في صفحة دورة الفرنسية A1 المعتمدة."
                                  : "Explore the full syllabus structure and enrollment guide in our flagship French A1 course."}
                              </p>
                              <Link
                                href={`/${dict.locale}/portals/languages/courses/french-a1/`}
                                className="inline-flex items-center gap-1 font-bold text-flag-blue hover:underline"
                              >
                                <span>
                                  {isAr ? "افتح صفحة الفرنسية A1" : "Open French A1 Course"}
                                </span>
                                <ArrowIcon className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
