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
  CheckCircle2,
  XCircle,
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
  CheckCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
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

  const comparisonFeatures = [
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
      feature: "Lossless Vector SVG & PNG QR Codes",
      tlink: "Included Free",
      bitly: "Watermarked / Paid",
      dub: "Paid tiers only",
      tinyurl: "Raster only",
    },
    {
      feature: "A/B Traffic Splitting (50/50)",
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
      feature: "Broken-Link Autopilot Lite Monitor",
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

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* HERO SECTION WITH STUDIO */}
        <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28 border-b border-border/60 bg-gradient-to-b from-primary/[0.04] via-background to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold animate-in fade-in">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Cutting-Edge Link Intelligence • 100% Free</span>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.12]">
                Shorten. Split Test. <br className="hidden sm:inline" />
                <span className="text-primary">Protect & Optimize.</span>
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                A modern URL shortener built for developers, creators, and marketers. Featuring 50/50 A/B traffic splitting, link health autopilot, version history undo, and live threat protection.
              </p>
            </div>

            {/* Hero Studio Component (Tabs: Instant Shorten, A/B Split, Threat Scanner) */}
            <div className="pt-2">
              <HeroStudio />
            </div>

            {/* Trust highlights */}
            <div className="pt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                <span>Sub-100ms Redirections</span>
              </div>
              <div className="flex items-center gap-2">
                <GitFork className="h-4 w-4 text-indigo-500" />
                <span>50/50 A/B Traffic Splitting</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-emerald-500" />
                <span>Autopilot Outage Detection</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="h-4 w-4 text-amber-500" />
                <span>1-Click Version Restore</span>
              </div>
            </div>
          </div>
        </section>

        {/* CUTTING-EDGE FEATURES (ZERO PAID APIS) */}
        <section className="py-20 border-b border-border bg-card/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                <span>Free Advanced Intelligence</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                Features Other Platforms Charge $30+/Month For
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Engineered from the ground up without third-party paywalls. All cutting-edge tools included in your free account.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Feature 1: Link Autopilot Lite */}
              <div className="p-6 rounded-2xl border border-border bg-card space-y-3.5 hover:border-emerald-500/40 transition-colors">
                <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Activity className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-base">Link Autopilot Lite</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Automatically test your destination URLs for 404 dead ends, server errors (5xx), and sluggish response times. Never send valuable campaign traffic to a broken page again.
                </p>
                <div className="pt-1 flex items-center gap-2 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Proactive Health Alerts</span>
                </div>
              </div>

              {/* Feature 2: Destination History & Undo */}
              <div className="p-6 rounded-2xl border border-border bg-card space-y-3.5 hover:border-amber-500/40 transition-colors">
                <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <RotateCcw className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-base">1-Click Destination Undo</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Every time you update a destination URL, a historical snapshot is archived. Revert to any earlier version with one click without paying for expensive history add-ons.
                </p>
                <div className="pt-1 flex items-center gap-2 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Lossless Version Snapshots</span>
                </div>
              </div>

              {/* Feature 3: A/B Traffic Splitting */}
              <div className="p-6 rounded-2xl border border-border bg-card space-y-3.5 hover:border-indigo-500/40 transition-colors">
                <div className="h-10 w-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <GitFork className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-base">A/B Traffic Splitting</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Split visitors 50/50 between two landing pages with a single short link. Compare click-through rates and pick conversion winners without setting up third-party A/B software.
                </p>
                <div className="pt-1 flex items-center gap-2 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Automated Winner Tracking</span>
                </div>
              </div>

              {/* Feature 4: Free Link Safety Checker */}
              <div className="p-6 rounded-2xl border border-border bg-card space-y-3.5 hover:border-rose-500/40 transition-colors">
                <div className="h-10 w-10 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-base">Free Link Threat Scanner</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Evaluate destination URLs against phishing heuristics, malicious TLD registries, SSL certificates, and server security headers (HSTS, CSP) prior to clicking.
                </p>
                <div className="pt-1 flex items-center gap-2 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Heuristic Malware Audit</span>
                </div>
              </div>

              {/* Feature 5: Smart Analytics Insights */}
              <div className="p-6 rounded-2xl border border-border bg-card space-y-3.5 hover:border-primary/40 transition-colors">
                <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-base">Smart Analytics Insights</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Rule-based algorithms evaluate your click patterns in real time to highlight viral traffic surges, unexpected drops, referral drivers, and mobile-heavy audiences.
                </p>
                <div className="pt-1 flex items-center gap-2 text-[11px] font-semibold text-primary">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Actionable Growth Advice</span>
                </div>
              </div>

              {/* Feature 6: Vector QR Studio */}
              <div className="p-6 rounded-2xl border border-border bg-card space-y-3.5 hover:border-purple-500/40 transition-colors">
                <div className="h-10 w-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <QrCode className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-base">Vector QR Code Designer</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Generate print-ready vector SVG and high-resolution PNG codes with color palettes and error correction (L, M, Q, H). Test using our smartphone viewfinder simulator.
                </p>
                <div className="pt-1 flex items-center gap-2 text-[11px] font-semibold text-purple-600 dark:text-purple-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Lossless SVG Exports</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SMART INSIGHTS INTERACTIVE PREVIEW */}
        <section className="py-20 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-primary">
                Intelligence Engine
              </h2>
              <p className="text-2xl sm:text-3xl font-extrabold text-foreground">
                Actionable Insights, Not Just Empty Numbers
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                TTech Link evaluates your click telemetry using built-in pattern rules to deliver clear strategic takeaways.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <div className="p-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.03] space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-[10px] text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                    Traffic Spike Detected
                  </Badge>
                  <Sparkles className="h-4 w-4 text-emerald-500" />
                </div>
                <h4 className="font-bold text-foreground text-sm">Viral Traffic Surge</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Clicks today are <span className="font-semibold text-emerald-600 dark:text-emerald-400">3.4x higher</span> than your 7-day average. Your post or campaign is gaining rapid momentum.
                </p>
                <div className="pt-2 border-t border-border flex items-start gap-1.5 text-[11px] text-primary">
                  <Lightbulb className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                  <span>Capitalize by cross-posting to other social channels while momentum is high.</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-indigo-500/30 bg-indigo-500/[0.03] space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-[10px] text-indigo-600 dark:text-indigo-400 border-indigo-500/30">
                    Audience Demographics
                  </Badge>
                  <Smartphone className="h-4 w-4 text-indigo-500" />
                </div>
                <h4 className="font-bold text-foreground text-sm">Mobile Audience Dominance</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Over <span className="font-semibold text-indigo-600 dark:text-indigo-400">76% of visitors</span> are on mobile smartphones. Desktop traffic represents under 24%.
                </p>
                <div className="pt-2 border-t border-border flex items-start gap-1.5 text-[11px] text-primary">
                  <Lightbulb className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                  <span>Ensure your landing page has fast mobile load times and touch-friendly CTA buttons.</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-amber-500/30 bg-amber-500/[0.03] space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-[10px] text-amber-600 dark:text-amber-400 border-amber-500/30">
                    Autopilot Health Check
                  </Badge>
                  <Activity className="h-4 w-4 text-amber-500" />
                </div>
                <h4 className="font-bold text-foreground text-sm">Sub-100ms Target Latency</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Autopilot verified your target server response in <span className="font-semibold text-amber-600 dark:text-amber-400">42ms</span> with HTTP 200 OK. No redirect loops detected.
                </p>
                <div className="pt-2 border-t border-border flex items-start gap-1.5 text-[11px] text-primary">
                  <Lightbulb className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                  <span>Your destination page is healthy and ready for high-concurrency traffic.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRANSPARENT COMPARISON MATRIX */}
        <section className="py-20 border-b border-border bg-card/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-primary">
                Honest Comparison
              </h2>
              <p className="text-2xl sm:text-3xl font-extrabold text-foreground">
                TTech Link vs. Traditional Shorteners
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                See why developers and creators are leaving restrictive, expensive subscription tiers behind.
              </p>
            </div>

            <div className="max-w-5xl mx-auto rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-muted/60 border-b border-border text-[11px] font-bold text-foreground">
                    <tr>
                      <th className="px-5 py-4">Feature</th>
                      <th className="px-5 py-4 text-primary bg-primary/5 font-extrabold">
                        TTech Link (Free)
                      </th>
                      <th className="px-5 py-4 text-muted-foreground">Bitly ($35/mo)</th>
                      <th className="px-5 py-4 text-muted-foreground">Dub ($24/mo)</th>
                      <th className="px-5 py-4 text-muted-foreground">TinyURL ($12/mo)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {comparisonFeatures.map((row, idx) => (
                      <tr key={idx} className="hover:bg-muted/10 transition-colors">
                        <td className="px-5 py-3.5 font-medium text-foreground">
                          {row.feature}
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-primary bg-primary/5 flex items-center gap-1.5">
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
          </div>
        </section>

        {/* DEVELOPER API SHOWCASE */}
        <section className="py-20 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-semibold">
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
                  <Button variant="outline" size="sm" className="gap-1.5 shrink-0 text-xs">
                    <span>Generate API Key</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>

              {/* Code snippet block */}
              <div className="rounded-xl border border-border bg-muted/40 p-4 font-mono text-xs overflow-x-auto text-foreground">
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
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-20 border-b border-border bg-card/20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-primary">
                FAQ
              </h2>
              <p className="text-2xl sm:text-3xl font-extrabold text-foreground">
                Frequently Asked Questions
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="rounded-xl border border-border bg-card p-5 space-y-2">
                  <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
                    <span className="text-primary font-mono text-xs">Q.</span>
                    {faq.q}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed pl-5">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="py-20 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
              Ready to Upgrade Your Link Strategy?
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
              Join content creators, marketers, and developers who rely on TTech Link for fast, reliable, and trackable links with zero hidden fees.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto gap-2">
                  <span>Create Free Account</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/url-shortener">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <span>Shorten as Guest</span>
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
