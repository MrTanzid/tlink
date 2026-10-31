import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { UtmBuilderTool } from "@/components/tools/utm-builder-tool";
import { Compass, Sparkles, BarChart, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Free UTM Campaign URL Builder & GA4 Analytics Tag Generator | TLink",
  description:
    "Assemble standardized Google Analytics UTM parameters (source, medium, campaign, term, content) with live URL preview and 1-click short link creation.",
  keywords: [
    "UTM builder",
    "GA4 UTM builder",
    "Google Analytics campaign URL builder",
    "UTM parameter generator",
    "marketing campaign tracking",
    "campaign link shortener",
    "TLink",
  ],
  alternates: {
    canonical: "/utm-builder",
  },
};

export default function UtmBuilderPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-12">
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
      </main>

      <Footer />
    </div>
  );
}
