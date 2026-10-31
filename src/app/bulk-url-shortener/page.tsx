import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BulkShortenerTool } from "@/components/tools/bulk-shortener-tool";
import { Layers, Sparkles, FileSpreadsheet, ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Bulk URL Shortener & CSV Batch Spreadsheet Processing | TLink",
  description:
    "Shorten up to 50 URLs in one batch operation. Upload spreadsheets or paste catalogs with RFC 4180 formula injection defense and download canonical CSV output.",
  keywords: [
    "bulk URL shortener",
    "batch link shortener",
    "CSV URL shortener",
    "mass URL shortener",
    "multiple link generator",
    "spreadsheet link shortener",
    "TLink",
  ],
  alternates: {
    canonical: "/bulk-url-shortener",
  },
};

export default function BulkUrlShortenerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-12">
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
      </main>

      <Footer />
    </div>
  );
}
