import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Account Password | TLink",
  description:
    "Reset your TLink account password securely via email verification.",
  alternates: {
    canonical: "/reset-password",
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

export default function ResetPasswordLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

