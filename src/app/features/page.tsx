import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Link2,
  BarChart3,
  QrCode,
  Layers,
  Compass,
  ShieldCheck,
  Tag,
  Lock,
  Clock,
  ArrowRight,
  FileSpreadsheet,
  GitFork,
  Activity,
  RotateCcw,
  Sparkles,
  Code2,
  CheckCircle2,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Platform Features & Capabilities | TLink",
  description:
    "Explore the complete TLink toolset: sub-100ms edge redirections, 50/50 A/B traffic splitting, Autopilot link health monitoring, 1-click version history, vector SVG QR codes, and developer REST APIs. By TTech.",
  alternates: {
    canonical: "/features",
  },
};

export default function FeaturesPage() {
  const cuttingEdgeFeatures = [
    {
      icon: Zap,
      badge: "Core Architecture",
      title: "Sub-100ms Edge Redirection Engine",
      description:
        "Stateless global edge routing delivering instant HTTP 307 temporary redirects with zero query mutation, sub-45ms average TTFB, and seamless canonical search engine equity transfer.",
    },
    {
      icon: GitFork,
      badge: "Growth Optimization",
      title: "50/50 A/B Traffic Splitting",
      description:
        "Distribute incoming visitors evenly across two landing page destinations from a single short link. Monitor conversion shares and performance directly without third-party optimization software.",
    },
    {
      icon: Activity,
      badge: "Proactive Defense",
      title: "Link Autopilot Lite Outage Detection",
      description:
        "Continuous automated health pings that verify destination server availability, detect 404 dead ends and 5xx gateway drops, and alert you before marketing campaign performance is degraded.",
    },
    {
      icon: RotateCcw,
      badge: "Safety Net",
      title: "1-Click Version History & Destination Undo",
      description:
        "Every destination edit automatically captures an immutable timestamped snapshot. Roll back any link to an earlier target in seconds without reprinting collateral or editing social media bios.",
    },
    {
      icon: ShieldCheck,
      badge: "Cybersecurity",
      title: "SSRF Defense & Live Threat Inspection",
      description:
        "Pre-flight security audits that strictly block private RFC 1918 IPv4/IPv6 ranges (10.0.0.0/8, 127.0.0.0/8, 192.168.0.0/16), inspect SSL certificate chains, and evaluate phishing domain heuristics.",
    },
    {
      icon: QrCode,
      badge: "Vector Studio",
      title: "Lossless Vector SVG & High-DPI QR Designer",
      description:
        "Generate print-ready vector SVG and high-resolution PNG QR codes with configurable error correction (L, M, Q, H), curated high-contrast palettes, and real-time smartphone viewfinder simulation.",
    },
    {
      icon: Sparkles,
      badge: "Analytics Engine",
      title: "Smart Rule-Based Telemetry Insights",
      description:
        "Automated heuristics that detect sudden click surges, mobile visitor concentrations, and latency degradation, delivering immediate strategic guidance without paid AI APIs or invasive trackers.",
    },
    {
      icon: Code2,
      badge: "Developer Tooling",
      title: "Developer REST API & SHA-256 Keys",
      description:
        "Programmatic link creation and batch querying via standard JSON REST endpoints. Authenticate cleanly with SHA-256 hashed API tokens inside CI/CD pipelines, webhooks, or mobile applications.",
    },
    {
      icon: Layers,
      badge: "Batch Processing",
      title: "Bulk CSV Shortener with Formula Defense",
      description:
        "Shorten up to 50 links simultaneously via spreadsheet import. Includes RFC 4180 formula injection defenses that sanitize command triggers (=, +, -, @) to safeguard desktop spreadsheet viewers.",
    },
    {
      icon: Compass,
      badge: "Campaign Tracking",
      title: "Standardized UTM Campaign Builder",
      description:
        "Assemble structured tracking parameters (utm_source, utm_medium, utm_campaign, utm_content, utm_term) with real-time URL preview and 1-click short link generation.",
    },
    {
      icon: Lock,
      badge: "Access Control",
      title: "Password-Protected Gateways",
      description:
        "Enforce cryptographic password protection on sensitive destinations. Visitors must provide the correct passkey to trigger redirection, ideal for private previews and confidential documents.",
    },
    {
      icon: Clock,
      badge: "Lifecycle Management",
      title: "Scheduled Activation & Expiration Dates",
      description:
        "Set links to activate at a designated future timestamp or expire automatically when a promotion concludes, cleanly redirecting visitors to customizable fallback or archived notice pages.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 w-full space-y-16">
        {/* Page Hero */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-surface-2 text-foreground border border-border shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-palette-lime shadow-[0_0_8px_#ceff52]" />
            <span>Complete Architecture & Capabilities</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            Engineered for Speed, Reliability, and Zero Cost.
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Every feature on TLink is built from the ground up for performance, privacy compliance, and creator accessibility, with zero hidden subscriptions or paywalled essentials.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cuttingEdgeFeatures.map((f, i) => {
            const Icon = f.icon;
            return (
              <article
                key={i}
                className="flex flex-col justify-between p-6 rounded-2xl border border-border bg-card space-y-4 shadow-subtle hover:border-zinc-400 dark:hover:border-zinc-700 transition-all group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-surface-2 text-palette-lime flex items-center justify-center border border-border group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground px-2 py-0.5 rounded bg-surface-2 border border-border">
                      {f.badge}
                    </span>
                  </div>

                  <h2 className="font-bold text-foreground text-base leading-snug">
                    {f.title}
                  </h2>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {f.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                  <span className="text-palette-lime flex items-center gap-1 font-semibold">
                    <CheckCircle2 className="w-3 h-3" />
                    Included Free
                  </span>
                  <Link
                    href="/url-shortener"
                    className="hover:text-foreground transition-colors flex items-center gap-1 font-sans font-medium"
                  >
                    <span>Try Feature</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="rounded-2xl border border-border bg-card p-8 sm:p-12 text-center max-w-3xl mx-auto space-y-6 shadow-subtle">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Experience High-Performance Link Intelligence
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Shorten your first link as a guest, or create a free account to reserve custom slugs, configure 50/50 A/B routing, and generate developer API keys.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/signup">
              <Button size="lg" className="gap-2 rounded-xl text-xs font-semibold shadow-sm bg-palette-lime text-[#152e40] hover:brightness-105 glow-lime-sm">
                <span>Create Free Account</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/url-shortener">
              <Button variant="outline" size="lg" className="rounded-xl text-xs font-medium">
                <span>Shorten as Guest</span>
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
