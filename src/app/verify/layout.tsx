import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Password Protected Link | TLink",
  description: "Enter access password to unlock this protected short link.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function VerifyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

