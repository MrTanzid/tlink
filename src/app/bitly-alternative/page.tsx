import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroShortener } from "@/components/links/hero-shortener";
import { ToolPageJsonLd } from "@/components/seo/json-ld";
import { Check, X as XIcon, ArrowRight, Scale, ShieldCheck, Zap, QrCode, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Free Bitly Alternative (Unlimited Links, City Analytics & Vector QR) | TLink",
  description:
    "Looking for a free Bitly alternative without 10-link monthly limits? TLink offers unlimited permanent short links, city-level analytics, and vector SVG QR codes for $0.",
  keywords: [
    "free bitly alternative",
    "bitly alternative unlimited links",
    "best free bitly alternative 2026",
    "url shortener better than bitly",
    "free url shortener without link limit",
    "TLink vs Bitly",
  ],
  alternates: {
    canonical: "/bitly-alternative",
  },
};

const MATRIX = [
  { cap: "Free Monthly Short Links", tlink: "Unlimited", bitly: "10 links / month", tinyurl: "Unlimited (no analytics)" },
  { cap: "Vector SVG QR Codes", tlink: "Included Free (No Watermark)", bitly: "$35/mo+ Core Plan", tinyurl: "Basic PNG only" },
  { cap: "Real-Time City & Country Analytics", tlink: "Included Free (City + Country)", bitly: "$35/mo+ (Country only on Starter)", tinyurl: "Paid upgrade required" },
  { cap: "Redirect Speed & Interstitials", tlink: "Instant HTTP 307 (0 Ads/Banners)", bitly: "Occasional preview / upgrade prompts", tinyurl: "Interstitial ads on some tiers" },
  { cap: "Device OS & Geo Routing", tlink: "Included Free", bitly: "Enterprise / Paid tiers", tinyurl: "Paid tiers" },
  { cap: "50/50 A/B Split Testing", tlink: "Included Free", bitly: "Not in Free Plan", tinyurl: "Not included" },
  { cap: "Redirect Tracking Cookies", tlink: "0 Cookies on Redirects (GDPR Safe)", bitly: "Uses tracking cookies", tinyurl: "Uses tracking cookies" },
  { cap: "Monthly Subscription Cost", tlink: "$0 Forever (No Credit Card)", bitly: "$10 – $199 / month", tinyurl: "$9.99+ / month" },
];

export default function BitlyAlternativePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <ToolPageJsonLd
        name="TLink — Free Bitly Alternative"
        description="Free Bitly alternative with unlimited permanent short links, real-time city click analytics, vector SVG QR codes, and zero redirect cookies."
        path="/bitly-alternative"
        featureList={[
          "Unlimited Short Links vs 10/month Cap",
          "Free City & Country Redirect Telemetry",
          "Free Lossless Vector SVG QR Codes",
          "Device OS & Geo-Targeted Routing",
          "Zero Redirect Interstitials or Cookies",
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Free Bitly Alternative", path: "/bitly-alternative" },
        ]}
      />
      <Header />

      <main id="main-content" className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full space-y-16">
        <section className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-palette-lime/10 border border-palette-lime/25 text-palette-lime text-xs font-mono font-semibold">
            <Scale className="h-3.5 w-3.5" />
            <span>Save $420+/year vs. Legacy Subscriptions</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground leading-[1.1]">
            The Free Bitly Alternative With Unlimited Links &amp; City Analytics
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Bitly caps free users at 10 links per month and paywalls SVG QR codes and city analytics behind $35+/month plans. TLink gives creators, marketers, and developers unlimited permanent links for $0.
          </p>
        </section>

        <section className="max-w-3xl mx-auto">
          <HeroShortener />
        </section>

        <section className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              TLink vs. Bitly vs. TinyURL: Side-by-Side Comparison
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto">
              Every core capability compared transparently across free tiers.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-1">
                  <th className="p-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Feature</th>
                  <th className="p-4 font-mono text-[11px] uppercase tracking-wider font-bold text-palette-lime bg-palette-lime/5">TLink (Free)</th>
                  <th className="p-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Bitly (Free)</th>
                  <th className="p-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">TinyURL (Free)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border tabular-nums">
                {MATRIX.map((row) => (
                  <tr key={row.cap} className="hover:bg-surface-1/50">
                    <td className="p-4 font-semibold text-foreground">{row.cap}</td>
                    <td className="p-4 font-bold text-palette-lime bg-palette-lime/5">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {row.tlink}
                      </span>
                    </td>
                    <td className="p-4 text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <XIcon className="h-3.5 w-3.5 opacity-60 shrink-0" aria-hidden="true" />
                        {row.bitly}
                      </span>
                    </td>
                    <td className="p-4 text-muted-foreground">{row.tinyurl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Zap, title: "No 10-Link Monthly Cap", desc: "Shorten links as a guest or create a free account for unlimited permanent links and custom aliases." },
            { icon: Globe2, title: "City-Level Analytics Free", desc: "See exact cities, countries, referrers, and devices in real time without paying $35/month." },
            { icon: QrCode, title: "Vector SVG QR Exports", desc: "Export crisp SVG, Wi-Fi, vCard, and high-DPI PNG QR codes with zero watermarks." },
            { icon: ShieldCheck, title: "SSRF & Threat Protection", desc: "Every URL is screened against phishing heuristics and private network SSRF probes." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="p-5 rounded-2xl border border-border bg-card space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-surface-2 border border-border text-palette-lime flex items-center justify-center">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-sm text-foreground">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </section>

        <section className="p-8 sm:p-12 rounded-2xl border border-border bg-card text-center space-y-5 max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Switch From Paywalled Shorteners in 30 Seconds
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
            Need bulk imports? Use our <Link href="/bulk-url-shortener" className="text-palette-lime underline">Bulk CSV Shortener</Link> or automate migrations via the <Link href="/docs" className="text-palette-lime underline">REST API</Link>.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/signup">
              <Button size="lg" className="gap-2 rounded-xl text-xs font-semibold bg-palette-lime text-black hover:brightness-105">
                <span>Create Free Account</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/url-shortener">
              <Button variant="outline" size="lg" className="rounded-xl text-xs font-medium">
                Try URL Shortener
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
