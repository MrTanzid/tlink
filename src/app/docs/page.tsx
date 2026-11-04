"use client";

import * as React from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  BookOpen,
  Code2,
  Terminal,
  Zap,
  ShieldCheck,
  GitFork,
  Activity,
  QrCode,
  Lock,
  Copy,
  Check,
  ArrowRight,
  ExternalLink,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DocsPage() {
  const [activeSection, setActiveSection] = React.useState("quickstart");
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);

  const copyToClipboard = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const navItems = [
    { id: "quickstart", title: "Quickstart & Overview", icon: Zap },
    { id: "edge-routing", title: "Edge Routing & HTTP 307", icon: Activity },
    { id: "ab-split", title: "50/50 A/B Traffic Splitting", icon: GitFork },
    { id: "autopilot", title: "Autopilot Lite & 1-Click Undo", icon: ShieldCheck },
    { id: "vector-qr", title: "Lossless Vector QR Studio", icon: QrCode },
    { id: "rest-api", title: "Developer REST API Reference", icon: Code2 },
    { id: "security-ssrf", title: "SSRF Defense & Privacy", icon: Lock },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sticky Sidebar Navigation */}
          <aside className="lg:col-span-3 space-y-6">
            <div className="sticky top-24 space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                  Documentation
                </span>
                <h2 className="text-xl font-bold text-foreground">API & Guides</h2>
              </div>

              <nav className="space-y-1 border-l border-border pl-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveSection(item.id);
                        const el = document.getElementById(item.id);
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-all flex items-center gap-2 ${
                        isActive
                          ? "bg-surface-2 text-foreground font-semibold border border-border"
                          : "text-muted-foreground hover:text-foreground hover:bg-surface-2/60"
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${isActive ? "text-palette-lime" : "text-muted-foreground"}`} />
                      <span>{item.title}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="p-4 rounded-xl border border-border bg-card shadow-subtle space-y-2">
                <span className="text-[10px] font-mono uppercase text-palette-lime font-semibold">
                  REST API v1
                </span>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Ready to automate? Generate SHA-256 protected API tokens in your dashboard.
                </p>
                <Link href="/dashboard/settings" rel="nofollow">
                  <Button variant="outline" size="sm" className="w-full text-xs font-medium rounded-lg mt-1">
                    Get API Keys
                  </Button>
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Documentation Content */}
          <div className="lg:col-span-9 space-y-14">
            {/* 1. Quickstart Section */}
            <section id="quickstart" className="space-y-4 border-b border-border pb-10 scroll-mt-24">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold text-palette-lime bg-surface-2 border border-border">
                Getting Started
              </div>
              <h1 className="text-3xl font-extrabold text-foreground tracking-tight">
                Quickstart & Platform Architecture
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed">
                TLink is a privacy-first URL shortening and edge link intelligence engine. It is designed to replace costly, tracking-heavy legacy shorteners with sub-100ms temporary redirects, 50/50 A/B split testing, automated broken-link pings, and lossless vector QR codes.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl border border-border bg-card space-y-2">
                  <h4 className="font-semibold text-xs text-foreground">Guest Mode (Instant)</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Paste any valid destination link on the homepage to generate a short URL and vector QR code immediately with zero registration.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-border bg-card space-y-2">
                  <h4 className="font-semibold text-xs text-foreground">Registered Dashboard</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Create a free account to reserve custom slugs, configure 50/50 A/B testing variants, view click breakdowns, and generate API tokens.
                  </p>
                </div>
              </div>
            </section>

            {/* 2. Edge Routing & HTTP 307 */}
            <section id="edge-routing" className="space-y-4 border-b border-border pb-10 scroll-mt-24">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold text-palette-lime bg-surface-2 border border-border">
                Redirection Protocol
              </div>
              <h2 className="text-2xl font-bold text-foreground tracking-tight">
                Edge Routing & HTTP 307 Integrity
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every short link is resolved using standard-compliant <strong className="text-foreground">HTTP 307 Temporary Redirects</strong>.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                <li>
                  <strong className="text-foreground">Method Preservation:</strong> Unlike HTTP 302, which mutates POST bodies into GET requests, HTTP 307 guarantees that webhook payloads and form data pass through untampered.
                </li>
                <li>
                  <strong className="text-foreground">Zero Stale Cache Bugs:</strong> Unlike HTTP 301, which browsers cache permanently, HTTP 307 ensures visitors re-query the edge network, allowing destination URL edits to take effect globally in seconds.
                </li>
                <li>
                  <strong className="text-foreground">SEO Equity Transfer:</strong> Search engine crawlers (Googlebot) do not index the short code as the canonical authority, passing ranking signals directly to your destination website.
                </li>
              </ul>
            </section>

            {/* 3. 50/50 A/B Traffic Splitting */}
            <section id="ab-split" className="space-y-4 border-b border-border pb-10 scroll-mt-24">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold text-palette-lime bg-surface-2 border border-border">
                Growth Tools
              </div>
              <h2 className="text-2xl font-bold text-foreground tracking-tight">
                50/50 A/B Traffic Splitting
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Distribute incoming visitors across two landing page targets from a single short link. Our edge router uses stateless round-robin distribution to allocate traffic 50/50 without writing third-party tracking cookies.
              </p>
              <div className="p-4 rounded-xl border border-border bg-surface-2/60 font-mono text-xs text-foreground space-y-1">
                <p className="text-muted-foreground"># Example A/B Split Link Configuration</p>
                <p>Short URL: <span className="text-palette-lime">https://tlink.bond/signup-test</span></p>
                <p>Variant A (50%): https://mysite.com/landing-v1</p>
                <p>Variant B (50%): https://mysite.com/landing-v2</p>
              </div>
            </section>

            {/* 4. Autopilot Lite & 1-Click Undo */}
            <section id="autopilot" className="space-y-4 border-b border-border pb-10 scroll-mt-24">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold text-palette-lime bg-surface-2 border border-border">
                Health Guardian
              </div>
              <h2 className="text-2xl font-bold text-foreground tracking-tight">
                Link Autopilot Lite & 1-Click Undo
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Autopilot periodically sends lightweight HEAD/GET requests to your destination URLs. If a target responds with HTTP 404, 500, or a connection timeout, the link is flagged in your dashboard.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every modification to a destination URL archives an automatic snapshot. You can inspect previous versions and restore any historical target with a single click.
              </p>
            </section>

            {/* 5. Lossless Vector QR Studio */}
            <section id="vector-qr" className="space-y-4 border-b border-border pb-10 scroll-mt-24">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold text-palette-lime bg-surface-2 border border-border">
                Print & Packaging
              </div>
              <h2 className="text-2xl font-bold text-foreground tracking-tight">
                Lossless Vector QR Studio
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Export vector SVG files with <code className="text-foreground">shape-rendering=&quot;crispEdges&quot;</code> and high-resolution PNGs up to 2000x2000 pixels.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                <li><strong className="text-foreground">Level L (7%):</strong> High-density digital screens.</li>
                <li><strong className="text-foreground">Level M (15%):</strong> Standard flyers and desktop websites.</li>
                <li><strong className="text-foreground">Level Q (25%):</strong> Recommended for retail packaging, restaurant menus, and print.</li>
                <li><strong className="text-foreground">Level H (30%):</strong> Outdoor signage and industrial environments.</li>
              </ul>
            </section>

            {/* 6. Developer REST API Reference */}
            <section id="rest-api" className="space-y-6 border-b border-border pb-10 scroll-mt-24">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold text-palette-lime bg-surface-2 border border-border">
                REST API v1
              </div>
              <h2 className="text-2xl font-bold text-foreground tracking-tight">
                Developer REST API Reference
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                All API requests require a Bearer token in the Authorization header. Generate your token in <Link href="/dashboard/settings" rel="nofollow" className="text-foreground hover:underline font-semibold">Dashboard Settings</Link>.
              </p>

              {/* Endpoint: Create Link */}
              <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-subtle">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="px-2 py-0.5 rounded bg-palette-lime text-black font-bold">POST</span>
                  <span className="text-foreground font-semibold">https://tlink.bond/api/v1/links</span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
                    <span>Example Request:</span>
                    <button
                      type="button"
                      onClick={() =>
                        copyToClipboard(
                          `curl -X POST https://tlink.bond/api/v1/links \\\n  -H "Authorization: Bearer YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{"url":"https://github.com/my-repo","customSlug":"repo"}'`,
                          1
                        )
                      }
                      className="hover:text-foreground flex items-center gap-1"
                    >
                      {copiedIndex === 1 ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedIndex === 1 ? "Copied" : "Copy"}</span>
                    </button>
                  </div>

                  <div className="p-4 rounded-lg bg-surface-2/60 font-mono text-xs overflow-x-auto text-foreground">
                    <pre>{`curl -X POST https://tlink.bond/api/v1/links \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"url":"https://github.com/my-repo","customSlug":"repo"}'`}</pre>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs text-muted-foreground font-mono">Example 201 Response:</span>
                  <div className="p-4 rounded-lg bg-surface-2/60 font-mono text-xs overflow-x-auto text-palette-lime">
                    <pre>{`{
  "id": "lnk_a92f81",
  "shortCode": "repo",
  "shortUrl": "https://tlink.bond/repo",
  "destinationUrl": "https://github.com/my-repo",
  "status": "active",
  "createdAt": "2026-10-23T12:00:00.000Z"
}`}</pre>
                  </div>
                </div>
              </div>
            </section>

            {/* 7. SSRF Defense & Privacy */}
            <section id="security-ssrf" className="space-y-4 pb-10 scroll-mt-24">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold text-palette-lime bg-surface-2 border border-border">
                Cybersecurity Standards
              </div>
              <h2 className="text-2xl font-bold text-foreground tracking-tight">
                SSRF Defense & Zero-Cookie Architecture
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                TLink executes pre-flight address validation, strictly blocking loopback addresses (<code className="text-foreground">127.0.0.1</code>), cloud metadata endpoints (<code className="text-foreground">169.254.169.254</code>), and private RFC 1918 subnets (<code className="text-foreground">10.0.0.0/8</code>, <code className="text-foreground">172.16.0.0/12</code>, <code className="text-foreground">192.168.0.0/16</code>).
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Spreadsheet exports sanitize formula injection command triggers (<code className="text-foreground">=</code>, <code className="text-foreground">+</code>, <code className="text-foreground">-</code>, <code className="text-foreground">@</code>) pursuant to RFC 4180 to protect desktop spreadsheet software.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

