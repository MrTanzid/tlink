import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ToolPageJsonLd } from "@/components/seo/json-ld";
import { Layers, ArrowRight, Sparkles, Palette, BarChart3, ShieldCheck, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Free Link-in-Bio Builder & Customizable Bio Pages | TLink",
  description:
    "Create a fast, mobile-first link-in-bio page for Instagram, TikTok, YouTube, and X with custom themes, zero watermarks, and free click analytics.",
  keywords: [
    "free link in bio tool",
    "free linktree alternative",
    "customizable bio link page free",
    "link in bio builder",
    "instagram bio link page free",
    "TLink bio",
  ],
  alternates: {
    canonical: "/link-in-bio",
  },
};

const THEMES = [
  { name: "Obsidian Dark", bg: "bg-zinc-950 border-zinc-800", pill: "bg-palette-lime text-black", desc: "High-contrast neon lime accent for creators & developers." },
  { name: "Midnight Blue", bg: "bg-slate-950 border-slate-800", pill: "bg-sky-400 text-slate-950", desc: "Clean slate canvas suited for SaaS founders & newsletters." },
  { name: "Emerald Studio", bg: "bg-emerald-950/60 border-emerald-800/50", pill: "bg-emerald-400 text-emerald-950", desc: "Fresh studio palette for ecommerce shops & educators." },
  { name: "Minimal Mono", bg: "bg-neutral-900 border-neutral-700", pill: "bg-white text-black", desc: "Distraction-free editorial card layout for portfolios." },
];

export default function LinkInBioPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <ToolPageJsonLd
        name="TLink Free Link-in-Bio Builder"
        description="Build fast, customizable mobile link-in-bio landing pages with custom themes, social icons, and zero monthly fees."
        path="/link-in-bio"
        featureList={[
          "Custom Handle at tlink.bond/bio/yourname",
          "Four Built-in Themes (Obsidian, Midnight, Emerald, Minimal)",
          "Unlimited Custom Links & Highlighted CTA Cards",
          "Social Profile Links (YouTube, Instagram, X, GitHub, LinkedIn)",
          "Zero Monthly Fees or Watermarks",
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Link-in-Bio Builder", path: "/link-in-bio" },
        ]}
      />
      <Header />

      <main id="main-content" className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full space-y-16">
        <section className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-palette-lime/10 border border-palette-lime/25 text-palette-lime text-xs font-mono font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>100% Free Linktree Alternative</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground leading-[1.1]">
            Free Link-in-Bio Pages Built for Speed &amp; Creators
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Share all your videos, storefronts, newsletters, and social channels from one clean <code className="px-1.5 py-0.5 rounded bg-surface-2 font-mono text-foreground">tlink.bond/bio/handle</code> page — with custom themes and zero paid tiers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/signup">
              <Button size="lg" className="gap-2 rounded-xl text-xs font-semibold bg-palette-lime text-black hover:brightness-105">
                <span>Claim Your Bio Handle</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard/bio">
              <Button variant="outline" size="lg" className="rounded-xl text-xs font-medium">
                Open Bio Studio
              </Button>
            </Link>
          </div>
        </section>

        <section className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              Four Responsive Mobile Themes Included Free
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Switch palettes anytime inside your TLink Bio Dashboard with instant live preview.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {THEMES.map((theme) => (
              <div key={theme.name} className={`p-5 rounded-2xl border ${theme.bg} space-y-4`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center font-mono font-bold text-xs text-white">
                    TL
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{theme.name}</p>
                    <p className="text-xs font-mono text-white/60">@creator</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className={`w-full py-2 px-3 rounded-xl text-center text-xs font-bold ${theme.pill}`}>
                    Featured Launch Link
                  </div>
                  <div className="w-full py-2 px-3 rounded-xl text-center text-xs font-medium bg-white/5 border border-white/10 text-white/80">
                    YouTube Channel
                  </div>
                </div>
                <p className="text-xs text-white/75 leading-relaxed">{theme.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Palette, title: "Highlight Priority Links", desc: "Spotlight your newest drop, store, or newsletter while keeping secondary social profiles organized." },
            { icon: Smartphone, title: "Instant Mobile Load", desc: "Server-rendered Next.js pages open instantaneously inside Instagram, TikTok, and YouTube in-app browsers." },
            { icon: BarChart3, title: "Pair With Tracked Short Links", desc: "Drop TLink short URLs inside your bio cards to measure city-level clicks and pair with our App Store Smart Links." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="p-6 rounded-2xl border border-border bg-card space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-surface-2 border border-border text-palette-lime flex items-center justify-center">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-sm text-foreground">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </section>

        <section className="p-8 rounded-2xl border border-border bg-surface-1 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono text-palette-lime font-semibold">
              <ShieldCheck className="h-4 w-4" />
              <span>Pair With QR &amp; Smart Links</span>
            </div>
            <h2 className="text-xl font-bold text-foreground">Turn Your Bio Link Into a Print-Ready Vector QR Code</h2>
            <p className="text-xs text-muted-foreground max-w-xl">
              Generate a matching SVG QR code for event badges, packaging, or YouTube end-screens using our <Link href="/qr-code-generator" className="text-palette-lime underline">Vector QR Studio</Link>.
            </p>
          </div>
          <Link href="/signup" className="shrink-0">
            <Button className="gap-2 rounded-xl text-xs font-semibold bg-palette-lime text-black hover:brightness-105">
              <span>Start Free</span>
              <Layers className="h-4 w-4" />
            </Button>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
