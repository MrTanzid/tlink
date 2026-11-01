import type { Metadata } from "next";
import { LocalizedLandingPage } from "@/components/landing/localized-landing-page";
import { getHreflangAlternates } from "@/i18n/utils";
import { ui } from "@/i18n/ui";

export const metadata: Metadata = {
  title: ui.fr.meta.title,
  description: ui.fr.meta.description,
  keywords: ui.fr.meta.keywords,
  alternates: getHreflangAlternates("", "fr"),
  openGraph: {
    title: ui.fr.meta.ogTitle,
    description: ui.fr.meta.ogDescription,
    locale: ui.fr.meta.locale,
    type: "website",
  },
};

export default function FrenchHomePage() {
  return <LocalizedLandingPage lang="fr" />;
}

