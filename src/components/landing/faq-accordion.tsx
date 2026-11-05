"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`rounded-2xl border transition-colors ${
              isOpen
                ? "border-palette-lime/40 bg-surface-1/90 shadow-sm"
                : "border-border/80 bg-card/60 hover:border-zinc-400 dark:hover:border-zinc-700"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-palette-lime/50 rounded-2xl"
            >
              <h3 className="font-semibold text-foreground text-sm sm:text-base flex items-center gap-3">
                <span className="text-palette-lime font-mono text-xs shrink-0 font-bold">
                  Q{idx + 1}.
                </span>
                <span>{item.q}</span>
              </h3>
              <ChevronDown
                className={`h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-palette-lime" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 animate-in fade-in duration-200">
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pl-7 border-l-2 border-palette-lime/30">
                  {item.a}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

