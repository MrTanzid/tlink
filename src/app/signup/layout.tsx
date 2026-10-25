import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Free Account | TLink Link Intelligence",
  description:
    "Sign up for free link management on TLink. Shorten URLs, generate vector SVG QR codes, create mobile bio landing pages, and analyze visitor clicks.",
  alternates: {
    canonical: "/signup",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

