import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { LinkSafetyInspector } from "@/components/tools/link-safety-inspector";
import { ToolPageJsonLd } from "@/components/seo/json-ld";
import { ShieldCheck, Lock, Search, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Link Safety Checker & Short URL Expander | TLink",
  description:
    "Expand short links to reveal their true destination, trace full HTTP redirect chains, check SSL/HSTS headers, and scan for phishing threats before clicking.",
  keywords: [
    "link safety checker",
    "expand short url",
    "unshorten link free",
    "URL threat inspector",
    "phishing link scanner",
    "check if link is safe",
    "redirect chain checker",
    "TLink",
  ],
  alternates: {
    canonical: "/safety-checker",
  },
};

export default function SafetyCheckerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <ToolPageJsonLd
        name="TLink Link Safety Checker & Redirect Expander"
        description="Expand shortened URLs, trace multi-hop redirect chains safely, inspect TLS/HSTS headers, and score phishing risk heuristics."
        path="/safety-checker"
        featureList={[
          "Short URL Expander & Multi-Hop Redirect Tracer",
          "SSRF-Protected DNS Resolution at Every Hop",
          "Phishing Heuristics & High-Risk TLD Detection",
          "HTTPS, HSTS, CSP & Server Latency Inspection",
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Link Safety & Expander", path: "/safety-checker" },
        ]}
      />
      <Header />

      <main id="main-content" className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <ShieldCheck className="h-4 w-4" />
            <span>Zero-Cost Public Security Utility</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            Free Link Safety & Threat Inspector
          </h1>
          <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
            Scan suspicious links, verify SSL encryption, detect phishing heuristics, and ping destination server latency in real-time before clicking or creating redirects.
          </p>
        </div>

        {/* Live Safety Inspector Component */}
        <div className="max-w-4xl mx-auto">
          <LinkSafetyInspector initialUrl="https://example.com" />
        </div>

        {/* Technical Explainer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <div className="p-6 rounded-2xl border border-border bg-card space-y-2.5">
            <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
              <Search className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-foreground text-sm">Phishing & Deception Heuristics</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Analyzes path structures and domain names against known credential harvesting signatures and deceptive keywords.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-card space-y-2.5">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
              <Lock className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-foreground text-sm">TLS & Header Auditing</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Verifies HTTPS status and inspects defensive security headers including HSTS (HTTP Strict Transport Security) and CSP.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-card space-y-2.5">
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-foreground text-sm">Live Response Latency</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Measures live server response time in milliseconds and alerts if destinations return HTTP 404, 500, or connection timeouts.
            </p>
          </div>
        </div>

        {/* Short URL Expander AEO Quick Answers */}
        <section className="p-6 rounded-2xl border border-border bg-card space-y-4">
          <h2 className="text-lg font-bold text-foreground">How to Check Where a Shortened Link Goes Safely</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground leading-relaxed">
            <div className="space-y-1">
              <p className="font-semibold text-foreground">Does expanding a link here expose my IP or browser?</p>
              <p>No. TLink fetches redirect headers from an isolated server worker without executing page JavaScript, tracking pixels, or downloads on your device.</p>
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-foreground">Can it reveal multi-hop short links?</p>
              <p>Yes—it traces up to 6 HTTP redirect hops and checks DNS/TLS headers at every step. Read our <Link href="/blog/how-to-expand-short-url-safely-and-check-redirect-chains" className="text-palette-lime underline">Short URL Security Guide</Link>.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
