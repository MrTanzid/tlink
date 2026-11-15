import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Free Account | TLink Link Intelligence",
  description:
    "Sign up for free link management on TLink. Shorten URLs, generate vector SVG QR codes, create mobile bio landing pages, and analyze visitor clicks.",
  alternates: {
    canonical: "/signup",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

