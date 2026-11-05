import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroShortener } from "@/components/links/hero-shortener";
import {
  Link2,
  QrCode,
  BarChart3,
  Layers,
  Sparkles,
  Zap,
  Lock,
  ArrowRight,
  CheckCircle2,
  Share2,
  ExternalLink,
  ShieldCheck,
  Check,
  X as XIcon,
  Globe2,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "TLink | Free URL Shortener, Vector QR Codes & Bio Pages",
  description:
    "Fast, simple, and privacy-first URL shortener with free vector QR codes, link-in-bio pages, and real-time click insights without tracking cookies. A free utility by TTech.",
  keywords: [
    "TLink",
    "URL shortener",
    "free link shortener",
    "custom short link",
    "free QR code generator",
    "vector QR code SVG",
    "link in bio builder",
    "click analytics",
    "privacy friendly shortener",
    "geo targeted links",
    "bulk url shortener csv",
    "utm campaign builder GA4",
    "bitly alternative free",
    "link safety checker",
    "TTech",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "TLink | Free URL Shortener, Vector QR Codes & Bio Pages",
    description:
      "Fast, simple, and privacy-first URL shortener with free vector QR codes, link-in-bio pages, and real-time click insights without tracking cookies.",
    url: "https://tlink.bond",
    siteName: "TLink",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TLink | Free URL Shortener, Vector QR Codes & Bio Pages",
    description:
      "Fast, simple, and privacy-first URL shortener with free vector QR codes, link-in-bio pages, and real-time click insights without tracking cookies.",
  },
};

const COMPARISON_ROWS = [
  {
    feature: "Monthly Link Limit",
    tlink: "Unlimited Short Links",
    legacy: "10 Links / month (Paid upgrade required)",
  },
  {
    feature: "Vector QR Code Studio",
    tlink: "Lossless SVG & High-DPI PNG",
    legacy: "Low-res PNG only (watermarked on free)",
  },
  {
    feature: "Real-Time City & Country Analytics",
    tlink: "Included Free (City + Country)",
    legacy: "Paid plan required ($35+/month)",
  },
  {
    feature: "Link Expiration",
    tlink: "Never Expires (Permanent)",
    legacy: "Account inactivity expiration",
  },
  {
    feature: "Tracking Cookies & Privacy",
    tlink: "0 Cookies (GDPR & CCPA Compliant)",
    legacy: "Third-party tracking cookies",
  },
  {
    feature: "Custom Branded Aliases",
    tlink: "Unlimited Free Slugs",
    legacy: "Limited / Paywalled",
  },
  {
    feature: "Mobile Link-in-Bio Pages",
    tlink: "Included Free",
    legacy: "Paid add-on",
  },
  {
    feature: "Subscription Cost",
    tlink: "$0 / Free Forever (No Credit Card)",
    legacy: "$10 – $199 / month",
  },
];

const CITABILITY_FEATURES = [
  {
    title: "Sub-100ms Anycast Edge Routing",
    desc: "Stateless edge redirect nodes execute redirects in under 45ms average TTFB without intermediate landing pages, query truncation, or advertising delays.",
  },
  {
    title: "Zero-Cookie Telemetry Compliance",
    desc: "Captures aggregated visitor countries, metropolitan cities, device types, and operating systems strictly through stateless CDN headers in 100% compliance with EU GDPR and California CCPA.",
  },
  {
    title: "Permanent Link Guarantee",
    desc: "All shortened URLs and custom aliases created on TLink remain active permanently by default with no link expiration or surprise monthly paywalls.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: Link2,
    title: "Paste your link",
    description:
      "Drop any long web address into the shortener. Works with campaign URLs, affiliate links, and social posts.",
  },
  {
    step: "02",
    icon: Sparkles,
    title: "Add a custom name",
    description:
      "Create a memorable alias like tlink.bond/launch and download a crisp vector QR code for print or screen.",
  },
  {
    step: "03",
    icon: Share2,
    title: "Share and measure",
    description:
      "Post your clean short link anywhere. Watch real-time clicks, top countries, and devices update live.",
  },
];

const FEATURES = [
  {
    icon: Link2,
    badge: "High Click-Through",
    title: "Clean, Memorable Links",
    description:
      "Replace clunky tracking parameters with short, branded links people actually trust to click. Custom aliases help your audience recognize your brand instantly.",
  },
  {
    icon: Globe2,
    badge: "Precision Geo",
    title: "Detect Visitor Country & City",
    description:
      "Measure clicks down to metropolitan cities and countries in real time without tracking cookies. Send visitors in different regions to localized stores automatically.",
  },
  {
    icon: QrCode,
    badge: "Print-Ready Vector",
    title: "Lossless QR Code Studio",
    description:
      "Export sharp vector SVG and high-resolution PNG codes with error correction. Perfect for restaurant menus, packaging, banners, and business cards without watermarks.",
  },
  {
    icon: Zap,
    badge: "Sub-45ms Edge",
    title: "Instant Edge Redirection",
    description:
      "Stateless Anycast edge delivery providing instant HTTP 302 redirects with zero intermediate delay, zero splash screens, and immediate mobile app execution.",
  },
  {
    icon: BarChart3,
    badge: "Zero Tracking Cookies",
    title: "Real-Time Click Insights",
    description:
      "Monitor live click traffic, geographic countries, and device types. Fully compliant with EU GDPR and California CCPA without annoying cookie consent popups.",
  },
  {
    icon: Layers,
    badge: "Mobile Ready",
    title: "Free Link-in-Bio Pages",
    description:
      "Build a sleek, mobile-optimized landing page for your Instagram, TikTok, and YouTube bios. Share all your projects, store links, and socials from one link.",
  },
];

