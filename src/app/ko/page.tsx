import type { Metadata } from "next";
import { LocalizedLandingPage } from "@/components/landing/localized-landing-page";
import { getHreflangAlternates } from "@/i18n/utils";
import { ui } from "@/i18n/ui";

export const metadata: Metadata = {
  title: ui.ko.meta.title,
  description: ui.ko.meta.description,
  keywords: ui.ko.meta.keywords,
  alternates: getHreflangAlternates("", "ko"),
  openGraph: {
    title: ui.ko.meta.ogTitle,
    description: ui.ko.meta.ogDescription,
    locale: ui.ko.meta.locale,
    type: "website",
  },
};

export default function KoreanHomePage() {
  return <LocalizedLandingPage lang="ko" />;
}

