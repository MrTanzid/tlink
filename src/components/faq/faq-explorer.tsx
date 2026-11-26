"use client";

import * as React from "react";
import Link from "next/link";
import { Search, ChevronDown, ChevronUp, ArrowRight } from "lucide-react";

export interface FaqItem {
  id: string;
  category: "Routing" | "Security" | "Growth" | "QR Studio" | "Privacy" | "Developer";
  q: string;
  a: string;
}

export function FaqExplorer({ faqs }: { faqs: FaqItem[] }) {
  const [search, setSearch] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");
  const [openItems, setOpenItems] = React.useState<Record<string, boolean>>({
    "faq-1": true,
    "faq-2": true,
  });

  const categories = ["All", "Routing", "Growth", "Privacy", "Security", "QR Studio", "Developer"];

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredFaqs = React.useMemo(() => {
    return faqs.filter((f) => {
      const matchesCategory = selectedCategory === "All" || f.category === selectedCategory;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        q === "" || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [faqs, search, selectedCategory]);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="relative">
          <label htmlFor="faq-search-input" className="sr-only">
            Search frequently asked questions
          </label>
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
          <input
            id="faq-search-input"
            type="search"
            placeholder="Search frequently asked questions (e.g. redirect, detect country, vector QR, API)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-12 pl-11 pr-4 rounded-xl border border-input bg-card text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors font-mono"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter FAQs by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? "bg-foreground text-background font-semibold"
                  : "bg-surface-2 text-muted-foreground hover:text-foreground hover:bg-surface-3"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredFaqs.map((faq) => {
          const isOpen = !!openItems[faq.id];
          const panelId = `faq-panel-${faq.id}`;
          return (
            <div
              key={faq.id}
              className="rounded-2xl border border-border bg-card overflow-hidden transition-colors hover:border-zinc-700"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(faq.id)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-mono uppercase font-semibold text-palette-lime bg-surface-2 px-2 py-0.5 rounded border border-border shrink-0">
                    {faq.category}
                  </span>
                  <span>{faq.q}</span>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" aria-hidden="true" />
                )}
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  className="px-5 sm:px-6 pb-6 pt-3 text-sm text-muted-foreground leading-relaxed border-t border-border/60"
                >
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          );
        })}

        {filteredFaqs.length === 0 && (
          <div className="text-center py-12 border border-dashed border-border rounded-2xl p-6">
            <p className="text-sm font-semibold text-foreground">No questions found matching &ldquo;{search}&rdquo;</p>
            <p className="text-xs text-muted-foreground mt-1">
              Try searching for different keywords or explore our complete technical documentation.
            </p>
            <Link href="/docs" className="inline-flex items-center gap-1 text-xs font-semibold text-palette-lime hover:underline mt-3">
              <span>Browse Technical Documentation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
