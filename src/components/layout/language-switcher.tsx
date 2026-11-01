"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { Globe, Check, ChevronDown } from "lucide-react";
import {
  languages,
  type SupportedLanguage,
  getLangFromPathname,
  getLocalizedPath,
} from "@/i18n/utils";

interface LanguageSwitcherProps {
  variant?: "header" | "footer" | "mobile";
  className?: string;
}

const LANGUAGE_DETAILS: Record<
  SupportedLanguage,
  { label: string; nativeName: string; flag: string }
> = {
  en: { label: "English", nativeName: "English", flag: "🇺🇸" },
  es: { label: "Spanish", nativeName: "Español", flag: "🇪🇸" },
  ja: { label: "Japanese", nativeName: "日本語", flag: "🇯🇵" },
  fr: { label: "French", nativeName: "Français", flag: "🇫🇷" },
  de: { label: "German", nativeName: "Deutsch", flag: "🇩🇪" },
  pt: { label: "Portuguese", nativeName: "Português", flag: "🇧🇷" },
  ko: { label: "Korean", nativeName: "한국어", flag: "🇰🇷" },
  it: { label: "Italian", nativeName: "Italiano", flag: "🇮🇹" },
};

export function LanguageSwitcher({
  variant = "header",
  className = "",
}: LanguageSwitcherProps) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const currentLang = getLangFromPathname(pathname);

  // Close dropdown on click outside
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectLanguage = (lang: SupportedLanguage) => {
    setOpen(false);
    const newPath = getLocalizedPath(pathname, lang);
    router.push(newPath);
  };

  const currentDetails = LANGUAGE_DETAILS[currentLang] || LANGUAGE_DETAILS.en;

  if (variant === "footer") {
    return (
      <div className={`relative inline-block text-left ${className}`} ref={containerRef}>
        <div className="flex items-center gap-2">
          <Globe className="h-3.5 w-3.5 text-muted-foreground" />
          <select
            value={currentLang}
            onChange={(e) => handleSelectLanguage(e.target.value as SupportedLanguage)}
            aria-label="Select Language"
            className="bg-surface-2 text-foreground text-xs rounded-lg border border-border px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-palette-lime cursor-pointer font-medium"
          >
            {Object.entries(LANGUAGE_DETAILS).map(([code, info]) => (
              <option key={code} value={code} className="bg-background text-foreground">
                {info.flag} {info.nativeName}
              </option>
            ))}
          </select>
        </div>
      </div>
    );
  }

  if (variant === "mobile") {
    return (
      <div className={`space-y-1.5 ${className}`}>
        <div className="flex items-center gap-2 text-xs font-mono font-medium text-muted-foreground px-2">
          <Globe className="h-3.5 w-3.5 text-palette-lime" />
          <span>Language / Idioma</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 pt-1">
          {Object.entries(LANGUAGE_DETAILS).map(([code, info]) => {
            const isSelected = code === currentLang;
            return (
              <button
                key={code}
                type="button"
                onClick={() => handleSelectLanguage(code as SupportedLanguage)}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                  isSelected
                    ? "bg-palette-lime/10 border-palette-lime/40 text-foreground font-semibold"
                    : "bg-surface-2/60 border-border text-muted-foreground hover:text-foreground hover:bg-surface-2"
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <span>{info.flag}</span>
                  <span>{info.nativeName}</span>
                </span>
                {isSelected && <Check className="h-3 w-3 text-palette-lime shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Default: Header dropdown button
  return (
    <div className={`relative inline-block text-left ${className}`} ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground bg-surface-2/50 hover:bg-surface-2 border border-border/80 transition-colors focus:outline-none focus:ring-1 focus:ring-palette-lime/40"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Change language"
      >
        <span className="text-sm leading-none">{currentDetails.flag}</span>
        <span className="font-mono uppercase text-[11px] font-semibold tracking-wider">
          {currentLang}
        </span>
        <ChevronDown
          className={`h-3 w-3 text-muted-foreground transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-48 rounded-xl border border-border bg-card/95 backdrop-blur-md shadow-xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100"
          role="menu"
          aria-orientation="vertical"
        >
          <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground/70 border-b border-border/50">
            Select Language
          </div>
          <div className="py-1">
            {Object.entries(LANGUAGE_DETAILS).map(([code, info]) => {
              const isSelected = code === currentLang;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleSelectLanguage(code as SupportedLanguage)}
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs transition-colors text-left ${
                    isSelected
                      ? "bg-palette-lime/10 text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-surface-2"
                  }`}
                  role="menuitem"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-sm leading-none">{info.flag}</span>
                    <span>{info.nativeName}</span>
                  </span>
                  {isSelected && <Check className="h-3.5 w-3.5 text-palette-lime shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

