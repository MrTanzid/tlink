import type { Metadata } from "next";
import { LocalizedLandingPage } from "@/components/landing/localized-landing-page";
import { getHreflangAlternates } from "@/i18n/utils";
import { ui } from "@/i18n/ui";

export const metadata: Metadata = {
  title: ui.pt.meta.title,
  description: ui.pt.meta.description,
  keywords: ui.pt.meta.keywords,
  alternates: getHreflangAlternates("", "pt"),
  openGraph: {
    title: ui.pt.meta.ogTitle,
    description: ui.pt.meta.ogDescription,
    locale: ui.pt.meta.locale,
    type: "website",
  },
};

export default function PortugueseHomePage() {
  return <LocalizedLandingPage lang="pt" />;
}

