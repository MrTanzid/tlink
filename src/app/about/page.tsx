import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Link2,
  Shield,
  Heart,
  Cpu,
  Lock,
  Globe2,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Sparkles,
  QrCode,
  Layers,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About TLink | Simple, Privacy-First Link Management",
  description:
    "Learn about TLink (https://tlink.bond), our mission to simplify URL management without paywalls or tracking cookies, and our relationship with the TTech tools network.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 w-full space-y-16">
        {/* Header Banner */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-surface-2 text-foreground border border-border shadow-xs">
            <span className="w-2 h-2 rounded-full bg-palette-lime animate-pulse" />
            <span>Our Mission & Story</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.15]">
            Better Links for Everyone, <br className="hidden sm:inline" />
            Without the Paywalls.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            TLink was created with a straightforward goal: give creators, businesses, and developers modern link shortening, custom QR codes, and bio profiles without subscription traps, slow redirects, or invasive tracking cookies.
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-border bg-card space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-palette-lime/10 text-palette-lime flex items-center justify-center border border-palette-lime/25">
              <Lock className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-foreground text-sm">Privacy by Default</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              We never install persistent tracking cookies, track visitors across websites, or sell user telemetry. All stats are aggregated and fully GDPR and CCPA compliant.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-card space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center border border-blue-500/20">
              <Cpu className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-foreground text-sm">Fast Global Edge Routing</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Every short link resolves at edge nodes worldwide in under 100 milliseconds, preserving query parameters and search engine signals without intermediary delays.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-card space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20">
              <Heart className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-foreground text-sm">100% Free & Transparent</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              No surprise \$35/month invoices, no watermarked QR codes, and no arbitrary click expiration limits. Basic marketing tools belong to everyone.
            </p>
          </div>
        </div>

        {/* Story & Narrative */}
        <article className="rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-xs space-y-8 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-foreground">Why We Built TLink</h2>
            <p>
              For years, legacy URL shorteners have followed a familiar trajectory: they start simple, build a loyal audience, and then abruptly hide basic features (such as custom link names, high-resolution QR codes, and click charts) behind aggressive \$35 to \$300 per month subscriptions. Even worse, many shorteners monetize traffic by injecting tracking scripts and third-party advertising cookies into redirect chains.
            </p>
            <p>
              We believed there was a better way. In late 2026, we launched <strong>TLink</strong> (<span className="font-mono text-foreground font-semibold">https://tlink.bond</span>) to give individuals, independent creators, small businesses, and engineering teams a fast, honest alternative.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-border">
            <h2 className="text-lg font-bold text-foreground">The TTech Ecosystem Connection</h2>
            <p>
              TLink is proud to be part of the{" "}
              <a href="https://ttech.bond" target="_blank" rel="noreferrer" className="text-foreground hover:underline font-semibold inline-flex items-center gap-1">
                TTech suite of free online utilities <ExternalLink className="w-3.5 h-3.5" />
              </a>
              . TTech hosts more than 410+ free, client-side browser tools, from PDF mergers and image compressors to JSON validators, calculators, and developer helpers.
            </p>
            <p>
              By sharing infrastructure and engineering resources with TTech, we are able to sustain TLink without needing to bombard our users with intrusive advertisements or subscriptions.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-border">
            <h2 className="text-lg font-bold text-foreground">Safety, Ethics & Threat Prevention</h2>
            <p>
              Because open shorteners can be abused by bad actors, TLink maintains an active security architecture. We enforce real-time URL sanitization, block malicious loopback probes (SSRF defense), evaluate phishing heuristics, and promptly disable violating links reported by our community.
            </p>
            <p>
              Our automated destination monitor (Autopilot) also helps link creators by detecting broken 404 dead ends before marketing campaigns go stale.
            </p>
          </section>
        </article>

        {/* Community & Contact */}
        <div className="p-8 rounded-3xl border border-border bg-gradient-to-r from-surface-1 to-card flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-xl font-bold text-foreground">Have Questions or Suggestions?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              We love hearing from our community. Email us at <span className="font-mono font-semibold text-foreground">support@tlink.bond</span>.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link href="/contact">
              <Button size="lg" className="rounded-xl text-xs font-semibold gap-2 shadow-xs">
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="https://ttech.bond" target="_blank" rel="noreferrer">
              <Button variant="outline" size="lg" className="rounded-xl text-xs font-medium gap-1.5">
                <span>Explore TTech</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