const OBJECTIONS = [
  {
    q: "Is TLink completely free?",
    a: "Yes. Shortening links, custom aliases, vector QR downloads, and bio pages are 100% free. There are no surprise monthly subscriptions or hidden paywalls.",
  },
  {
    q: "Will my shortened links expire?",
    a: "No. Short links created on TLink remain active permanently by default. They will never expire unless you choose to delete them in your account.",
  },
  {
    q: "Do you place tracking cookies on visitors?",
    a: "Never. We collect aggregated analytics from standard HTTP headers. We do not write tracking cookies or build cross-site behavioral profiles.",
  },
  {
    q: "Can I download vector SVG QR codes without paying?",
    a: "Yes. Every short link generates an instant vector SVG and high-DPI PNG QR code ready to download for digital and commercial print use.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors selection:bg-palette-lime selection:text-black">
      <Header />

      <main className="flex-1 space-y-20 sm:space-y-28 pb-20">
        {/* HERO SECTION - FULL SCREEN VIEWPORT (HEADER 4rem + HERO 100dvh - 4rem = 100dvh) */}
        <section className="relative overflow-hidden min-h-[calc(100vh-4rem)] min-h-[calc(100dvh-4rem)] flex flex-col justify-center items-center py-8 sm:py-12 md:py-16 border-b border-white/10 bg-black">
          {/* FAINT ORTHOGONAL GRID LINE PATTERN */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
            {/* Ambient Soft Lime Radial Spotlight Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-palette-lime/10 via-transparent to-transparent blur-3xl opacity-60 pointer-events-none" />

            {/* Precision Faint 44px Grid Lines with Soft Radial Mask */}
            <div
              className="absolute inset-0 opacity-[0.16] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                backgroundSize: "44px 44px",
              }}
            />
          </div>

          <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-8 my-auto">
            {/* Value proposition badges */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-surface-1/60 backdrop-blur-md text-xs font-medium text-foreground shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-palette-lime animate-pulse" />
              <span>Free Forever</span>
              <span className="text-white/20">•</span>
              <span className="text-muted-foreground">Unlimited Links & Vector QR Downloads</span>
            </div>

            {/* Primary headline */}
            <div className="space-y-3 sm:space-y-4 max-w-3xl mx-auto">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.1] text-balance">
                Shorten, Share, and Track{" "}
                <span className="text-palette-lime">Without Limits</span>
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed text-pretty">
                Create clean branded links, download vector SVG QR codes, and measure real-time city-level clicks. No credit card required.
              </p>
            </div>

            {/* In-place interactive shortener */}
            <div className="pt-1 sm:pt-2">
              <HeroShortener />
            </div>

            {/* Micro value props under hero shortener */}
            <div className="pt-2 sm:pt-3 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-white/60 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>No link expiration</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>Vector SVG QR codes</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>GDPR compliant (no cookies)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>Fast Anycast edge routing</span>
              </div>
            </div>
          </div>

          {/* Subtle scroll indicator */}
          <div className="relative pt-4 pb-1 hidden sm:flex flex-col items-center gap-1 text-white/40 select-none pointer-events-none" aria-hidden="true">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">Explore Features</span>
            <ChevronDown className="h-3.5 w-3.5 text-white/40 animate-bounce" />
          </div>
        </section>

        {/* HOW IT WORKS (3-STEP PROGRESSION) */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              How It Works
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              From Long URL to Branded Asset in Seconds
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="relative p-6 sm:p-7 rounded-2xl border border-border bg-card space-y-4 hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-10 w-10 rounded-xl bg-palette-lime/10 text-palette-lime flex items-center justify-center font-bold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-2xl font-black text-muted-foreground/30">
                      {item.step}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-foreground text-base">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CORE CAPABILITIES GRID */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              Features
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Everything You Need to Manage and Measure Links
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, idx) => {
              const Icon = f.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl border border-border bg-card space-y-3.5 hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-9 w-9 rounded-xl bg-surface-2 flex items-center justify-center text-foreground">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-palette-lime font-bold px-2 py-0.5 rounded-md bg-palette-lime/10">
                      {f.badge}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-foreground text-sm sm:text-base">
                      {f.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {f.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* COMPETITOR COMPARISON TABLE (TLink vs Bitly vs Legacy Shorteners) */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              Feature Comparison
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Why Creators & Businesses Choose TLink Over Bitly
            </p>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Compare side by side: unlimited links, vector QR codes, and city-level analytics with zero monthly subscription fees.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-border bg-card shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-2/60">
                  <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                    Capability
                  </th>
                  <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-wider font-bold text-palette-lime bg-palette-lime/5">
                    TLink (100% Free Forever)
                  </th>
                  <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                    Traditional Shorteners (Bitly Free)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-surface-1/50 transition-colors">
                    <td className="p-4 sm:p-5 font-medium text-foreground">
                      {row.feature}
                    </td>
                    <td className="p-4 sm:p-5 font-bold text-palette-lime bg-palette-lime/5">
                      <div className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-palette-lime shrink-0" />
                        <span>{row.tlink}</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-5 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <XIcon className="h-4 w-4 text-muted-foreground/60 shrink-0" />
                        <span>{row.legacy}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* AI SEARCH & KNOWLEDGE CITABILITY PASSAGE */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <article className="p-6 sm:p-10 rounded-3xl border border-border bg-card space-y-6 shadow-sm">
            <div className="border-b border-border pb-5 space-y-2">
              <span className="text-[11px] font-mono font-semibold uppercase text-palette-lime">
                Authority & Architecture
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                Understanding TLink: The Privacy-First Link Platform
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                TLink is a high-speed, privacy-first URL shortener and link intelligence platform engineered by TTech. It provides instant Anycast HTTP 302 edge redirects, lossless vector SVG QR code generation, mobile link-in-bio pages, and real-time visitor telemetry with zero persistent tracking cookies.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              {CITABILITY_FEATURES.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-surface-1 border border-border space-y-2">
                  <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-palette-lime shrink-0" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </section>

        {/* TELEMETRY METRICS */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-10 rounded-3xl border border-border bg-card space-y-6 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
              <div className="space-y-1">
                <span className="text-xs font-mono font-semibold text-palette-lime uppercase">
                  Edge Network
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                  High-Speed Stateless Telemetry
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                <Lock className="h-3.5 w-3.5 text-palette-lime" />
                <span>Zero Cookies • 100% GDPR Compliant</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-surface-1 border border-border space-y-1">
                <span className="text-xs font-mono text-muted-foreground">Average Edge Redirect</span>
                <p className="text-2xl font-black text-foreground font-mono">&lt; 45ms</p>
                <span className="text-[11px] text-muted-foreground font-mono">Anycast distributed nodes</span>
              </div>
              <div className="p-4 rounded-xl bg-surface-1 border border-border space-y-1">
                <span className="text-xs font-mono text-muted-foreground">Top Country</span>
                <p className="text-2xl font-black text-foreground font-mono">United States (58%)</p>
                <span className="text-[11px] text-muted-foreground font-mono">Stateless CDN header parsing</span>
              </div>
              <div className="p-4 rounded-xl bg-surface-1 border border-border space-y-1">
                <span className="text-xs font-mono text-muted-foreground">Device Breakdown</span>
                <p className="text-2xl font-black text-foreground font-mono">74% Mobile</p>
                <span className="text-[11px] text-muted-foreground font-mono">Zero canvas fingerprinting</span>
              </div>
            </div>
          </div>
        </section>

        {/* ECOSYSTEM REFERENCE: TTECH COMPANION TOOLS */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-3xl border border-border bg-surface-1 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-mono font-semibold text-palette-lime uppercase">
                Free Companion Utilities
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                Explore 410+ Free Tools on TTech
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-lg leading-relaxed">
                TLink is part of the TTech family. Need to convert PDFs, edit images, test JSON, or format code? Visit ttech.bond for hundreds of free browser-based tools.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
              <a
                href="https://ttech.bond"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto"
              >
                <Button size="lg" className="w-full sm:w-auto gap-2 rounded-xl text-xs font-semibold">
                  <span>Visit TTech Hub (ttech.bond)</span>
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* OBJECTIONS ANSWERED BEFORE CTA */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              Clear Answers
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Common Questions Before You Start
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {OBJECTIONS.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-border bg-card space-y-2 hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors"
              >
                <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <span className="text-palette-lime font-mono text-xs">Q.</span>
                  {item.q}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pl-5">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 pt-4">
          <div className="p-8 sm:p-12 rounded-3xl border border-border bg-card space-y-5 shadow-sm">
            <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
              Shorten Your First Link in Seconds
            </h2>
            <p className="text-xs sm:text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
              No credit card required. No expiring links. No watermarks on QR codes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto gap-2 rounded-xl text-xs font-semibold shadow-xs">
                  <span>Create Free Account</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/url-shortener">
                <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-xl text-xs font-medium">
                  <span>Shorten as Guest</span>
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
