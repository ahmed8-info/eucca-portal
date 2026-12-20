"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/types";

interface AccordionProps {
  items: FaqItem[];
  defaultOpenIndex?: number;
}

export function Accordion({ items, defaultOpenIndex = 0 }: AccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="border border-grey-30 bg-paper divide-y divide-grey-30">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.question} className="bg-paper">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-start cursor-pointer hover:bg-grey-10/60 transition-colors"
            >
              <span className="font-editorial text-lg font-bold text-wordmark-blue">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-wordmark-blue shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 sm:px-6 pb-6">
                  <p className="font-body text-ink max-w-3xl">{item.answer}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
