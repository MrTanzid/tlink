import type { Metadata } from "next";
import { LocalizedLandingPage } from "@/components/landing/localized-landing-page";
import { getHreflangAlternates } from "@/i18n/utils";
import { ui } from "@/i18n/ui";

export const metadata: Metadata = {
  title: ui.es.meta.title,
  description: ui.es.meta.description,
  keywords: ui.es.meta.keywords,
  alternates: getHreflangAlternates("", "es"),
  openGraph: {
    title: ui.es.meta.ogTitle,
    description: ui.es.meta.ogDescription,
    locale: ui.es.meta.locale,
    type: "website",
  },
};

export default function SpanishHomePage() {
  return <LocalizedLandingPage lang="es" />;
}

