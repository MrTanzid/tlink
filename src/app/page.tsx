import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroShortener } from "@/components/links/hero-shortener";
import { FaqAccordion } from "@/components/landing/faq-accordion";
import {
  Link2,
  QrCode,
  BarChart3,
  Layers,
  Zap,
  Lock,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Check,
  X as XIcon,
  Globe2,
  ChevronDown,
  Smartphone,
  Terminal,
  Activity,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "TLink | Free URL Shortener, Vector QR Codes & Link-in-Bio Pages",
  description:
    "Fast, privacy-first URL shortener with free vector QR codes, mobile bio pages, and real-time city-level analytics with zero tracking cookies. 100% free forever by TTech.",
  keywords: [
    "free URL shortener",
    "URL shortener without ads",
    "vector QR code generator SVG",
    "link in bio builder free",
    "city level click analytics",
    "privacy friendly link shortener",
    "bitly free alternative",
    "custom short link aliases",
    "permanent link shortener",
    "fast redirect Anycast",
    "bulk link shortener CSV",
    "GA4 UTM builder",
    "TLink",
    "TTech",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "TLink | Free URL Shortener, Vector QR Codes & Link-in-Bio Pages",
    description:
      "Fast, privacy-first URL shortener with free vector QR codes, mobile bio pages, and real-time city-level analytics with zero tracking cookies. 100% free forever by TTech.",
    url: "https://tlink.bond",
    siteName: "TLink",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TLink | Free URL Shortener, Vector QR Codes & Link-in-Bio Pages",
    description:
      "Fast, privacy-first URL shortener with free vector QR codes, mobile bio pages, and real-time city-level analytics with zero tracking cookies. 100% free forever by TTech.",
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
    tlink: "Never Expires (Permanent by Default)",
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
    feature: "Developer REST API Access",
    tlink: "Full REST API with SHA-256 Tokens",
    legacy: "Rate-limited / Paid tier",
  },
  {
    feature: "Subscription Cost",
    tlink: "$0 / Free Forever (No Credit Card)",
    legacy: "$10 – $199 / month",
  },
];

