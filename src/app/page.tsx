import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HomeWorkbench } from "@/components/landing/home-workbench";
import { FaqAccordion } from "@/components/landing/faq-accordion";
import { ToolPageJsonLd } from "@/components/seo/json-ld";
import { getAppBaseUrl } from "@/lib/utils";
import { ArrowRight, Check, X as XIcon, ExternalLink, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const baseUrl = getAppBaseUrl();

export const metadata: Metadata = {
  title: "TLink | Free Link Management Platform: Short Links, Vector QR & Bio Pages",
  description:
    "Privacy-first link management platform with permanent short links, lossless vector SVG QR codes, UTM builder, bio pages, and city-level click telemetry. By TTech.",
  keywords: [
    "free link management platform",
    "free URL shortener without limits",
    "vector QR code generator SVG",
    "link in bio builder free",
    "city level click analytics",
    "privacy friendly link shortener",
    "bitly free alternative",
    "permanent link shortener",
    "bulk link shortener CSV",
    "GA4 UTM builder",
    "TLink",
    "TTech",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "TLink | Free Link Management Platform: Short Links, Vector QR & Bio Pages",
    description:
      "Privacy-first link management platform with permanent short links, lossless vector SVG QR codes, bio pages, and city click analytics. By TTech.",
    url: baseUrl,
    siteName: "TLink",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TLink | Free Link Management Platform & Vector QR Studio",
    description:
      "Permanent short links, lossless vector SVG QR codes, bio pages, and real-time city click analytics. By TTech.",
  },
};

const TOOL_DIRECTORY = [
  {
    name: "URL Shortener & City Analytics",
    href: "/url-shortener",
    spec: "HTTP 307 · Custom Aliases",
    desc: "Shorten unlimited permanent links, reserve custom slugs, and track country and city clicks from stateless edge headers.",
  },
  {
    name: "Vector QR Code Studio",
    href: "/qr-code-generator",
    spec: "SVG + 300 DPI PNG",
    desc: "Generate print-ready QR codes for URLs, Wi-Fi, vCards, and email with center badges and Reed-Solomon error levels L–H.",
  },
  {
    name: "GA4 UTM Campaign Builder",
    href: "/utm-builder",
    spec: "GA4 Tagging · 1-Click Shorten",
    desc: "Assemble clean utm_source, utm_medium, and utm_campaign parameters with overwrite warnings and instant link shortening.",
  },
  {
    name: "Bulk CSV URL Shortener",
    href: "/bulk-url-shortener",
    spec: "5 Guest / 50 Account · RFC 4180",
    desc: "Batch-shorten spreadsheets or pasted link lists with per-row validation and CSV formula injection escaping.",
  },
  {
    name: "Link Safety & Redirect Expander",
    href: "/safety-checker",
    spec: "6-Hop Trace · DNS SSRF Guard",
    desc: "Unshorten Bitly, TinyURL, or TLink links safely before clicking, inspect every HTTP hop, and audit TLS/HSTS headers.",
  },
  {
    name: "Link-in-Bio Profile Builder",
    href: "/link-in-bio",
    spec: "4 Themes · No Watermark",
    desc: "Publish fast server-rendered mobile bio landing pages at tlink.bond/bio/handle with custom themes and highlighted links.",
  },
  {
    name: "App Store & Google Play Smart Link",
    href: "/app-store-link-generator",
    spec: "iOS / Android / Desktop",
    desc: "Route iPhone users to the App Store, Android users to Google Play, and desktop browsers to your web page from one link.",
  },
  {
    name: "Bitly Free Alternative Comparison",
    href: "/bitly-alternative",
    spec: "Feature & Limit Matrix",
    desc: "Compare TLink side by side with Bitly and TinyURL across monthly link caps, SVG QR exports, and city analytics.",
  },
];

const COMPARISON_ROWS = [
  { feature: "Monthly short links", tlink: "Unlimited", legacy: "10 links / month" },
  { feature: "Vector SVG QR downloads", tlink: "Included free (unwatermarked)", legacy: "Paid plan ($35+/mo)" },
  { feature: "City & country analytics", tlink: "Included free", legacy: "Paid plan ($35+/mo)" },
  { feature: "Link expiration", tlink: "Permanent by default", legacy: "Plan-dependent limits" },
  { feature: "Redirect tracking cookies", tlink: "0 cookies on redirects", legacy: "Third-party tracking cookies" },
  { feature: "Link-in-bio & OS routing", tlink: "Included free", legacy: "Paid add-ons" },
  { feature: "Developer REST API", tlink: "SHA-256 Bearer tokens", legacy: "Rate-limited / paid tier" },
  { feature: "Subscription cost", tlink: "$0 forever", legacy: "$10 – $199 / month" },
];

const FAQ_ITEMS = [
  {
    q: "Is TLink completely free with no hidden charges?",
    a: "Yes. Unlimited permanent short links, vector SVG/PNG QR codes, UTM tagging, link safety checks, and mobile bio pages are available at $0 with no credit card required.",
  },
  {
    q: "How does TLink compare to Bitly and traditional shorteners?",
    a: "Bitly limits free accounts to 10 links per month and gates SVG QR exports and geographic analytics behind $35+/month plans. TLink includes unlimited links, city and country click counts, and vector SVG QR codes for free.",
  },
  {
    q: "Will my shortened links ever expire?",
    a: "No. Short links on TLink stay active permanently by default unless you set an expiration date or delete them in your dashboard.",
  },
  {
    q: "Can I download vector SVG QR codes for commercial print without watermarks?",
    a: "Yes. You can generate URL, Wi-Fi, vCard, Email, and Text QR codes with configurable Reed-Solomon error correction and export crisp SVG and PNG files without watermarks.",
  },
  {
    q: "Do shortened links place tracking cookies on visitors?",
    a: "No. Visitors clicking shortened links receive an HTTP 307 redirect while aggregated country, city, device, and referrer telemetry is read from stateless edge headers—zero redirect cookies required.",
  },
  {
    q: "Does TLink offer a developer REST API?",
    a: "Yes. You can generate SHA-256 Bearer tokens in Dashboard Settings to create links, batch-shorten URLs, and query click analytics programmatically.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <ToolPageJsonLd
        name="TLink Link Management Platform"
        description="Free URL shortener, lossless vector SVG QR code studio, UTM campaign builder, link safety expander, and link-in-bio platform."
        path="/"
        featureList={[
          "Permanent Short Links with Custom Aliases",
          "Lossless Vector SVG & High-DPI PNG QR Code Studio",
          "Real-Time City & Country Cookie-Free Redirect Telemetry",
          "Device & OS Smart Routing (iOS, Android, Desktop)",
          "Bulk CSV URL Shortener & GA4 UTM Campaign Builder",
          "Redirect Expander & Link Safety Inspector",
        ]}
      />
      <Header />

      <main id="main-content" className="flex-1">
        {/* WORKBENCH HERO */}
        <section className="border-b border-border bg-background md:min-h-[calc(100dvh-4rem)] md:flex md:items-center">
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
            <HomeWorkbench />
          </div>
        </section>

        {/* ARCHITECTURAL TOOL DIRECTORY / FEATURES */}
        <section id="features" className="perf-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2.5">
              <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-foreground">
                Built for routing, print production, and clean campaign telemetry
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Every utility runs on one shared link core—no separate subscriptions for QR vectors, UTM tagging, or safety checks.
              </p>
            </div>
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-palette-lime hover:underline shrink-0"
            >
              <span>Explore full feature breakdown</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border rounded-2xl overflow-hidden bg-card">
            {TOOL_DIRECTORY.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group p-6 sm:p-7 border-r border-b border-border hover:bg-surface-2 transition-colors flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base sm:text-lg font-semibold text-foreground group-hover:text-palette-lime transition-colors">
                      {tool.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-palette-lime shrink-0 transition-colors" aria-hidden="true" />
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-[54ch]">
                    {tool.desc}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {tool.spec}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* SPEC SHEET COMPARISON MATRIX */}
        <section className="perf-section max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-24 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-foreground">
              TLink vs. paywalled URL shorteners
            </h2>
            <p className="text-sm text-muted-foreground max-w-[60ch]">
              Side-by-side comparison of free tier capabilities and redirect behavior.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-2">
                  <th className="p-4 font-mono text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                    Capability
                  </th>
                  <th className="p-4 font-mono text-[11px] uppercase tracking-wider font-semibold text-palette-lime">
                    TLink (Free)
                  </th>
                  <th className="p-4 font-mono text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                    Bitly (Free)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border tabular-nums">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-surface-2/50 transition-colors">
                    <td className="p-4 font-medium text-foreground">{row.feature}</td>
                    <td className="p-4 font-semibold text-foreground">
                      <span className="inline-flex items-center gap-2">
                        <Check className="h-4 w-4 text-palette-lime shrink-0" aria-hidden="true" />
                        <span>{row.tlink}</span>
                      </span>
                    </td>
                    <td className="p-4 text-muted-foreground">
                      <span className="inline-flex items-center gap-2">
                        <XIcon className="h-3.5 w-3.5 text-muted-foreground/70 shrink-0" aria-hidden="true" />
                        <span>{row.legacy}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ECOSYSTEM: TTECH COMPANION */}
        <section className="perf-section max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-24">
          <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-foreground tracking-tight">
                Part of the TTech browser utility suite
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-[60ch] leading-relaxed">
                Alongside TLink, TTech maintains 410+ browser-based tools for PDF processing, image optimization, JSON formatting, and developer workflows at ttech.bond.
              </p>
            </div>
            <a
              href="https://ttech.bond"
              target="_blank"
              rel="noreferrer"
              className="shrink-0"
            >
              <Button variant="outline" size="md" className="gap-2">
                <span>Visit TTech Hub</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Button>
            </a>
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section className="perf-section max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-24 space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-[-0.02em]">
              Frequently asked questions
            </h2>
            <p className="text-sm text-muted-foreground">
              Straight answers on link permanence, HTTP 307 redirects, QR exports, and privacy.
            </p>
          </div>
          <FaqAccordion items={FAQ_ITEMS} />
        </section>

        {/* FINAL CTA */}
        <section className="perf-section max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
          <div className="p-6 sm:p-10 rounded-2xl border border-border bg-surface-2 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-[-0.02em]">
                Ready to shorten and route links without monthly caps?
              </h2>
              <p className="text-sm text-muted-foreground">
                Start as a guest immediately or register free to reserve custom slugs and API keys.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link href="/signup">
                <Button size="lg" className="gap-2">
                  <span>Create free account</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/docs">
                <Button variant="outline" size="lg">
                  Read API docs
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
