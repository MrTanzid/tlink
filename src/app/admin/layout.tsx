import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Moderation Panel | TLink",
  description: "Platform Administration, Trust & Safety Enforcement, and Audit Center.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