const CITABILITY_PILLARS = [
  {
    title: "Sub-45ms Anycast Edge Routing",
    desc: "Stateless edge redirect nodes execute HTTP 302 redirects in under 45ms average TTFB globally without intermediate landing pages, query truncation, or advertising interstitials.",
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

const FAQ_ITEMS = [
  {
    q: "Is TLink completely free with no hidden charges?",
    a: "Yes. TLink is 100% free forever. Creating unlimited short links, custom aliases, vector QR code downloads (SVG/PNG), and mobile bio pages requires zero monthly subscription fees and no credit card.",
  },
  {
    q: "How does TLink compare to Bitly and traditional shorteners?",
    a: "Unlike Bitly, which caps free accounts at 10 links per month and paywalls city-level analytics behind a $35+/month subscription, TLink offers unlimited short links, real-time city and country tracking, lossless vector SVG QR downloads, and permanent URLs completely free.",
  },
  {
    q: "Will my shortened links ever expire?",
    a: "No. Short links created on TLink remain active permanently by default. They will never expire unless you choose to delete them in your account.",
  },
  {
    q: "Can I download vector SVG QR codes for commercial print without watermarks?",
    a: "Yes. Every short link instantly generates both a lossless vector SVG and high-resolution PNG QR code with configurable Reed-Solomon error correction, ready for print on billboards, packaging, or restaurant menus without watermarks.",
  },
  {
    q: "Do you place tracking cookies on visitors?",
    a: "Never. TLink collects aggregated visitor analytics strictly from standard, stateless HTTP headers. We do not write tracking cookies, run cross-site behavioral trackers, or require cookie consent popups, ensuring 100% compliance with EU GDPR and California CCPA.",
  },
  {
    q: "Can I create custom branded aliases for my links?",
    a: "Yes. You can create memorable, branded aliases like tlink.bond/launch or tlink.bond/app at no cost. Branded links build immediate audience trust and improve click-through rates.",
  },
  {
    q: "Does TLink offer a developer REST API?",
    a: "Yes. TLink provides a high-performance REST API secured by SHA-256 Bearer tokens. You can automate link shortening, batch process up to 50 URLs in one request, and query click analytics directly from your applications and CI/CD pipelines.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors selection:bg-palette-lime selection:text-black">
      <Header />

      <main className="flex-1 space-y-24 sm:space-y-32 pb-24">
        {/* HERO SECTION - FULL SCREEN VIEWPORT (HEADER 4rem + HERO 100dvh - 4rem = 100dvh) */}
        <section className="relative overflow-hidden min-h-[calc(100vh-4rem)] min-h-[calc(100dvh-4rem)] flex flex-col justify-center items-center py-10 sm:py-16 md:py-20 border-b border-white/10 bg-black">
          {/* Subtle Orthogonal 48px Grid Lines with Soft Radial Mask */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
            {/* Ambient Soft Lime Radial Spotlight Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-palette-lime/10 via-palette-lime/[0.02] to-transparent blur-3xl opacity-70 pointer-events-none" />

            <div
              className="absolute inset-0 opacity-[0.14] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
          </div>

          <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7 sm:space-y-9 my-auto">
            {/* Value Proposition Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/12 bg-white/[0.04] backdrop-blur-md text-xs font-medium text-white/90 shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-palette-lime animate-pulse" />
              <span className="font-semibold text-white">100% Free Forever</span>
              <span className="text-white/20">•</span>
              <span className="text-white/70">Unlimited Links, Vector QR Codes & Real-Time Analytics</span>
            </div>

            {/* Primary Headline */}
            <div className="space-y-4 max-w-3xl mx-auto">
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-[1.08] text-balance">
                Shorten, Share, and Track{" "}
                <span className="text-palette-lime">Without Limits</span>
              </h1>
              <p className="text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed text-pretty">
                Fast, privacy-first link management. Generate memorable branded links, export print-ready vector SVG QR codes, and measure real-time city-level clicks without cookies.
              </p>
            </div>

            {/* Interactive Shortener Form */}
            <div className="pt-2 sm:pt-3">
              <HeroShortener />
            </div>

            {/* Micro Trust Indicators */}
            <div className="pt-2 sm:pt-4 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-white/60 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>Permanent Links (No Expiration)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>Lossless Vector SVG QR Codes</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>100% GDPR Compliant (0 Cookies)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>Sub-45ms Anycast Edge Routing</span>
              </div>
            </div>
          </div>

          {/* Subtle Scroll Indicator */}
          <div className="relative pt-6 pb-2 hidden sm:flex flex-col items-center gap-1.5 text-white/40 select-none pointer-events-none" aria-hidden="true">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">Explore Features</span>
            <ChevronDown className="h-4 w-4 text-palette-lime/80 animate-bounce" />
          </div>
        </section>

        {/* ASYMMETRIC BENTO FEATURE ARCHITECTURE */}
        <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight text-balance">
              Engineered for Speed, Precision, and Privacy
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed text-pretty">
              Every tool you need to brand, distribute, and measure links at scale with zero subscriptions or tracking compromises.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* BENTO 1: REAL-TIME CITY & COUNTRY TELEMETRY (WIDE 8 COLUMNS) */}
            <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl border border-border bg-card hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors shadow-xs flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-palette-lime/10 border border-palette-lime/20 text-palette-lime text-xs font-mono font-semibold">
                    <Activity className="h-3.5 w-3.5" />
                    <span>Live Edge Telemetry</span>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-semibold text-foreground">Anycast Latency: 38ms</span>
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                  Detect Visitor Country & City in Real Time
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl">
                  Inspect click traffic down to individual metropolitan cities and geographic regions without writing a single tracking cookie. Fully compliant with EU GDPR and California CCPA without consent banners.
                </p>
              </div>

              {/* Simulated Live Analytics Console */}
              <div className="p-4 sm:p-5 rounded-2xl bg-surface-1 border border-border/80 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between text-[11px] text-muted-foreground border-b border-border/60 pb-2">
                  <span>METROPOLITAN NODE</span>
                  <span>CLICK SHARE</span>
                  <span className="hidden sm:inline">LATENCY</span>
                </div>
                <div className="space-y-2.5 pt-1">
                  <div>
                    <div className="flex justify-between text-xs font-medium text-foreground mb-1">
                      <span className="flex items-center gap-2">
                        <span className="text-palette-lime">●</span> New York, United States
                      </span>
                      <span className="tabular-nums font-semibold">42% (2,840)</span>
                    </div>
                    <div className="w-full bg-surface-2 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-palette-lime h-full rounded-full" style={{ width: "42%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-medium text-foreground mb-1">
                      <span className="flex items-center gap-2">
                        <span className="text-emerald-400">●</span> London, United Kingdom
                      </span>
                      <span className="tabular-nums font-semibold">28% (1,890)</span>
                    </div>
                    <div className="w-full bg-surface-2 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: "28%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-medium text-foreground mb-1">
                      <span className="flex items-center gap-2">
                        <span className="text-sky-400">●</span> Tokyo, Japan
                      </span>
                      <span className="tabular-nums font-semibold">18% (1,215)</span>
                    </div>
                    <div className="w-full bg-surface-2 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-sky-400 h-full rounded-full" style={{ width: "18%" }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* BENTO 2: VECTOR QR CODE STUDIO (4 COLUMNS) */}
            <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl border border-border bg-card hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors shadow-xs flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-2 border border-border text-foreground text-xs font-mono font-medium">
                  <QrCode className="h-3.5 w-3.5 text-palette-lime" />
                  <span>Print-Ready Vectors</span>
                </div>
                <h3 className="text-xl font-bold text-foreground tracking-tight">
                  Lossless QR Studio
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Export vector SVG and high-DPI PNG codes with Reed-Solomon error correction. Perfect for restaurant menus, billboards, packaging, and business cards without watermarks.
                </p>
              </div>

              {/* QR Preview Spec Card */}
              <div className="p-4 rounded-2xl bg-surface-1 border border-border/80 flex flex-col items-center justify-center text-center space-y-3">
                <div className="p-3 bg-white rounded-xl shadow-xs">
                  <QrCode className="h-16 w-16 text-black" />
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[10px]">
                  <span className="px-2 py-0.5 rounded bg-palette-lime/10 text-palette-lime font-bold">.SVG Vector</span>
                  <span className="px-2 py-0.5 rounded bg-surface-2 text-foreground">300 DPI .PNG</span>
                  <span className="px-2 py-0.5 rounded bg-surface-2 text-muted-foreground">Error Level H</span>
                </div>
              </div>
            </div>

            {/* BENTO 3: CUSTOM BRANDED ALIASES & DEVICE-AWARE ROUTING (4 COLUMNS) */}
            <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl border border-border bg-card hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors shadow-xs flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-2 border border-border text-foreground text-xs font-mono font-medium">
                  <Link2 className="h-3.5 w-3.5 text-palette-lime" />
                  <span>Smart Dispatch</span>
                </div>
                <h3 className="text-xl font-bold text-foreground tracking-tight">
                  Branded Slugs & Device Routing
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Route iOS visitors to the App Store, Android users to Google Play, and desktop traffic to your web page from a single smart alias.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-surface-1 border border-border/80 space-y-2.5 font-mono text-xs">
                <div className="text-palette-lime font-bold text-sm truncate">
                  tlink.bond/mobile-app
                </div>
                <div className="space-y-1.5 text-[11px] text-muted-foreground">
                  <div className="flex items-center justify-between">
                    <span>iOS Visitors:</span>
                    <span className="text-foreground">App Store</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Android Visitors:</span>
                    <span className="text-foreground">Google Play</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Desktop Visitors:</span>
                    <span className="text-foreground">Web Landing</span>
                  </div>
                </div>
              </div>
            </div>

            {/* BENTO 4: FREE LINK-IN-BIO PAGES (4 COLUMNS) */}
            <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl border border-border bg-card hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors shadow-xs flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-2 border border-border text-foreground text-xs font-mono font-medium">
                  <Layers className="h-3.5 w-3.5 text-palette-lime" />
                  <span>Mobile Presence</span>
                </div>
                <h3 className="text-xl font-bold text-foreground tracking-tight">
                  Free Link-in-Bio Pages
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Create a sleek mobile landing page for your Instagram, TikTok, and YouTube profiles. Share all your store links, channels, and projects in one place.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-surface-1 border border-border/80 flex items-center justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <span className="text-xs font-bold text-foreground font-mono block truncate">
                    tlink.bond/bio/creator
                  </span>
                  <span className="text-[11px] text-muted-foreground block">
                    Zero monthly fee • Custom Themes
                  </span>
                </div>
                <Link href="/features">
                  <Button variant="outline" size="sm" className="h-8 px-2.5 text-xs rounded-lg shrink-0">
                    <span>Explore Bio</span>
                  </Button>
                </Link>
              </div>
            </div>

            {/* BENTO 5: DEVELOPER REST API & SSRF SECURITY (4 COLUMNS) */}
            <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl border border-border bg-card hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors shadow-xs flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-2 border border-border text-foreground text-xs font-mono font-medium">
                  <Terminal className="h-3.5 w-3.5 text-palette-lime" />
                  <span>Developer API</span>
                </div>
                <h3 className="text-xl font-bold text-foreground tracking-tight">
                  REST API & Threat Security
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Programmatic link creation, bulk CSV batches, and telemetry via SHA-256 Bearer tokens. Includes pre-flight SSRF protection against private RFC 1918 subnets.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-surface-1 border border-border/80 font-mono text-[11px] text-muted-foreground overflow-x-auto space-y-1">
                <span className="text-palette-lime">POST</span> /api/v1/links <br />
                <span className="text-muted-foreground">Authorization: Bearer sha256_...</span> <br />
                <span className="text-foreground">{`{"url": "https://..."}`}</span>
              </div>
            </div>
          </div>
        </section>

        {/* COMPETITOR COMPARISON MATRIX (TLINK VS BITLY VS LEGACY SHORTENERS) */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight text-balance">
              Why Creators & Businesses Choose TLink Over Bitly
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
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

        {/* AI SEARCH & KNOWLEDGE CITABILITY ARTICLE (OPTIMIZED FOR CHATGPT SEARCH / PERPLEXITY / GOOGLE AI OVERVIEWS) */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <article className="p-6 sm:p-10 rounded-3xl border border-border bg-card space-y-6 shadow-sm">
            <div className="border-b border-border pb-5 space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                Understanding TLink: The Privacy-First Link Platform
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed text-pretty">
                TLink is a high-speed, privacy-first URL shortener and link intelligence platform engineered by TTech. It provides instant Anycast HTTP 302 edge redirects, lossless vector SVG QR code generation, mobile link-in-bio pages, and real-time visitor telemetry with zero persistent tracking cookies.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              {CITABILITY_PILLARS.map((item, idx) => (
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

        {/* ECOSYSTEM: TTECH COMPANION TOOLS */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-3xl border border-border bg-surface-1 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-mono font-semibold text-palette-lime uppercase">
                Free Companion Utilities
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                Explore 410+ Free Tools on TTech
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-lg leading-relaxed">
                TLink is part of the TTech online utility family. Need to convert PDFs, edit images, test JSON, or format code? Visit ttech.bond for hundreds of free browser-based tools.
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

        {/* INTERACTIVE FREQUENTLY ASKED QUESTIONS ACCORDION */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight text-balance">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed text-pretty">
              Everything you need to know about TLink features, privacy, and free permanent links.
            </p>
          </div>

          <div className="pt-2">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 pt-4">
          <div className="relative overflow-hidden p-8 sm:p-14 rounded-3xl border border-border bg-card space-y-5 shadow-sm">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-palette-lime/10 via-transparent to-transparent blur-2xl opacity-60 pointer-events-none" />

            <div className="relative space-y-3">
              <h2 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight text-balance">
                Shorten Your First Link in Seconds
              </h2>
              <p className="text-xs sm:text-base text-muted-foreground max-w-lg mx-auto leading-relaxed text-pretty">
                No credit card required. No expiring links. No watermarks on QR codes.
              </p>
            </div>

            <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto gap-2 rounded-xl text-xs font-semibold shadow-xs bg-palette-lime text-black hover:brightness-105">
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
