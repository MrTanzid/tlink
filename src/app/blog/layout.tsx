import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Blog, Guides & Link Architecture | TLink",
  description:
    "Explore in-depth engineering guides, benchmark comparisons, and privacy-first link tracking architectures on the official TLink Blog. A free service by TTech.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "TLink Engineering & Architecture Blog",
    description:
      "Explore in-depth engineering guides, benchmark comparisons, and privacy-first link tracking architectures.",
    url: "/blog",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

