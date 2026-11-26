import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FaqExplorer, FaqItem } from "@/components/faq/faq-explorer";

const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Routing",
    q: "Can I shorten URLs without registering an account?",
    a: "Yes. TLink allows guest visitors to shorten valid HTTP and HTTPS links immediately with instant vector QR code generation without mandatory account creation. Guest links are permanent and enjoy the same fast edge routing speed as registered links.",
  },
  {
    id: "faq-2",
    category: "Routing",
    q: "Why does TLink use instant HTTP 307 temporary redirects?",
    a: "HTTP 301 responses are permanently cached by web browsers, which causes stale redirects if you ever update your destination URL, while HTTP 302 can mutate POST requests into GET. TLink pairs HTTP 307 temporary redirects with explicit no-cache headers so destination edits take effect immediately and HTTP methods stay intact.",
  },
  {
    id: "faq-2b",
    category: "Routing",
    q: "How do I detect visitor country and city from my shortened links?",
    a: "TLink automatically extracts ISO country codes and city names from incoming network headers at the edge. In your analytics dashboard, you can view live click distribution maps by country and metropolitan area, and configure geo-targeting rules to route visitors in different countries to dedicated landing pages.",
  },
  {
    id: "faq-2c",
    category: "Growth",
    q: "How does TLink smart link automation work?",
    a: "TLink combines edge routing with automated link tooling: smart slug suggestions derived from your target URL, context-aware device routing for iOS App Store and Google Play, and Link Autopilot health checks that detect broken 404/5xx destinations.",
  },
  {
    id: "faq-3",
    category: "Routing",
    q: "Will my shortened links ever expire or be deactivated unexpectedly?",
    a: "No. Shortened links on TLink are permanent by default and will not expire, degrade, or be purged unless you explicitly set an expiration date or delete the link in your dashboard.",
  },
  {
    id: "faq-4",
    category: "Growth",
    q: "How does 50/50 A/B Traffic Splitting work without a paid subscription?",
    a: "Our lightweight edge router alternates incoming visitors evenly between your landing page variants and records real-time conversion click shares directly in your database without requiring expensive third-party split-testing software.",
  },
  {
    id: "faq-5",
    category: "Growth",
    q: "What is Link Autopilot Lite and how does it detect broken pages?",
    a: "Autopilot Lite pings your destination URLs to detect 404 dead ends, server errors (5xx), and timeouts before your visitors experience broken links. Every destination change saves an immutable snapshot so you can restore an earlier working URL in one click.",
  },
  {
    id: "faq-6",
    category: "Privacy",
    q: "How does TLink provide click analytics without persistent redirect cookies?",
    a: "We collect aggregated country, city, referrer, device, and operating system telemetry on short-link clicks strictly from stateless HTTP headers. We never write tracking cookies or store full IP addresses on shortened link redirects, ensuring GDPR and CCPA compliance without cookie popups on your short links.",
  },
  {
    id: "faq-7",
    category: "Security",
    q: "How does TLink defend against malicious phishing and SSRF attacks?",
    a: "We validate every link against phishing heuristics, verify SSL/HSTS headers, resolve destination hostnames via DNS before outbound checks, and strictly block loopback addresses (127.0.0.1, ::1), cloud metadata endpoints (169.254.169.254), and private RFC 1918 IP ranges.",
  },
  {
    id: "faq-8",
    category: "QR Studio",
    q: "Are the QR codes really free to download in high-resolution vector SVG format?",
    a: "Yes. You can generate QR codes for URLs, Wi-Fi, vCards, email, or text, customize colors, add a center badge and bottom CTA label, adjust Reed-Solomon error correction levels (L, M, Q, H), and download lossless SVG and high-DPI PNG files without watermarks.",
  },
  {
    id: "faq-9",
    category: "Developer",
    q: "How do I authenticate with the Developer REST API?",
    a: "You can generate SHA-256 cryptographically protected API tokens directly in your Dashboard Settings. Include the token in the standard HTTP Authorization header: Authorization: Bearer YOUR_API_KEY.",
  },
  {
    id: "faq-10",
    category: "Developer",
    q: "How does TLink keep core tools free without charging monthly subscriptions?",
    a: "TLink runs on lightweight serverless infrastructure alongside the TTech tools ecosystem (https://ttech.bond). Shortened link redirects never display interstitial ads or tracking cookies; web portal pages may display non-intrusive ads to support free infrastructure.",
  },
];

export default function FaqPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main id="main-content" className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 w-full space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            Everything You Need to Know.
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Detailed technical and operational answers covering HTTP 307 edge redirection, security protocols, vector QR codes, and our free platform commitment.
          </p>
        </div>

        <FaqExplorer faqs={FAQS} />

        {/* Support Callout */}
        <div className="rounded-2xl border border-border bg-surface-1 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-bold text-foreground text-sm sm:text-base">Have a specialized technical question?</h2>
            <p className="text-xs text-muted-foreground">
              Review our developer documentation or reach out to our team directly.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Link href="/docs">
              <Button variant="outline" size="sm" className="text-xs font-medium">
                View Documentation
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="sm" className="text-xs font-semibold">
                Contact Team
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
