import React from "react";

type BadgeVariant = "active" | "coming-soon" | "planned" | "cefr";

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const styles: Record<BadgeVariant, string> = {
  active: "bg-flag-blue-20 text-wordmark-blue border border-transparent",
  "coming-soon": "bg-grey-10 text-brand-grey border border-grey-30",
  planned: "bg-paper text-flag-blue border border-flag-blue",
  cefr: "bg-flag-blue text-paper border border-flag-blue",
};

export function Badge({ variant, children, className = "" }: BadgeProps) {
  return (
    <span
      className={`font-label inline-flex items-center px-2 py-1 rounded-[2px] font-bold shrink-0 ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
