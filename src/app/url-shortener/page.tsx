import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroShortener } from "@/components/links/hero-shortener";
import { ToolPageJsonLd } from "@/components/seo/json-ld";
import {
  Link2,
  ShieldCheck,
  Zap,
  Sparkles,
  QrCode,
  Globe2,
  BarChart3,
  Layers,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Free URL Shortener with Real-Time City Analytics | TLink",
  description:
    "Shorten URLs with custom aliases, detect visitor country and city in real time without redirect cookies, and export lossless vector SVG QR codes. 100% free.",
  keywords: [
    "free URL shortener with analytics",
    "URL shortener",
    "free link shortener",
    "custom url shortener",
    "detect visitor country",
    "detect visitor city analytics",
    "free bitly alternative",
    "short link analytics",
    "TLink",
  ],
  alternates: {
    canonical: "/url-shortener",
  },
};

export default function UrlShortenerPage() {
  const shortenerFaqs = [
    {
      q: "How do I shorten a long link on TLink?",
      a: "Simply paste your long destination address into the input box above, optionally specify a custom memorable alias (e.g. tlink.bond/launch), and click 'Shorten Link'. Your short URL and a downloadable vector QR code are generated in under a second.",
    },
    {
      q: "Can I detect visitor country and city from my link clicks?",
      a: "Yes. Every short link created on TLink tracks real-time click volume, top visitor countries, and metropolitan cities using stateless edge headers. You can monitor your geographic audience live without installing tracking scripts or cookies.",
    },
    {
      q: "Is TLink completely free with no link caps?",
      a: "Yes. While legacy shorteners restrict free accounts to 10 links per month, TLink provides unlimited short links, real-time analytics, and vector QR codes with zero subscription paywalls and no credit card required.",
    },
    {
      q: "Do TLink shortened URLs expire?",
      a: "No. Short links created on TLink are permanent by default and will continue redirecting visitors indefinitely unless you choose to delete them in your dashboard.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <ToolPageJsonLd
        name="TLink Free URL Shortener with City Analytics"
        description="Shorten URLs with custom aliases, detect visitor country and city in real time via stateless edge headers, and download vector SVG QR codes."
        path="/url-shortener"
        featureList={[
          "Unlimited Permanent Short Links",
          "Real-Time City & Country Click Analytics",
          "Custom Branded Aliases",
          "HTTP 307 Method-Preserving Redirects",
          "Included Vector SVG QR Code",
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Free URL Shortener", path: "/url-shortener" },
        ]}
      />
      <Header />

      <main id="main-content" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-16">
        {/* Hero Section */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-2 border border-border text-palette-lime text-xs font-mono font-semibold">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Fast, Secure &amp; 100% Free</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Free URL Shortener &amp; Smart Link Generator
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Transform long, cluttered URLs into clean, high-speed short links with custom aliases, instant vector QR codes, and precise city-level click telemetry.
          </p>
        </div>

        {/* Shortener Tool Box */}
        <div className="max-w-3xl mx-auto">
          <HeroShortener />
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="p-6 rounded-2xl border border-border bg-card space-y-2.5">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-2 border border-border text-palette-lime">
              <Zap className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-bold text-foreground text-base">Instant Edge Redirection</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Stateless global edge routing executing sub-45ms redirects with zero intermediate banners and zero mobile delay.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-card space-y-2.5">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-2 border border-border text-palette-lime">
              <Globe2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-bold text-foreground text-base">Detect Visitor Country &amp; City</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Measure click distribution by country and city in real time without dropping intrusive tracking cookies.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-card space-y-2.5">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-2 border border-border text-palette-lime">
              <QrCode className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-bold text-foreground text-base">Free Vector SVG QR Codes</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Download lossless vector SVG and high-resolution PNG QR codes ready for packaging, flyers, and merchandise.
            </p>
          </div>
        </div>

        {/* How It Works Section */}
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              Step-by-Step
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              How to Shorten a URL in 3 Simple Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-border bg-card space-y-3">
              <span className="text-xs font-mono font-bold text-palette-lime bg-palette-lime/10 px-2.5 py-1 rounded-md inline-block">
                Step 01
              </span>
              <h4 className="font-bold text-foreground text-sm">Paste Destination Link</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Enter any long web address: social posts, store products, campaign URLs, or affiliate links.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card space-y-3">
              <span className="text-xs font-mono font-bold text-palette-lime bg-palette-lime/10 px-2.5 py-1 rounded-md inline-block">
                Step 02
              </span>
              <h4 className="font-bold text-foreground text-sm">Add Custom Alias</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Pick a memorable brand slug like tlink.bond/launch to boost recognition and click confidence.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card space-y-3">
              <span className="text-xs font-mono font-bold text-palette-lime bg-palette-lime/10 px-2.5 py-1 rounded-md inline-block">
                Step 03
              </span>
              <h4 className="font-bold text-foreground text-sm">Share & Track Clicks</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Distribute your link anywhere. Monitor click volume, top countries, and devices update live.
              </p>
            </div>
          </div>
        </div>

        {/* Comparison Table Section */}
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              Unbiased Comparison
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Why TLink Outperforms Legacy Shorteners
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-xs">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
                <tr>
                  <th className="px-5 py-3.5">Capability</th>
                  <th className="px-5 py-3.5 text-palette-lime font-bold">TLink (Free)</th>
                  <th className="px-5 py-3.5">Bitly (Free)</th>
                  <th className="px-5 py-3.5">TinyURL (Free)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-foreground">
                <tr className="hover:bg-muted/20">
                  <td className="px-5 py-3 font-semibold">Monthly Short Links</td>
                  <td className="px-5 py-3 font-bold text-palette-lime">Unlimited</td>
                  <td className="px-5 py-3 text-muted-foreground">10 links / month</td>
                  <td className="px-5 py-3 text-muted-foreground">Unlimited (no stats)</td>
                </tr>
                <tr className="hover:bg-muted/20">
                  <td className="px-5 py-3 font-semibold">Detect Visitor Country</td>
                  <td className="px-5 py-3 font-bold text-palette-lime">Yes (Real-time)</td>
                  <td className="px-5 py-3 text-muted-foreground">Country only ($35/mo)</td>
                  <td className="px-5 py-3 text-muted-foreground">Paid tier only</td>
                </tr>
                <tr className="hover:bg-muted/20">
                  <td className="px-5 py-3 font-semibold">Detect Visitor City</td>
                  <td className="px-5 py-3 font-bold text-palette-lime">Yes (Exact metros)</td>
                  <td className="px-5 py-3 text-muted-foreground">Not included</td>
                  <td className="px-5 py-3 text-muted-foreground">Not included</td>
                </tr>
                <tr className="hover:bg-muted/20">
                  <td className="px-5 py-3 font-semibold">Vector SVG QR Codes</td>
                  <td className="px-5 py-3 font-bold text-palette-lime">Yes (Unwatermarked)</td>
                  <td className="px-5 py-3 text-muted-foreground">PNG only ($35/mo for SVG)</td>
                  <td className="px-5 py-3 text-muted-foreground">Basic PNG only</td>
                </tr>
                <tr className="hover:bg-muted/20">
                  <td className="px-5 py-3 font-semibold">Cookie-Free Telemetry</td>
                  <td className="px-5 py-3 font-bold text-palette-lime">Yes (100% GDPR Safe)</td>
                  <td className="px-5 py-3 text-muted-foreground">No (Tracking cookies)</td>
                  <td className="px-5 py-3 text-muted-foreground">No</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              Frequently Asked Questions
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Questions About URL Shortening
            </p>
          </div>

          <div className="space-y-3">
            {shortenerFaqs.map((faq, idx) => (
              <div key={idx} className="p-5 rounded-2xl border border-border bg-card space-y-2">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <span className="text-palette-lime font-mono text-xs">Q.</span>
                  {faq.q}
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pl-5">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-2xl border border-border bg-card text-center space-y-5">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Ready to Shorten and Track Your Links?
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
            Join thousands of marketers, developers, and creators using TLink for fast, privacy-first link routing.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/signup">
              <Button size="lg" className="w-full sm:w-auto gap-2 font-semibold">
                <span>Create Free Account</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-xl text-xs font-medium">
                <span>Sign In</span>
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
