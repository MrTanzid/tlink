import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { UtmBuilderTool } from "@/components/tools/utm-builder-tool";
import { ToolPageJsonLd } from "@/components/seo/json-ld";
import { Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Free UTM Campaign URL Builder & GA4 Tag Shortener | TLink",
  description:
    "Assemble Google Analytics 4 (GA4) UTM parameters (source, medium, campaign, term, content) with live URL preview and 1-click short link creation.",
  keywords: [
    "free utm builder ga4",
    "UTM builder",
    "GA4 UTM builder",
    "Google Analytics campaign URL builder",
    "UTM parameter generator",
    "utm link builder and shortener",
    "TLink",
  ],
  alternates: {
    canonical: "/utm-builder",
  },
};

export default function UtmBuilderPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <ToolPageJsonLd
        name="TLink Free GA4 UTM Campaign URL Builder"
        description="Build standardized Google Analytics 4 UTM campaign URLs with duplicate detection and 1-click link shortening."
        path="/utm-builder"
        featureList={[
          "GA4 utm_source, utm_medium, utm_campaign, utm_term, utm_content",
          "Existing UTM Parameter Overwrite Detection",
          "1-Click Short Link Conversion",
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "UTM Campaign Builder", path: "/utm-builder" },
        ]}
      />
      <Header />

      <main id="main-content" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-12">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            <Compass className="h-3.5 w-3.5" />
            <span>Campaign Tracking Suite</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            UTM Campaign URL Builder
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Attach Google Analytics tracking tags to your promotional links. Discover exactly which channel, advertisement, or newsletter drove each visitor, conversion, and signup.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-sm max-w-4xl mx-auto">
          <UtmBuilderTool />
        </div>

        {/* Informative guide cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-5 rounded-xl border border-border bg-card space-y-2">
            <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Source & Medium
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Define the platform (e.g. `google`, `facebook`, `newsletter`) and the high-level channel type (e.g. `cpc`, `email`, `social`).
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-card space-y-2">
            <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Campaign Name
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Group your marketing links under a unified project name like `black_friday_2026` or `product_launch_v2`.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-card space-y-2">
            <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Content & A/B Testing
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Test two different call-to-action buttons or banner positions with `hero_button` vs `footer_link`.
            </p>
          </div>
        </div>

        {/* GA4 AEO Quick Answers */}
        <section className="max-w-4xl mx-auto p-6 rounded-2xl border border-border bg-card space-y-4">
          <h2 className="text-lg font-bold text-foreground">GA4 UTM Naming Rules &amp; Quick Answers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground leading-relaxed">
            <div className="space-y-1">
              <p className="font-semibold text-foreground">Why do UTM parameters fall into &quot;Unassigned&quot; in GA4?</p>
              <p>GA4 is case-sensitive and maps channels strictly from recognized <code className="text-foreground">utm_medium</code> values such as <code className="text-foreground">email</code>, <code className="text-foreground">social</code>, <code className="text-foreground">paid_social</code>, and <code className="text-foreground">cpc</code>. Always keep tags lowercase.</p>
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-foreground">Does shortening a UTM URL break Google Analytics?</p>
              <p>No—TLink preserves full query strings across its HTTP 307 redirect. Read the full <Link href="/blog/ga4-utm-parameters-naming-convention-guide" className="text-palette-lime underline">GA4 UTM Naming Convention Guide</Link>.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
