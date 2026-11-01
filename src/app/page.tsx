import type { Metadata } from "next";
import { LocalizedLandingPage } from "@/components/landing/localized-landing-page";
import { getHreflangAlternates } from "@/i18n/utils";
import { ui } from "@/i18n/ui";

export const metadata: Metadata = {
  title: ui.en.meta.title,
  description: ui.en.meta.description,
  keywords: ui.en.meta.keywords,
  alternates: getHreflangAlternates("", "en"),
  openGraph: {
    title: ui.en.meta.ogTitle,
    description: ui.en.meta.ogDescription,
    locale: ui.en.meta.locale,
    type: "website",
  },
};

export default function HomePage() {
  return <LocalizedLandingPage lang="en" />;
}
