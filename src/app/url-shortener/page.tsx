import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroShortener } from "@/components/links/hero-shortener";
import { Link2, ShieldCheck, Zap, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Fast URL Shortener & Free Custom Link Generator | TLink",
  description:
    "Convert unwieldy URLs into high-speed, memorable short links with optional custom slugs, sub-100ms edge routing, and instant vector QR codes.",
  alternates: {
    canonical: "/url-shortener",
  },
};

export default function UrlShortenerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="max-w-3xl mx-auto text-center mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Fast, Secure & Free</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            URL Shortener
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Convert long, clunky URLs into clean, shareable short links. Tested for safety against SSRF attacks and phishing.
          </p>
        </div>

        <div className="max-w-3xl mx-auto mb-16">
          <HeroShortener />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-5 rounded-xl border border-border bg-card text-center space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-primary mx-auto">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-foreground text-sm">Lightning Fast</h3>
            <p className="text-xs text-muted-foreground">
              Instant 307 redirects with optimized database queries and low latency.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-card text-center space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mx-auto">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-foreground text-sm">Protected & Safe</h3>
            <p className="text-xs text-muted-foreground">
              Every link is checked against private IP networks, loopbacks, and malware blocklists.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-card text-center space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 mx-auto">
              <Link2 className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-foreground text-sm">Unique & Permanent</h3>
            <p className="text-xs text-muted-foreground">
              Short codes are cryptographically generated and enforced unique in PostgreSQL.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

