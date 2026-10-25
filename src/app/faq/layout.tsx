import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ) | TLink",
  description:
    "Find answers to frequently asked questions about TLink: free permanent link shortening, vector QR codes, 50/50 A/B split testing, zero-cookie analytics, and privacy guarantees.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "TLink Frequently Asked Questions (FAQ)",
    description:
      "Find answers to common questions about free link shortening, vector QR codes, zero-cookie analytics, and privacy guarantees.",
    url: "/faq",
  },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

