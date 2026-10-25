import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Report Malicious or Phishing Links | TLink Trust & Safety",
  description:
    "Report suspicious, abusive, or malicious shortened URLs to the TLink automated Trust & Safety defense team. Zero tolerance for malware and phishing.",
  alternates: {
    canonical: "/report-abuse",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ReportAbuseLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

