import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Link from "next/link";
import { ShieldCheck, Lock, Mail, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | TLink",
  description:
    "Learn how TLink (https://tlink.bond) protects your privacy with zero tracking cookies, minimal data collection, and strict GDPR and CCPA compliance.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main id="main-content" className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-10">
        <div className="space-y-4 border-b border-border pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            <Lock className="w-3.5 h-3.5" />
            <span>Zero Tracking Cookies & GDPR Compliant</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Privacy Policy
          </h1>
          <p className="text-xs text-muted-foreground">
            Last Updated: November 2026 • Effective Date: November 2026 • Canonical Domain: <span className="font-mono text-foreground">https://tlink.bond</span>
          </p>
        </div>

        <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-muted-foreground space-y-8 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">1. Introduction & Overview</h2>
            <p>
              Welcome to <strong>TLink</strong> (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), accessible at{" "}
              <a href="https://tlink.bond" className="text-primary hover:underline font-mono">
                https://tlink.bond
              </a>
              . TLink is an online link management utility operated by the team behind{" "}
              <a href="https://ttech.bond" target="_blank" rel="noreferrer" className="text-foreground hover:underline font-semibold inline-flex items-center gap-1">
                TTech <ExternalLink className="w-3 h-3" />
              </a>
              .
            </p>
            <p>
              We firmly believe that essential web utilities should respect user privacy. We do not sell user data, we do not deploy invasive advertising trackers, and we strictly minimize data collection to what is essential to shorten, route, and protect web links.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">2. Information We Collect</h2>
            <p>
              <strong>A. Account & Profile Data:</strong> If you register a free account, we store your email address and authentication credentials securely encrypted via our authentication provider (Supabase Auth). We never share or sell your email address.
            </p>
            <p>
              <strong>B. Link Information:</strong> When you shorten a link, we store the destination URL, generated short code, optional custom alias, link title, and creation timestamp.
            </p>
            <p>
              <strong>C. Redirection Telemetry (Click Statistics):</strong> When a visitor clicks a shortened link, our serverless edge router processes minimal, privacy-friendly metadata to generate aggregated click charts for the link creator:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Timestamp of the click event (UTC).</li>
              <li>Approximate country (derived at edge from CDN headers, without storing precise GPS or street address).</li>
              <li>Referrer domain (e.g. twitter.com, google.com).</li>
              <li>General device category (Mobile, Desktop, Tablet) and browser family.</li>
              <li>Classification of whether the request originated from a known social preview bot (e.g. Discord, Slack, Twitterbot).</li>
            </ul>
            <p className="p-3.5 rounded-xl bg-surface-2 border border-border text-foreground text-xs">
              <strong>Zero Persistent Cookies:</strong> We do NOT place tracking cookies or third-party advertising identifiers on the devices of visitors who click your shortened links.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">3. How We Use Collected Data</h2>
            <p>The information we collect is strictly used for the following legitimate purposes:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To route visitors swiftly to their intended destination URLs.</li>
              <li>To provide link owners with aggregated, anonymized click metrics.</li>
              <li>To detect and block abusive activities, such as phishing scams, malware distribution, and automated bots.</li>
              <li>To maintain the stability, performance, and security of our edge infrastructure.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">4. Data Sharing & Third-Party Processors</h2>
            <p>
              We do not sell, rent, or trade your personal data. We only utilize trusted infrastructure sub-processors essential for hosting and operating the platform:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Supabase:</strong> Encrypted database hosting and user authentication (Row-Level Security enforced).</li>
              <li><strong>Upstash Redis:</strong> High-speed distributed caching and rate limiting to prevent denial-of-service attacks.</li>
              <li><strong>Vercel / Cloudflare:</strong> Global CDN and edge compute infrastructure.</li>
              <li><strong>Google Analytics &amp; Google AdSense (Web Portal Only):</strong> Aggregate traffic measurement and non-intrusive ad support on web pages (never injected into short-link redirects).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">6. Your Privacy Rights (GDPR & CCPA/CPRA)</h2>
            <p>
              Regardless of your jurisdiction, we extend full data transparency and control to all users:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Right of Access & Portability:</strong> You can view all links and export your click statistics to CSV at any time from your account dashboard.</li>
              <li><strong>Right to Deletion:</strong> You can delete individual links or delete your entire account. Deletion immediately triggers a cascading purge of all associated click events.</li>
              <li><strong>Right to Rectification:</strong> You can update link destinations and titles anytime.</li>
              <li><strong>Non-Discrimination:</strong> We will never penalize or charge you for exercising your privacy rights.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">7. Data Security Safeguards</h2>
            <p>
              All traffic to and from <span className="font-mono">https://tlink.bond</span> is encrypted in transit using Transport Layer Security (TLS 1.3 / SSL). API access keys are hashed with cryptographically secure SHA-256 before storage.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">8. Contact Our Privacy Team</h2>
            <p>
              If you have any questions about this Privacy Policy, wish to exercise your legal data rights, or have privacy concerns, please contact our team:
            </p>
            <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
              <p className="font-semibold text-foreground">TLink Privacy & Data Protection</p>
              <p>Canonical Domain: <span className="font-mono">https://tlink.bond</span></p>
              <p>Official Support Email:{" "}
                <a href="mailto:support@tlink.bond" className="font-semibold text-primary hover:underline">
                  support@tlink.bond
                </a>
              </p>
              <p>Parent Organization: <a href="https://ttech.bond" target="_blank" rel="noreferrer" className="text-foreground hover:underline">TTech (https://ttech.bond)</a></p>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
