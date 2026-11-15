import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In to Your Account | TLink",
  description:
    "Sign in to your TLink dashboard to manage shortened links, view real-time click metrics, and configure custom QR codes. 100% free with no fees.",
  alternates: {
    canonical: "/login",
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

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

