import { ui, defaultLang, languages, type SupportedLanguage, type TranslationDictionary } from "./ui";
import { getAppBaseUrl } from "@/lib/utils";

export { defaultLang, languages };
export type { SupportedLanguage, TranslationDictionary };

/**
 * Extract language code from pathname (e.g. /es/about -> "es")
 */
export function getLangFromPathname(pathname: string): SupportedLanguage {
  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0] as SupportedLanguage;

  if (firstSegment && firstSegment in ui) {
    return firstSegment;
  }
  return defaultLang;
}

/**
 * Return dictionary for given language with safe fallback to defaultLang
 */
export function getTranslations(lang: SupportedLanguage = defaultLang): TranslationDictionary {
  return ui[lang] || ui[defaultLang];
}

/**
 * Generate localized path for navigation
 */
export function getLocalizedPath(path: string, lang: SupportedLanguage): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  // Strip existing lang prefix if present
  const segments = cleanPath.split("/").filter(Boolean);
  if (segments[0] && segments[0] in ui) {
    segments.shift();
  }
  const remaining = segments.length ? `/${segments.join("/")}` : "";

  if (lang === defaultLang) {
    return remaining || "/";
  }
  return `/${lang}${remaining}`;
}

/**
 * Build hreflang alternates object for Next.js Metadata.
 * Essential for Google SEO international ranking.
 *
 * @param path Relative path, e.g. "" or "/url-shortener"
 * @param currentLang The language of the current page
 */
export function getHreflangAlternates(path: string = "", currentLang: SupportedLanguage = defaultLang) {
  const baseUrl = getAppBaseUrl();
  const cleanPath = path.startsWith("/") ? path : (path ? `/${path}` : "");

  // Build full canonical URL for current page
  const canonicalUrl = currentLang === defaultLang 
    ? `${baseUrl}${cleanPath}` 
    : `${baseUrl}/${currentLang}${cleanPath}`;

  // Map each supported language to its localized URL
  const languageAlternates: Record<string, string> = {
    en: `${baseUrl}${cleanPath}`,
    es: `${baseUrl}/es${cleanPath}`,
    ja: `${baseUrl}/ja${cleanPath}`,
    fr: `${baseUrl}/fr${cleanPath}`,
    de: `${baseUrl}/de${cleanPath}`,
    pt: `${baseUrl}/pt${cleanPath}`,
    ko: `${baseUrl}/ko${cleanPath}`,
    it: `${baseUrl}/it${cleanPath}`,
    "x-default": `${baseUrl}${cleanPath}`,
  };

  return {
    canonical: canonicalUrl,
    languages: languageAlternates,
  };
}

