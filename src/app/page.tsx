import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroStudio } from "@/components/links/hero-studio";
import {
  Link2,
  BarChart3,
  QrCode,
  ShieldCheck,
  Zap,
  Globe2,
  Lock,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Compass,
  Sparkles,
  GitFork,
  Activity,
  RotateCcw,
  Lightbulb,
  Check,
  Code2,
  Smartphone,
  ShieldAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const coreTools = [
    {
      title: "URL Shortener",
      category: "Redirection",
      tag: "Popular",
      description: "Convert unwieldy URLs into high-speed, memorable short links with optional custom aliases and sub-100ms edge routing.",
      href: "/url-shortener",
      footer: "Edge Engine",
    },
    {
      title: "Vector QR Code Studio",
      category: "Generator",
      tag: "Free SVG",
      description: "Create loss-free vector SVG and high-resolution PNG QR codes with curated palettes and smartphone viewfinder simulator.",
      href: "/qr-code-generator",
      footer: "Client-Side",
    },
    {
      title: "Link Threat Scanner",
      category: "Security",
      tag: "Heuristics",
      description: "Live safety inspection evaluating phishing keywords, malicious TLDs, SSL certificates, and server security headers.",
      href: "/safety-checker",
      footer: "Threat Audit",
    },
    {
      title: "A/B Traffic Splitting",
      category: "Optimization",
      tag: "No Subscription",
      description: "Distribute visitors 50/50 across two landing pages from a single short link and measure conversion performance directly.",
      href: "/dashboard",
      footer: "Split Router",
    },
    {
      title: "Autopilot Lite & Undo",
      category: "Health & History",
      tag: "Autonomous",
      description: "Detect 404 dead ends, monitor destination server latency, and revert any modified link with 1-click version history.",
      href: "/dashboard",
      footer: "Proactive Guard",
    },
    {
      title: "Bulk CSV Shortener",
      category: "Batch Processing",
      tag: "Fast Import",
      description: "Shorten up to 50 links in a single operation via CSV spreadsheet upload with spreadsheet formula injection protection.",
      href: "/bulk-url-shortener",
      footer: "Batch Processor",
    },
  ];

  const comparisonRows = [
    {
      feature: "Monthly Price",
      tlink: "Free ($0/mo)",
      bitly: "$35 / mo",
      dub: "$24 / mo",
      tinyurl: "$12 / mo",
    },
    {
      feature: "Custom Slugs & Aliases",
      tlink: "Included Free",
      bitly: "Paid tiers only",
      dub: "Paid tiers only",
      tinyurl: "Limited",
    },
    {
      feature: "Vector SVG & High-DPI PNG QR Codes",
      tlink: "Included Free",
      bitly: "Watermarked / Paid",
      dub: "Paid tiers only",
      tinyurl: "Raster only",
    },
    {
      feature: "50/50 A/B Traffic Splitting",
      tlink: "Included Free",
      bitly: "Enterprise Only",
      dub: "Paid Plan",
      tinyurl: "Not available",
    },
    {
      feature: "Destination Version History & 1-Click Undo",
      tlink: "Included Free",
      bitly: "Not available",
      dub: "Paid Plan",
      tinyurl: "Not available",
    },
    {
      feature: "Broken-Link Autopilot Lite Outage Ping",
      tlink: "Included Free",
      bitly: "Not available",
      dub: "Paid Plan",
      tinyurl: "Not available",
    },
    {
      feature: "Smart Rule-Based Analytics Insights",
      tlink: "Included Free",
      bitly: "Paid Add-on",
      dub: "Paid Add-on",
      tinyurl: "Not available",
    },
    {
      feature: "Developer REST API & SHA-256 Keys",
      tlink: "Included Free",
      bitly: "$300 / mo",
      dub: "Paid Plan",
      tinyurl: "Paid Plan",
    },
    {
      feature: "Bulk CSV Shortening (up to 50)",
      tlink: "Included Free",
      bitly: "Paid Plan",
      dub: "Paid Plan",
      tinyurl: "Paid Plan",
    },
  ];

  const faqs = [
    {
      q: "Can I shorten URLs without registering an account?",
      a: "Yes! TTech Link allows guest visitors to shorten valid HTTP and HTTPS links immediately with instant vector QR code generation and live threat analysis.",
    },
    {
      q: "How does A/B Traffic Splitting work without a paid subscription?",
      a: "Our lightweight edge router alternates incoming visitors evenly between your landing page variants and records real-time conversion click shares directly in your database. No expensive third-party optimization tools needed.",
    },
    {
      q: "What is Link Autopilot Lite?",
      a: "Autopilot Lite pings your destination URLs to detect 404 dead ends, server errors (5xx), and slow server response times before your visitors or customers experience broken links.",
    },
    {
      q: "Can I undo or restore an earlier destination URL?",
      a: "Yes! Whenever you modify a link's destination in your dashboard, an automatic history snapshot is archived. You can inspect previous versions and restore any earlier destination with a single click.",
    },
    {
      q: "Are the QR codes really free to download in high-resolution vector format?",
      a: "Yes! You can customize foreground and background colors, adjust error-correction levels (L, M, Q, H), test on our smartphone viewfinder simulator, and download lossless SVG and high-DPI PNG files without any watermarks or subscriptions.",
    },
    {
      q: "How does TTech Link protect visitors from phishing and malware?",
      a: "We maintain an active domain blocklist, evaluate suspicious heuristic patterns, prevent Server-Side Request Forgery (SSRF) against private IPs, audit SSL certificate validity, and enforce security headers.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main className="flex-1 space-y-16 lg:space-y-24 pb-20">
        {/* HERO SECTION (Matches ttech.bond hero layout, subtle grid, and radial mask) */}
        <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28 border-b border-border">
          {/* Subtle Grid with Radial Mask */}
          <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-60 dark:opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            {/* Pill Tag */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-secondary text-secondary-foreground border border-border shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                <span>TTech Link Intelligence Platform</span>
              </div>
            </div>

            {/* Headline */}
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
                Shorten, track, and protect <br className="hidden sm:inline" />
                without leaving your browser.
              </h1>
            </div>

            {/* Subheading */}
            <div>
              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Fast, private link intelligence with sub-100ms edge redirections, 50/50 A/B split routing, link health autopilot, and live threat protection. 100% free with zero paid API limits.
              </p>
            </div>

            {/* Hero Studio (Tabs: Instant Shorten, A/B Traffic Split, Threat Scanner) */}
            <div className="pt-2">
              <HeroStudio />
            </div>

            {/* Trust Highlights */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-mono text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-foreground" />
                <span>Sub-100ms Redirections</span>
              </div>
              <div className="flex items-center gap-1.5">
                <GitFork className="h-3.5 w-3.5 text-foreground" />
                <span>50/50 A/B Traffic Splitting</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-emerald-500" />
                <span>Autopilot Outage Detection</span>
              </div>
              <div className="flex items-center gap-1.5">
                <RotateCcw className="h-3.5 w-3.5 text-amber-500" />
                <span>1-Click Version Restore</span>
              </div>
            </div>
          </div>
        </section>

        {/* CORE TOOLS SECTION (Card layout matching ttech.bond) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-end justify-between border-b border-border pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                Core Link Utilities
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Client-side generators and edge-accelerated tools for every link workflow
              </p>
            </div>
            <Link
              className="text-xs font-medium text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
              href="/url-shortener"
            >
              <span>Explore all tools</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {coreTools.map((tool) => (
              <Link
                key={tool.title}
                href={tool.href}
                className="group relative flex flex-col justify-between p-5 rounded-xl border border-border bg-card text-card-foreground hover:border-zinc-400 dark:hover:border-zinc-600 hover:shadow-sm transition-all duration-200 active:scale-[0.99]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-mono uppercase font-medium tracking-wider text-muted-foreground px-2 py-0.5 rounded-md bg-secondary border border-border/60">
                      {tool.category}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] font-medium text-foreground bg-secondary px-1.5 py-0.5 rounded-md border border-border">
                      <Sparkles className="w-3 h-3 text-muted-foreground" />
                      <span>{tool.tag}</span>
                    </span>
                  </div>

                  <h3 className="font-semibold text-sm sm:text-base text-foreground transition-colors flex items-center justify-between">
                    <span>{tool.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ml-1" />
                  </h3>

                  <p className="text-xs leading-relaxed text-muted-foreground mt-2 line-clamp-2">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="capitalize">{tool.footer}</span>
                  <span className="font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                    Use Tool →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* SMART INSIGHTS ENGINE SHOWCASE */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-end justify-between border-b border-border pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono uppercase font-semibold text-primary bg-secondary border border-border mb-2">
                Built-in Intelligence
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                Smart Analytics Insights
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Rule-based telemetry analysis that highlights actionable strategic advice automatically
              </p>
            </div>
            <Link
              className="text-xs font-medium text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
              href="/dashboard"
            >
              <span>View Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-xl border border-border bg-card space-y-3 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase font-semibold text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                  Viral Spike
                </span>
                <Sparkles className="h-4 w-4 text-emerald-500" />
              </div>
              <h4 className="font-semibold text-foreground text-sm">Traffic Surge Pacing 3.4x Baseline</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Today&apos;s clicks exceed your 7-day average by 240%. Your promotion is gaining strong momentum.
              </p>
              <div className="pt-2 border-t border-border flex items-start gap-1.5 text-[11px] text-foreground">
                <Lightbulb className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-500" />
                <span>Cross-post to secondary channels while viral momentum is peak.</span>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-border bg-card space-y-3 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase font-semibold text-primary px-2 py-0.5 rounded bg-surface-2 border border-border">
                  Audience Profile
                </span>
                <Smartphone className="h-4 w-4 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground text-sm">76% Mobile Visitor Concentration</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                The overwhelming majority of your audience is clicking from smartphone browsers.
              </p>
              <div className="pt-2 border-t border-border flex items-start gap-1.5 text-[11px] text-foreground">
                <Lightbulb className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-500" />
                <span>Verify that your destination page has fast mobile load times and touch targets.</span>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-border bg-card space-y-3 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase font-semibold text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                  Autopilot Lite
                </span>
                <Activity className="h-4 w-4 text-amber-500" />
              </div>
              <h4 className="font-semibold text-foreground text-sm">Healthy Sub-100ms Ping Latency</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Autopilot verified your target server response in 42ms with HTTP 200 OK. No loops detected.
              </p>
              <div className="pt-2 border-t border-border flex items-start gap-1.5 text-[11px] text-foreground">
                <Lightbulb className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-500" />
                <span>Destination server is healthy and capable of handling high traffic spikes.</span>
              </div>
            </div>
          </div>
        </section>

        {/* TRANSPARENT COMPARISON MATRIX */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-end justify-between border-b border-border pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                TTech Link vs. Traditional Shorteners
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Why creators and developers choose TTech over restrictive, costly subscription tiers
              </p>
            </div>
            <Link
              className="text-xs font-medium text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
              href="/signup"
            >
              <span>Get started for free</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="rounded-xl border border-border bg-card overflow-hidden shadow-subtle">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-2/80 border-b border-border text-[11px] font-mono uppercase font-semibold text-foreground">
                  <tr>
                    <th className="px-5 py-3.5">Feature</th>
                    <th className="px-5 py-3.5 text-foreground bg-surface-2 font-bold">
                      TTech Link (Free)
                    </th>
                    <th className="px-5 py-3.5 text-muted-foreground font-normal">Bitly ($35/mo)</th>
                    <th className="px-5 py-3.5 text-muted-foreground font-normal">Dub ($24/mo)</th>
                    <th className="px-5 py-3.5 text-muted-foreground font-normal">TinyURL ($12/mo)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {comparisonRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-surface-2/40 transition-colors">
                      <td className="px-5 py-3.5 font-medium text-foreground">
                        {row.feature}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-foreground bg-surface-2/30 flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>{row.tlink}</span>
                      </td>
                      <td className="px-5 py-3.5 text-muted-foreground">
                        {row.bitly}
                      </td>
                      <td className="px-5 py-3.5 text-muted-foreground">
                        {row.dub}
                      </td>
                      <td className="px-5 py-3.5 text-muted-foreground">
                        {row.tinyurl}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* DEVELOPER API QUICKSTART */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-subtle space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-mono font-medium border border-border">
                  <Code2 className="h-3.5 w-3.5" />
                  <span>Developer REST API</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                  Programmatic Shortening in 2 Lines of Code
                </h3>
                <p className="text-xs text-muted-foreground">
                  Create SHA-256 protected API keys and integrate short link creation into your CI/CD, webhooks, or mobile apps.
                </p>
              </div>

              <Link href="/dashboard/settings">
                <Button variant="outline" size="sm" className="gap-1.5 shrink-0 text-xs rounded-xl font-medium">
                  <span>Generate API Key</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>

            <div className="rounded-xl border border-border bg-surface-2/60 p-4 font-mono text-xs overflow-x-auto text-foreground">
              <p className="text-muted-foreground"># Shorten a link programmatically via cURL</p>
              <p className="mt-1">
                curl -X POST https://tlink.app/api/v1/links \
              </p>
              <p className="pl-4">
                -H &quot;Authorization: Bearer YOUR_API_KEY&quot; \
              </p>
              <p className="pl-4">
                -H &quot;Content-Type: application/json&quot; \
              </p>
              <p className="pl-4">
                -d &#39;&#123;&quot;url&quot;: &quot;https://github.com/my-project&quot;, &quot;customSlug&quot;: &quot;repo&quot;&#125;&#39;
              </p>
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-bold font-mono uppercase tracking-widest text-muted-foreground">
              FAQ
            </h2>
            <p className="text-2xl sm:text-3xl font-bold text-foreground">
              Frequently Asked Questions
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {faqs.map((faq, idx) => (
              <div key={idx} className="rounded-xl border border-border bg-card p-5 space-y-2 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors">
                <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
                  <span className="text-muted-foreground font-mono text-xs">Q.</span>
                  {faq.q}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed pl-5">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 pt-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Ready to Upgrade Your Link Management?
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
            Join content creators, marketers, and developers who rely on TTech Link for fast, reliable, and trackable links with zero hidden fees.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/signup">
              <Button size="lg" className="w-full sm:w-auto gap-2 rounded-xl text-xs font-semibold shadow-xs">
                <span>Create Free Account</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/url-shortener">
              <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-xl text-xs font-medium">
                <span>Shorten as Guest</span>
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
