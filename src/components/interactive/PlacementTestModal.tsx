"use client";

import React, { useEffect, useState } from "react";
import { Award, RotateCcw, X } from "lucide-react";
import type { Locale } from "@/data/types";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface PlacementTestModalProps {
  locale: Locale;
  triggerVariant?: "primary" | "secondary" | "reversed" | "outline-reversed";
  triggerLabel?: string;
}

interface Question {
  prompt: string;
  options: { label: string; score: number }[];
}

const QUESTIONS: Record<Locale, Question[]> = {
  en: [
    {
      prompt: "1. Which sentence best describes your current European language level?",
      options: [
        { label: "I am starting from scratch or know only basic greetings.", score: 0 },
        { label: "I can handle everyday shopping, travel, and simple emails.", score: 1 },
        { label: "I follow lectures or participate in structured discussions.", score: 2 },
      ],
    },
    {
      prompt: "2. Choose the correct French greeting for a formal morning email:",
      options: [
        { label: "Bonjour, Madame / Monsieur,", score: 1 },
        { label: "Salut tout le monde !", score: 0 },
        { label: "Bonne nuit à demain", score: 0 },
      ],
    },
    {
      prompt: "3. If you read a short cultural announcement in your target language, you usually:",
      options: [
        { label: "Recognise only isolated names, dates, or cognates.", score: 0 },
        { label: "Understand the main topic and key event details.", score: 1 },
        { label: "Grasp nuanced arguments and implicit context without a dictionary.", score: 2 },
      ],
    },
  ],
  ar: [
    {
      prompt: "1. أي عبارة تصف مستواك الحالي في اللغة الأوروبية المستهدفة؟",
      options: [
        { label: "أبدأ من الصفر أو أعرف فقط التحيات الأساسية.", score: 0 },
        { label: "أستطيع التعامل مع مواقف السفر اليومية وكتابة رسائل بسيطة.", score: 1 },
        { label: "أتابع المحاضرات أو أشارك في نقاشات منظمة.", score: 2 },
      ],
    },
    {
      prompt: "2. اختر التحية الفرنسية المناسبة لبريد إلكتروني رسمي في الصباح:",
      options: [
        { label: "Bonjour, Madame / Monsieur,", score: 1 },
        { label: "Salut tout le monde !", score: 0 },
        { label: "Bonne nuit à demain", score: 0 },
      ],
    },
    {
      prompt: "3. عند قراءة إعلان ثقافي قصير باللغة المستهدفة، عادةً:",
      options: [
        { label: "أتعرف فقط على الأسماء أو التواريخ أو الكلمات المألوفة.", score: 0 },
        { label: "أفهم الفكرة الرئيسية وتفاصيل الفعالية الأساسية.", score: 1 },
        { label: "أستوعب الحجج الدقيقة والسياق الضمني دون قاموس.", score: 2 },
      ],
    },
  ],
};

function getRecommendation(score: number, locale: Locale) {
  if (score <= 1) {
    return {
      level: "A1",
      title: locale === "ar" ? "المستوى الموصى به: تأسيسي (CEFR A1)" : "Recommended Tier: Foundations (CEFR A1)",
      desc:
        locale === "ar"
          ? "ننصح بالبدء بدورة التأسيس A1 لبناء القواعد والنطق والمحادثة اليومية خلال 12 أسبوعاً."
          : "Begin with our structured A1 Foundations cohort to build grammar, pronunciation, and everyday dialogue over 12 weeks.",
    };
  }
  if (score <= 3) {
    return {
      level: "A2",
      title: locale === "ar" ? "المستوى الموصى به: ابتدائي (CEFR A2)" : "Recommended Tier: Elementary (CEFR A2)",
      desc:
        locale === "ar"
          ? "لديك أساس أولي جيد. يمكنك مراجعة وحدات A1 السريعة ثم الالتحاق بمستوى A2 للتواصل اليومي."
          : "You already hold foundational familiarity. Review our A1 syllabus or proceed directly toward an A2 cohort.",
    };
  }
  return {
    level: "B1",
    title: locale === "ar" ? "المستوى الموصى به: متوسط مستقل (CEFR B1)" : "Recommended Tier: Intermediate (CEFR B1)",
    desc:
      locale === "ar"
        ? "مستواك يؤهلك لمسارات B1 المكثفة والتحضير اللغوي للزمالات الجامعية الأوروبية."
        : "Your profile aligns with B1 intensive tracks and academic mobility language readiness.",
  };
}

