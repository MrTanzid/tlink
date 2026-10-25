import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard & Analytics | TLink",
  description: "Manage your shortened links, vector QR codes, bio landing pages, and real-time click telemetry.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

