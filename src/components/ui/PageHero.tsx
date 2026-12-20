import React from "react";
import Link from "next/link";

interface PageHeroProps {
  breadcrumb: { label: string; href?: string }[];
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function PageHero({ breadcrumb, title, subtitle, children }: PageHeroProps) {
  return (
    <section className="bg-flag-blue text-paper">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-16 space-y-4 eucca-fade-in">
        <div className="w-16 h-[3px] bg-brand-gold" />
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2">
          {breadcrumb.map((item, idx) => (
            <React.Fragment key={item.label}>
              {idx > 0 && <span className="font-label text-paper/60">/</span>}
              {item.href ? (
                <Link
                  href={item.href}
                  className="font-label text-paper/80 hover:text-paper transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="font-label text-paper">{item.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
        <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="font-body text-paper/90 text-base sm:text-lg max-w-3xl">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
