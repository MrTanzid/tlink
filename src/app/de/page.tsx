import type { Metadata } from "next";
import { LocalizedLandingPage } from "@/components/landing/localized-landing-page";
import { getHreflangAlternates } from "@/i18n/utils";
import { ui } from "@/i18n/ui";

export const metadata: Metadata = {
  title: ui.de.meta.title,
  description: ui.de.meta.description,
  keywords: ui.de.meta.keywords,
  alternates: getHreflangAlternates("", "de"),
  openGraph: {
    title: ui.de.meta.ogTitle,
    description: ui.de.meta.ogDescription,
    locale: ui.de.meta.locale,
    type: "website",
  },
};

export default function GermanHomePage() {
  return <LocalizedLandingPage lang="de" />;
}

