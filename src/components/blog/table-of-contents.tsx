"use client";

import { useEffect, useState } from "react";
import { Bookmark, ChevronDown, ListFilter } from "lucide-react";

export interface TocHeading {
  id: string;
  text: string;
}

interface TableOfContentsProps {
  headings: TocHeading[];
  estimatedMinutes?: number;
}

export function TableOfContents({ headings, estimatedMinutes }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  // Scroll spy to detect active heading in viewport
  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "0% 0% -65% 0%",
        threshold: 0.1,
      }
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      // 72px offset for sticky header
      const yOffset = -76;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  if (headings.length < 2) return null;

  return (
    <>
      {/* Inline TOC (Mobile & Tablet) */}
      <nav
        aria-label="Table of contents"
        className="my-6 rounded-2xl border border-border bg-card overflow-hidden"
      >
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
          className="w-full flex items-center justify-between p-3.5 sm:p-4 text-left hover:bg-muted/20 transition-colors touch-manipulation min-h-[48px]"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-palette-lime/10 text-palette-lime border border-palette-lime/20 shrink-0">
              <Bookmark className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
              Table of Contents
            </span>
            <span className="text-[10px] font-mono text-muted-foreground bg-surface-2 px-2 py-0.5 rounded-full border border-border">
              {headings.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {estimatedMinutes && (
              <span className="text-[11px] font-mono text-muted-foreground hidden sm:inline">
                {estimatedMinutes}m read
              </span>
            )}
            <ChevronDown
              className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </div>
        </button>

        {isExpanded && (
          <div className="px-3 pb-3 sm:px-4 sm:pb-4 pt-1 border-t border-border/50 max-h-[360px] overflow-y-auto overscroll-contain">
            <ul className="space-y-1 text-xs sm:text-sm">
              {headings.map((h, i) => {
                const isActive = activeId === h.id;
                return (
                  <li key={h.id}>
                    <button
                      type="button"
                      onClick={() => scrollToHeading(h.id)}
                      className={`w-full text-left flex items-start gap-2.5 py-2 px-2.5 rounded-xl transition-colors touch-manipulation min-h-[40px] ${
                        isActive
                          ? "bg-palette-lime/10 text-palette-lime font-medium border border-palette-lime/25"
                          : "text-muted-foreground hover:text-foreground hover:bg-surface-2 border border-transparent"
                      }`}
                    >
                      <span className="font-mono text-[11px] tabular-nums opacity-70 mt-0.5 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-snug line-clamp-2">{h.text}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </nav>

      {/* Sticky Desktop Sidebar TOC (Widescreen >= 1536px only, completely hidden on mobile/tablets) */}
      <aside
        aria-label="Table of contents sidebar"
        className="hidden 2xl:block fixed right-8 top-32 w-64 max-h-[calc(100dvh-10rem)] overflow-y-auto overscroll-contain p-4 rounded-2xl border border-border bg-surface-1/95 z-20 space-y-3 print:hidden"
      >
        <div className="flex items-center justify-between pb-2 border-b border-border/60">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
            <ListFilter className="w-3.5 h-3.5 text-palette-lime" aria-hidden="true" />
            <span>On This Page</span>
          </div>
          {estimatedMinutes && (
            <span className="text-[11px] font-mono tabular-nums text-palette-lime bg-palette-lime/10 px-1.5 py-0.5 rounded border border-palette-lime/20">
              {estimatedMinutes}m
            </span>
          )}
        </div>

        <ul className="space-y-1 text-xs">
          {headings.map((h, i) => {
            const isActive = activeId === h.id;
            return (
              <li key={h.id}>
                <button
                  type="button"
                  onClick={() => scrollToHeading(h.id)}
                  className={`w-full text-left py-1.5 px-2 rounded-lg transition-colors flex items-start gap-2 touch-manipulation ${
                    isActive
                      ? "text-palette-lime font-semibold bg-palette-lime/10 border border-palette-lime/25"
                      : "text-muted-foreground hover:text-foreground hover:bg-surface-2 border border-transparent"
                  }`}
                >
                  <span className="font-mono text-[11px] tabular-nums opacity-60 mt-0.5 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="line-clamp-2 leading-relaxed">{h.text}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
}
