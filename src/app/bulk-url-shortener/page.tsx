import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BulkShortenerTool } from "@/components/tools/bulk-shortener-tool";
import { ToolPageJsonLd } from "@/components/seo/json-ld";
import { Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "Bulk URL Shortener & CSV Batch Link Generator | TLink",
  description:
    "Shorten multiple URLs at once via CSV upload or paste. Free guest batches (up to 5 links) or 50 links per batch with a free account and RFC 4180 CSV export.",
  keywords: [
    "bulk URL shortener",
    "bulk url shortener csv",
    "batch link shortener",
    "shorten multiple urls at once free",
    "CSV URL shortener",
    "mass URL shortener",
    "TLink",
  ],
  alternates: {
    canonical: "/bulk-url-shortener",
  },
};

export default function BulkUrlShortenerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <ToolPageJsonLd
        name="TLink Bulk URL Shortener & CSV Batch Processor"
        description="Shorten multiple URLs simultaneously from CSV spreadsheets or pasted lists with RFC 4180 formula injection defense."
        path="/bulk-url-shortener"
        featureList={[
          "Instant Guest Batch Shortening (up to 5 URLs)",
          "50-URL CSV Batch Processing for Registered Accounts",
          "RFC 4180 Formula Injection Defense",
          "Independent Per-Row Validation",
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Bulk URL Shortener", path: "/bulk-url-shortener" },
        ]}
      />
      <Header />

      <main id="main-content" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-12">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            <Layers className="h-3.5 w-3.5" />
            <span>High-Speed Batch Shortening</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Bulk URL Shortener & Batch Processor
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Generate dozens of shortened links simultaneously. Upload spreadsheets, paste long link catalogs, and export a clean CSV with canonical short URLs and sanitized cells.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-sm max-w-4xl mx-auto">
          <BulkShortenerTool />
        </div>

        {/* Informative security badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-5 rounded-xl border border-border bg-card space-y-2">
            <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Independent Row Validation
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Every row is inspected individually for SSRF safety, protocol correctness, and format compliance. Partial failures won&apos;t halt the batch.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-card space-y-2">
            <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              CSV Formula Injection Defense
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Exported spreadsheets sanitize malicious command triggers (`=`, `+`, `-`, `@`) according to RFC 4180 to keep your spreadsheet software safe.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-card space-y-2">
            <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500" />
              Campaign Ready
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Attach optional titles and custom slugs directly in the CSV payload to organize large-scale influencer or multichannel product drops.
            </p>
          </div>
        </div>

        {/* Bulk CSV AEO Quick Answers */}
        <section className="max-w-4xl mx-auto p-6 rounded-2xl border border-border bg-card space-y-4">
          <h2 className="text-lg font-bold text-foreground">Bulk CSV Shortening FAQ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground leading-relaxed">
            <div className="space-y-1">
              <p className="font-semibold text-foreground">How many URLs can I shorten in one CSV batch?</p>
              <p>Guest visitors can process up to 5 URLs immediately with no signup; free registered accounts can process up to 50 URLs per batch with custom slugs.</p>
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-foreground">How should I structure my spreadsheet?</p>
              <p>Put one <code className="text-foreground">URL, Title, Custom Slug</code> per line. Follow our <Link href="/blog/bulk-url-shortener-csv-campaign-workflow" className="text-palette-lime underline">Bulk CSV Campaign Workflow Guide</Link> for SMS and email teams.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
