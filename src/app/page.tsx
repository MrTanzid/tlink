import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroShortener } from "@/components/links/hero-shortener";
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
  Layers,
  Compass,
  FileSpreadsheet,
  MousePointerClick,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const faqs = [
    {
      q: "Can I shorten URLs without registering an account?",
      a: "Yes! TTech Link allows guest visitors to shorten valid HTTP and HTTPS links immediately with instant QR code generation.",
    },
    {
      q: "What advantages do I get with a free registered account?",
      a: "Registered accounts allow you to create custom aliases, set expiration dates, configure max click limits, view detailed analytics (countries, devices, referrers), edit destination URLs later, organize links with tags, and export data to CSV.",
    },
    {
      q: "How does TTech Link protect visitors from malicious websites?",
      a: "We maintain an active domain blocklist, prevent Server-Side Request Forgery (SSRF) against private IPs, block malware protocols, and provide a 24/7 abuse reporting workflow for community safety.",
    },
    {
      q: "Are the QR codes really free to download in high quality?",
      a: "Yes! You can customize foreground and background colors, adjust error-correction levels, and download vector SVG and raster PNG files without any watermarks or subscriptions.",
    },
    {
      q: "How are click analytics tracked?",
      a: "Every valid redirection records the timestamp, country, referrer domain, browser family, and device category. We prioritize user privacy and do not record full IP addresses.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28 border-b border-border/60 bg-gradient-to-b from-primary/[0.04] via-background to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold animate-in fade-in">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Modern Link Intelligence Platform</span>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.15]">
                Shorten Links. Track Clicks. <br className="hidden sm:inline" />
                <span className="text-primary">Share Smarter.</span>
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Create short links in seconds, manage your URLs, generate custom QR codes, and understand how people interact with your content.
              </p>
            </div>

            {/* Interactive Hero Shortener Form */}
            <div className="pt-2">
              <HeroShortener />
            </div>

            {/* Trust highlights */}
            <div className="pt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                <span>Sub-100ms Redirection</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>SSRF & Malware Protection</span>
              </div>
              <div className="flex items-center gap-2">
                <QrCode className="h-4 w-4 text-indigo-500" />
                <span>Free Vector QR Downloads</span>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 border-b border-border bg-card/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-primary">
                Effortless Workflow
              </h2>
              <p className="text-2xl sm:text-3xl font-extrabold text-foreground">
                Three Simple Steps to Smarter Links
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="rounded-2xl border border-border bg-card p-6 space-y-3 relative">
                <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary font-bold flex items-center justify-center text-sm">
                  01
                </div>
                <h3 className="text-lg font-bold text-foreground">Paste Your Long URL</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Enter any valid HTTP or HTTPS destination link. Add optional custom aliases or tags to tailor your short link for campaigns.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 space-y-3 relative">
                <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary font-bold flex items-center justify-center text-sm">
                  02
                </div>
                <h3 className="text-lg font-bold text-foreground">Generate & Customize</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Our system verifies link safety, allocates a unique short code, and generates a downloadable vector QR code in real-time.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 space-y-3 relative">
                <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary font-bold flex items-center justify-center text-sm">
                  03
                </div>
                <h3 className="text-lg font-bold text-foreground">Analyze & Optimize</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Share your link anywhere. Watch real-time click counts, visitor countries, referrer sources, and browser metrics accumulate in your dashboard.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-20 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-primary">
                Built for Growth
              </h2>
              <p className="text-2xl sm:text-3xl font-extrabold text-foreground">
                All the Link Tools You Need in One Platform
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl border border-border bg-card space-y-3 hover:border-primary/40 transition-colors">
                <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-primary flex items-center justify-center">
                  <Zap className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-base">Ultra-Fast Redirections</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Reliable HTTP 307 redirects powered by modern cloud infrastructure deliver low latency without delay.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-border bg-card space-y-3 hover:border-primary/40 transition-colors">
                <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <QrCode className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-base">Custom QR Codes</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Create color-customized QR codes with contrast validation and download high-resolution SVG and PNG formats for print.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-border bg-card space-y-3 hover:border-primary/40 transition-colors">
                <div className="h-10 w-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-base">Privacy-Friendly Analytics</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Track countries, referrer hostnames, devices, and browser types without invasive browser fingerprinting or storing full IP addresses.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-border bg-card space-y-3 hover:border-primary/40 transition-colors">
                <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-base">Bulk URL Shortening</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Shorten up to 50 links simultaneously by uploading a CSV spreadsheet or pasting a batch list with independent row error reports.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-border bg-card space-y-3 hover:border-primary/40 transition-colors">
                <div className="h-10 w-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-base">UTM Campaign Builder</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Build Google Analytics-compatible campaign URLs with source, medium, and campaign tags, and shorten them in one seamless flow.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-border bg-card space-y-3 hover:border-primary/40 transition-colors">
                <div className="h-10 w-10 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-base">Security & Abuse Controls</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Prevent SSRF attacks, block private IP exploits, protect against CSV injection, and moderate abusive links via dedicated admin queues.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Analytics Preview (Clearly Labeled as Sample Data) */}
        <section className="py-20 border-b border-border bg-card/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted text-muted-foreground font-mono text-[11px]">
                <span>Sample Data Illustration</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                Understand Every Click
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Actionable metrics at your fingertips. Discover where your audience is clicking from and what channels deliver real engagement.
              </p>
            </div>

            {/* Illustrative Dashboard Card */}
            <div className="max-w-4xl mx-auto rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-muted/40 border border-border">
                  <p className="text-[11px] text-muted-foreground uppercase font-semibold">Total Clicks</p>
                  <p className="text-2xl font-bold text-foreground mt-1">24,580</p>
                  <p className="text-[10px] text-emerald-500 font-medium mt-0.5">+14% this week</p>
                </div>
                <div className="p-4 rounded-xl bg-muted/40 border border-border">
                  <p className="text-[11px] text-muted-foreground uppercase font-semibold">Unique Visitors</p>
                  <p className="text-2xl font-bold text-foreground mt-1">18,290</p>
                  <p className="text-[10px] text-emerald-500 font-medium mt-0.5">Est. distinct humans</p>
                </div>
                <div className="p-4 rounded-xl bg-muted/40 border border-border">
                  <p className="text-[11px] text-muted-foreground uppercase font-semibold">Top Country</p>
                  <p className="text-2xl font-bold text-foreground mt-1">United States</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">48% of total traffic</p>
                </div>
                <div className="p-4 rounded-xl bg-muted/40 border border-border">
                  <p className="text-[11px] text-muted-foreground uppercase font-semibold">Top Referrer</p>
                  <p className="text-2xl font-bold text-foreground mt-1">twitter.com</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Social campaign</p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-border bg-background space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">Traffic Trend (Last 7 Days)</span>
                  <span className="text-[11px] text-muted-foreground">Sample Analytics Graph</span>
                </div>
                <div className="h-32 flex items-end gap-2 sm:gap-4 pt-4">
                  {[35, 45, 60, 50, 85, 75, 95].map((val, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                      <div
                        className="w-full bg-primary/80 hover:bg-primary rounded-t transition-all"
                        style={{ height: `${val}%` }}
                      />
                      <span className="text-[10px] text-muted-foreground">
                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][idx]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits of Free User Accounts */}
        <section className="py-20 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-primary">
                Registered Benefits
              </h2>
              <p className="text-2xl sm:text-3xl font-extrabold text-foreground">
                Take Full Control of Your Short Links
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Sign up for free in 30 seconds to unlock advanced link management tools.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="flex gap-4 p-5 rounded-xl border border-border bg-card">
                <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-500 shrink-0 flex items-center justify-center font-bold">
                  ✓
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-foreground text-sm">Editable Destinations</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Update where your link points even after printing brochures or publishing a tweet without breaking your short URL.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-xl border border-border bg-card">
                <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-500 shrink-0 flex items-center justify-center font-bold">
                  ✓
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-foreground text-sm">Custom Branded Aliases</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Claim custom slugs like <code className="text-primary font-mono font-semibold">/portfolio</code> or <code className="text-primary font-mono font-semibold">/summer-sale</code> to maximize click-through rates.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-xl border border-border bg-card">
                <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-500 shrink-0 flex items-center justify-center font-bold">
                  ✓
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-foreground text-sm">Expiration & Click Caps</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Set links to expire on a specific calendar date or shut down automatically once a maximum number of clicks is fulfilled.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-xl border border-border bg-card">
                <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-500 shrink-0 flex items-center justify-center font-bold">
                  ✓
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-foreground text-sm">Secure Password Protection</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Lock sensitive links with a password so only authorized individuals with the key can unlock and access the destination.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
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

        {/* Call to action */}
        <section className="py-20 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
              Ready to Upgrade Your Link Strategy?
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
              Join content creators, marketers, and developers who rely on TTech Link for fast, reliable, and trackable links.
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
                  <span>Shorten a Link as Guest</span>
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
