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
  Smartphone,
  Check,
  TrendingUp,
  Globe2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const howItWorks = [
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

  const features = [
    {
      icon: Link2,
      badge: "High Click-Through",
      title: "Clean, Memorable Links",
      description:
        "Replace clunky tracking parameters with short, branded links people actually trust to click. Custom aliases help your audience recognize your brand instantly.",
    },
    {
      icon: QrCode,
      badge: "Print-Ready Vector",
      title: "Lossless QR Code Studio",
      description:
        "Export sharp vector SVG and high-resolution PNG codes with error correction. Perfect for restaurant menus, packaging, banners, and business cards without watermarks.",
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

  const objections = [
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

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors selection:bg-palette-lime selection:text-black">
      <Header />

      <main className="flex-1 space-y-20 sm:space-y-28 pb-20">
        {/* HERO SECTION WITH LUXURY ARCHITECTURAL LINE PATTERNS & DEEP DARK CANVAS */}
        <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-border/80 dark:border-white/10 bg-background">
          {/* ARCHITECTURAL LINE PATTERN SYSTEM */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
            {/* Top Glowing Precision Laser Horizon Line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-palette-lime/60 dark:via-palette-lime/80 to-transparent" />

            {/* Ambient Neon Lime & Emerald Bloom Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[840px] h-[400px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-palette-lime/12 via-palette-lime/3 to-transparent blur-3xl opacity-80" />

            {/* Precision Orthogonal Grid Lines & Diagonal CAD Laser Hatching */}
            <div className="absolute inset-0 mask-radial-hero">
              <div className="absolute inset-0 bg-grid-lines" />
              <svg
                className="absolute inset-0 w-full h-full stroke-zinc-950/[0.05] dark:stroke-white/[0.08]"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern id="hero-diagonal-lines" width="96" height="96" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="96" stroke="currentColor" strokeWidth="1" strokeDasharray="6 12" />
                    <line x1="48" y1="0" x2="48" y2="96" stroke="currentColor" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#hero-diagonal-lines)" />
              </svg>
            </div>

            {/* Vertical Blueprint Framing Guide Lines (Left & Right) */}
            <div className="hidden sm:block absolute inset-y-0 left-1/2 -translate-x-[360px] md:-translate-x-[440px] lg:-translate-x-[520px] w-px bg-gradient-to-b from-transparent via-white/10 dark:via-white/15 to-transparent" />
            <div className="hidden sm:block absolute inset-y-0 left-1/2 translate-x-[360px] md:translate-x-[440px] lg:translate-x-[520px] w-px bg-gradient-to-b from-transparent via-white/10 dark:via-white/15 to-transparent" />

            {/* Precision Crosshair (+) Markers at Grid Intersections */}
            <div className="hidden sm:flex absolute top-16 left-1/2 -translate-x-1/2 w-[720px] md:w-[880px] lg:w-[1040px] justify-between text-palette-lime/40 font-mono text-[11px] select-none">
              <span>+</span>
              <span>+</span>
              <span>+</span>
            </div>
            <div className="hidden sm:flex absolute top-48 left-1/2 -translate-x-1/2 w-[720px] md:w-[880px] lg:w-[1040px] justify-between text-palette-lime/30 font-mono text-[11px] select-none">
              <span>+</span>
              <span>+</span>
              <span>+</span>
            </div>
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            {/* Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-surface-2/90 dark:bg-[#141720]/90 text-foreground border border-border/80 dark:border-white/15 shadow-xs backdrop-blur-xs">
              <span className="w-2 h-2 rounded-full bg-palette-lime shadow-[0_0_8px_rgba(167,244,50,0.85)] animate-pulse" />
              <span>Fast, Privacy-First URL Shortener & QR Studio</span>
            </div>

            {/* H1 Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[1.15]">
              Double Your Click-Through Rate with Clean, Branded Links.
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base md:text-lg text-zinc-300 dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed">
              Shorten long URLs, download crisp vector QR codes, and monitor visitor clicks in real time. 100% free with zero tracking cookies.
            </p>

            {/* Shortener Box */}
            <div className="pt-2">
              <HeroShortener />
            </div>

            {/* Trust Highlights */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs font-medium text-foreground/90 dark:text-zinc-200 font-mono">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-2/70 dark:bg-[#141720]/80 border border-border/80 dark:border-white/15 backdrop-blur-xs">
                <Zap className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>Sub-100ms Redirects</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-2/70 dark:bg-[#141720]/80 border border-border/80 dark:border-white/15 backdrop-blur-xs">
                <Lock className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>Zero Tracking Cookies</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-2/70 dark:bg-[#141720]/80 border border-border/80 dark:border-white/15 backdrop-blur-xs">
                <QrCode className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>Free Vector SVG QR</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-2/70 dark:bg-[#141720]/80 border border-border/80 dark:border-white/15 backdrop-blur-xs">
                <CheckCircle2 className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>Permanent Links</span>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFIT 1: UGLY URLS VS CLEAN TLINK */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              Higher Conversions
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              People Click Links They Trust
            </p>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              Long URLs packed with messy tracking tokens look suspicious in emails, social bios, and text messages. Clean short links build confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            {/* Cluttered Link Card */}
            <div className="p-6 rounded-2xl border border-destructive/20 bg-destructive/5 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-destructive">
                <span>Cluttered Long URL</span>
                <span>Low Click Rate</span>
              </div>
              <p className="font-mono text-xs text-muted-foreground break-all bg-background/80 p-3.5 rounded-xl border border-border">
                https://example.com/products/sale?utm_source=instagram&utm_medium=social&utm_campaign=q3_launch_promo_2026_test_final_v2
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Difficult to read, easily broken by line wraps, and suspicious to privacy-conscious visitors.
              </p>
            </div>

            {/* Clean TLink Card */}
            <div className="p-6 rounded-2xl border border-palette-lime/40 bg-surface-1 space-y-3 shadow-xs">
              <div className="flex items-center justify-between text-xs font-semibold text-palette-lime">
                <span>Clean TLink Short URL</span>
                <span>Up to 34% More Clicks</span>
              </div>
              <p className="font-mono text-base font-bold text-foreground bg-background p-3.5 rounded-xl border border-palette-lime/30 flex items-center justify-between">
                <span>https://tlink.bond/sale</span>
                <Check className="h-4 w-4 text-palette-lime shrink-0" />
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Clean, memorable, and instant to share across social posts, packaging, print, and messages.
              </p>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS (3 SIMPLE STEPS) */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              Quick Setup
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              How It Works in 3 Easy Steps
            </p>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              Get clean, branded links ready to share in less than 30 seconds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {howItWorks.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl border border-border bg-card space-y-3 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-surface-2 text-foreground flex items-center justify-center border border-border">
                      <Icon className="w-5 h-5 text-palette-lime" />
                    </div>
                    <span className="font-mono text-2xl font-black text-muted-foreground/30">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4 CORE VALUE FEATURES */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              Essential Tools
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Everything You Need to Share and Track
            </p>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              Built for speed, privacy compliance, and everyday reliability with no hidden fees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="p-6 rounded-2xl border border-border bg-card space-y-3 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-surface-2 text-foreground flex items-center justify-center border border-border">
                      <Icon className="w-5 h-5 text-palette-lime" />
                    </div>
                    <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-surface-2 text-muted-foreground border border-border">
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROOF NEXT TO CLAIM: REAL-TIME TELEMETRY CARD */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-10 rounded-3xl border border-border bg-card space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-5">
              <div>
                <span className="text-[11px] font-mono font-semibold uppercase text-palette-lime">
                  Zero-Cookie Telemetry
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mt-1">
                  Actionable Click Data Without Privacy Compromises
                </h3>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-surface-2 border border-border text-muted-foreground shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Live Event Stream</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="p-4 rounded-xl bg-surface-1 border border-border space-y-1">
                <span className="text-xs font-mono text-muted-foreground">Total Clicks</span>
                <p className="text-2xl font-black text-foreground font-mono">14,892</p>
                <span className="text-[11px] text-palette-lime font-mono">Real-time edge counts</span>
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
            {objections.map((item, idx) => (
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

        {/* FINAL CALL TO ACTION (VERB + OUTCOME) */}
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
