import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Official Support & Helpdesk | TLink",
  description:
    "Contact the official TLink team for technical inquiries, API integration, enterprise support, or feedback. Part of the TTech online utility family.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact TLink Support & Helpdesk",
    description:
      "Get in touch with the TLink team for inquiries, API support, or feedback. By TTech.",
    url: "/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

