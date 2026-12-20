"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("main > section, main > article")
    );
    const hiddenTargets: HTMLElement[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.setAttribute("data-eucca-reveal", "visible");
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px -24px 0px" }
    );

    const foldThreshold = window.innerHeight * 0.96;
    for (const el of targets) {
      if (el.getBoundingClientRect().top > foldThreshold) {
        el.setAttribute("data-eucca-reveal", "hidden");
        hiddenTargets.push(el);
        observer.observe(el);
      }
    }

    return () => {
      observer.disconnect();
      for (const el of hiddenTargets) {
        if (el.getAttribute("data-eucca-reveal") === "hidden") {
          el.setAttribute("data-eucca-reveal", "visible");
        }
      }
    };
  }, [pathname]);

  return null;
}
