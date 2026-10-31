"use client";

import * as React from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  HelpCircle,
  Search,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  ShieldCheck,
  Zap,
  Lock,
  GitFork,
  QrCode,
  Code2,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface FaqItem {
  id: string;
  category: "Routing" | "Security" | "Growth" | "QR Studio" | "Privacy" | "Developer";
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Routing",
    q: "Can I shorten URLs without registering an account?",
    a: "Yes. TLink allows guest visitors to shorten valid HTTP and HTTPS links immediately with instant vector QR code generation without mandatory account creation. Guest links are permanent and enjoy the same sub-100ms edge routing speed as registered links.",
  },
  {
    id: "faq-2",
    category: "Routing",
    q: "Why does TLink use instant HTTP 302 temporary redirects?",
    a: "HTTP 301 responses are permanently cached by web browsers, which causes stale redirects if you ever update your destination URL. TLink pairs instant HTTP 302 temporary redirects with explicit no-cache headers to ensure immediate, zero-latency redirection on all mobile and desktop devices without interstitial popups or stale permanent browser caches.",
  },
  {
    id: "faq-2b",
    category: "Routing",
    q: "How do I detect visitor country and city from my shortened links?",
    a: "TLink automatically extracts ISO country codes and city names from incoming network headers at the edge. In your analytics dashboard, you can view live click distribution maps by country and metropolitan area. You can also configure geo-targeting rules to send visitors in different countries to dedicated landing pages.",
  },
  {
    id: "faq-2c",
    category: "Growth",
    q: "What makes TLink an AI-powered smart link shortener?",
    a: "TLink combines edge computing with automated link intelligence: smart semantic slug generation, context-aware device routing for iOS App Store and Google Play, and Link Autopilot outage healing that monitors destination health and alerts you to broken links.",
  },
  {
    id: "faq-3",
    category: "Routing",
    q: "Will my shortened links ever expire or be deactivated unexpectedly?",
    a: "No. Shortened links on TLink are permanent by default and will not expire, degrade, or be purged unless you explicitly set an expiration date or delete the link in your dashboard.",
  },
  {
    id: "faq-4",
    category: "Growth",
    q: "How does 50/50 A/B Traffic Splitting work without a paid subscription?",
    a: "Our lightweight edge router alternates incoming visitors evenly between your landing page variants and records real-time conversion click shares directly in your database. This gives you statistical clarity on which landing page variant converts better without requiring expensive third-party optimization software.",
  },
  {
    id: "faq-5",
    category: "Growth",
    q: "What is Link Autopilot Lite and how does it detect broken pages?",
    a: "Autopilot Lite periodically pings your destination URLs to detect 404 dead ends, server errors (5xx), and high latency before your visitors or customers experience broken links. If an outage occurs, our 1-click version history snapshot allows you to restore an earlier working destination in seconds.",
  },
  {
    id: "faq-6",
    category: "Privacy",
    q: "How does TLink provide click analytics without persistent tracking cookies?",
    a: "We collect aggregated country, referrer, device, and operating system telemetry directly from standard stateless HTTP headers. We never write tracking cookies, never store full IP addresses in our analytics database, and remain 100% compliant with EU GDPR, California CCPA, and UK PECR guidelines without requiring annoying cookie consent modals.",
  },
  {
    id: "faq-7",
    category: "Security",
    q: "How does TLink defend against malicious phishing and SSRF attacks?",
    a: "We validate every link against known phishing heuristics, enforce security headers, verify SSL certificates, and strictly block loopback addresses (127.0.0.1) and private RFC 1918 IP ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) to prevent Server-Side Request Forgery.",
  },
  {
    id: "faq-8",
    category: "QR Studio",
    q: "Are the QR codes really free to download in high-resolution vector SVG format?",
    a: "Yes. You can customize foreground and background colors, adjust Reed-Solomon error correction levels (L, M, Q, H), test on our smartphone viewfinder simulator, and download lossless SVG and high-DPI PNG files up to 2000x2000 pixels without watermarks or subscriptions.",
  },
  {
    id: "faq-9",
    category: "Developer",
    q: "How do I authenticate with the Developer REST API?",
    a: "You can generate SHA-256 cryptographically protected API tokens directly in your Dashboard Settings. Include the token in the standard HTTP Authorization header: `Authorization: Bearer YOUR_API_KEY`. Our API supports link creation, batch querying, and telemetry retrieval.",
  },
  {
    id: "faq-10",
    category: "Developer",
    q: "How does TLink maintain free services without showing ads or selling data?",
    a: "TLink operates on high-efficiency, stateless serverless edge architecture with minimal overhead. We are committed to an ad-free, tracker-free experience, supported as part of the broader TTech software ecosystem (https://ttech.bond).",
  },
];

export default function FaqPage() {
  const [search, setSearch] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");
  const [openItems, setOpenItems] = React.useState<Record<string, boolean>>({
    "faq-1": true,
    "faq-2": true,
  });

  const categories = ["All", "Routing", "Growth", "Privacy", "Security", "QR Studio", "Developer"];

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredFaqs = React.useMemo(() => {
    return FAQS.filter((f) => {
      const matchesCategory = selectedCategory === "All" || f.category === selectedCategory;
      const matchesSearch =
        search.trim() === "" ||
        f.q.toLowerCase().includes(search.toLowerCase()) ||
        f.a.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 w-full space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-surface-2 text-foreground border border-border shadow-xs">
            <HelpCircle className="w-3.5 h-3.5 text-palette-lime" />
            <span>Frequently Asked Questions & Answers</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            Everything You Need to Know.
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Detailed technical and operational answers covering edge redirection, security protocols, QR code physics, and our zero-cost commitment.
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search frequently asked questions (e.g. redirect, detect country, vector QR, API)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-12 pl-11 pr-4 rounded-2xl border border-border bg-card text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-palette-lime/40 focus-visible:border-palette-lime/70 transition-all font-mono shadow-subtle"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-foreground text-background font-semibold shadow-xs"
                    : "bg-surface-2 text-muted-foreground hover:text-foreground hover:bg-surface-3"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = !!openItems[faq.id];
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-border bg-card shadow-subtle overflow-hidden transition-all hover:border-zinc-400 dark:hover:border-zinc-700"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-foreground"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono uppercase font-semibold text-palette-lime bg-surface-2 px-2 py-0.5 rounded border border-border">
                      {faq.category}
                    </span>
                    <span>{faq.q}</span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/40 animate-in fade-in">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div className="text-center py-12 border border-dashed border-border rounded-2xl p-6">
              <p className="text-sm font-semibold text-foreground">No questions found matching &ldquo;{search}&rdquo;</p>
              <p className="text-xs text-muted-foreground mt-1">
                Try searching for different keywords or explore our complete technical documentation.
              </p>
              <Link href="/docs" className="inline-flex items-center gap-1 text-xs font-semibold text-palette-lime hover:underline mt-3">
                <span>Browse Technical Documentation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>

        {/* Support Callout */}
        <div className="rounded-2xl border border-border bg-surface-2/40 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="font-bold text-foreground text-sm sm:text-base">Have a specialized technical question?</h4>
            <p className="text-xs text-muted-foreground">
              Review our developer documentation or reach out to our team directly.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Link href="/docs">
              <Button variant="outline" size="sm" className="rounded-xl text-xs font-medium">
                View Documentation
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="sm" className="rounded-xl text-xs font-semibold bg-palette-lime text-black hover:brightness-105 glow-lime-sm">
                Contact Team
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

