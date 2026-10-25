import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Developer API & Platform Architecture Documentation | TLink",
  description:
    "Comprehensive developer documentation, REST API references, edge routing specifications, and vector QR generator guides for TLink by TTech.",
  alternates: {
    canonical: "/docs",
  },
  openGraph: {
    title: "TLink Developer & Architecture Documentation",
    description:
      "Comprehensive developer documentation, REST API references, edge routing specifications, and vector QR generator guides.",
    url: "/docs",
  },
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

