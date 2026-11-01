import type { Metadata } from "next";
import { LocalizedLandingPage } from "@/components/landing/localized-landing-page";
import { getHreflangAlternates } from "@/i18n/utils";
import { ui } from "@/i18n/ui";

export const metadata: Metadata = {
  title: ui.ja.meta.title,
  description: ui.ja.meta.description,
  keywords: ui.ja.meta.keywords,
  alternates: getHreflangAlternates("", "ja"),
  openGraph: {
    title: ui.ja.meta.ogTitle,
    description: ui.ja.meta.ogDescription,
    locale: ui.ja.meta.locale,
    type: "website",
  },
};

export default function JapaneseHomePage() {
  return <LocalizedLandingPage lang="ja" />;
}