export function PlacementTestModal({
  locale,
  triggerVariant = "outline-reversed",
  triggerLabel,
}: PlacementTestModalProps) {
  const isAr = locale === "ar";
  const [open, setOpen] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResult, setShowResult] = useState(false);

  const questions = QUESTIONS[locale];
  const allAnswered = Object.keys(answers).length === questions.length;
  const totalScore = Object.entries(answers).reduce(
    (acc, [qIdx, optIdx]) => acc + (questions[Number(qIdx)]?.options[optIdx]?.score ?? 0),
    0
  );
  const result = getRecommendation(totalScore, locale);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleReset = () => {
    setAnswers({});
    setShowResult(false);
  };

  return (
    <>
      <Button variant={triggerVariant} onClick={() => setOpen(true)}>
        {triggerLabel ?? (isAr ? "اختبار تحديد المستوى" : "Take Placement Test")}
      </Button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="placement-modal-title"
            className="w-full max-w-2xl bg-paper border-t-[3px] border-brand-gold shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-grey-30 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="font-label text-brand-grey">
                  {isAr ? "تقييم تشخيصي · CEFR" : "Diagnostic Placement · CEFR"}
                </p>
                <h2
                  id="placement-modal-title"
                  className="font-display text-2xl font-bold text-wordmark-blue"
                >
                  {isAr ? "اختبار تحديد المستوى السريع" : "Quick Placement Assessment"}
                </h2>
              </div>
              <button
                type="button"
                aria-label={isAr ? "إغلاق" : "Close"}
                onClick={() => setOpen(false)}
                className="p-1.5 text-brand-grey hover:text-wordmark-blue hover:bg-grey-10 rounded-[2px] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {showResult ? (
                <div className="space-y-5">
                  <div className="border border-flag-blue bg-flag-blue-20/30 p-6 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2 text-flag-blue">
                        <Award className="w-5 h-5" />
                        <span className="font-label text-flag-blue">
                          {isAr ? "النتيجة التقديرية" : "Indicative Result"}
                        </span>
                      </div>
                      <Badge variant="cefr">CEFR {result.level}</Badge>
                    </div>
                    <h3 className="font-editorial text-xl font-bold text-wordmark-blue">
                      {result.title}
                    </h3>
                    <p className="font-body text-sm text-ink">{result.desc}</p>
                  </div>

                  <p className="font-ui text-xs text-brand-grey">
                    {isAr
                      ? "ملاحظة: يقدّم هذا التقييم السريع توصية أولية للمستوى الأنسب. يمكنك التواصل مع مستشار اللغات لإجراء تقييم محادثة شامل."
                      : "Note: This quick check provides an indicative CEFR recommendation. Full oral placement guidance is available upon enrollment."}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      variant="primary"
                      href={`/${locale}/portals/languages/courses/french-a1/`}
                      onClick={() => setOpen(false)}
                    >
                      {isAr ? "استعراض دورة الفرنسية A1" : "View French A1 Course"}
                    </Button>
                    <Button variant="secondary" onClick={handleReset}>
                      <RotateCcw className="w-4 h-4" />
                      <span>{isAr ? "إعادة الاختبار" : "Retake Test"}</span>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {questions.map((q, qIdx) => (
                    <fieldset key={q.prompt} className="space-y-2.5">
                      <legend className="font-ui text-sm font-bold text-wordmark-blue">
                        {q.prompt}
                      </legend>
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const selected = answers[qIdx] === optIdx;
                          const optionId = `q-${qIdx}-opt-${optIdx}`;
                          return (
                            <label
                              key={opt.label}
                              htmlFor={optionId}
                              className={`flex items-start gap-3 p-3 border rounded-[2px] cursor-pointer transition-colors ${
                                selected
                                  ? "border-flag-blue bg-flag-blue-20/25"
                                  : "border-grey-30 hover:border-flag-blue-60 bg-paper"
                              }`}
                            >
                              <input
                                id={optionId}
                                type="radio"
                                name={`question-${qIdx}`}
                                checked={selected}
                                onChange={() =>
                                  setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))
                                }
                                className="mt-0.5 accent-[#04218a]"
                              />
                              <span className="font-ui text-sm text-ink">{opt.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  ))}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-grey-20">
                    <span className="font-ui text-xs text-brand-grey">
                      {isAr
                        ? `تمت الإجابة على ${Object.keys(answers).length} من ${questions.length}`
                        : `${Object.keys(answers).length} of ${questions.length} answered`}
                    </span>
                    <Button
                      variant="primary"
                      disabled={!allAnswered}
                      onClick={() => setShowResult(true)}
                    >
                      {isAr ? "عرض المستوى المقترح" : "See Recommended Level"}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
