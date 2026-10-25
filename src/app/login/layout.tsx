import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In to Your Account | TLink",
  description:
    "Log in to your TLink dashboard to manage shortened links, view real-time click metrics, and configure custom QR codes. 100% free with zero monthly fees.",
  alternates: {
    canonical: "/login",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

