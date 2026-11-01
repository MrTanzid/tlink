import type { Metadata } from "next";
import { LocalizedLandingPage } from "@/components/landing/localized-landing-page";
import { getHreflangAlternates } from "@/i18n/utils";
import { ui } from "@/i18n/ui";

export const metadata: Metadata = {
  title: ui.it.meta.title,
  description: ui.it.meta.description,
  keywords: ui.it.meta.keywords,
  alternates: getHreflangAlternates("", "it"),
  openGraph: {
    title: ui.it.meta.ogTitle,
    description: ui.it.meta.ogDescription,
    locale: ui.it.meta.locale,
    type: "website",
  },
};

export default function ItalianHomePage() {
  return <LocalizedLandingPage lang="it" />;
}

