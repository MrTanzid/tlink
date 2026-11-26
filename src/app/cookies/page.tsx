import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Link from "next/link";
import { Cookie, ShieldCheck, CheckCircle2, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Cookie Policy | TLink",
  description:
    "Learn about TLink's (https://tlink.bond) strict zero-tracking cookie architecture and how we protect visitor privacy across all shortened links.",
  alternates: {
    canonical: "/cookies",
  },
};

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main id="main-content" className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-10">
        <div className="space-y-4 border-b border-border pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            <Cookie className="w-3.5 h-3.5" />
            <span>Privacy-First Cookie Disclosure</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Cookie Policy
          </h1>
          <p className="text-xs text-muted-foreground">
            Last Updated: November 2026 • Platform: <span className="font-mono text-foreground">https://tlink.bond</span>
          </p>
        </div>

        <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-muted-foreground space-y-8 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">1. Our Zero-Tracking Philosophy</h2>
            <p>
              At <strong>TLink</strong> (<a href="https://tlink.bond" className="text-primary hover:underline font-mono">https://tlink.bond</a>), operated by the{" "}
              <a href="https://ttech.bond" target="_blank" rel="noreferrer" className="text-foreground hover:underline font-medium">
                TTech team
              </a>
              , we believe that web redirection should never compromise user privacy.
            </p>
            <p>
              Unlike legacy URL shorteners that implant persistent tracking cookies, sell behavioral browsing profiles to advertising networks, or deploy cross-site device fingerprinting, <strong>TLink does NOT place any tracking or advertising cookies on the devices of visitors who click shortened links.</strong>
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">2. What Cookies We Use</h2>
            <p>
              We only use strictly necessary first-party cookies essential for registered user sessions on our web application:
            </p>
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-2 border-b border-border font-mono uppercase text-foreground">
                  <tr>
                    <th className="px-4 py-3">Cookie Name</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Purpose</th>
                    <th className="px-4 py-3">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-4 py-3 font-mono font-semibold text-foreground">sb-auth-token</td>
                    <td className="px-4 py-3">Essential / First-party</td>
                    <td className="px-4 py-3">Maintains secure user login state for registered dashboard accounts (Supabase Auth).</td>
                    <td className="px-4 py-3">Session / 7 days</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono font-semibold text-foreground">theme</td>
                    <td className="px-4 py-3">Preference</td>
                    <td className="px-4 py-3">Stores your dark/light UI color scheme preference.</td>
                    <td className="px-4 py-3">1 year</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">3. Short-Link Redirects vs. Web Portal Analytics</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Zero Cookies on Short-Link Redirects:</strong> Visitors clicking shortened URLs (<span className="font-mono text-foreground">tlink.bond/&lt;slug&gt;</span>) receive an instant HTTP 307 redirect with zero tracking cookies, zero browser fingerprinting, and zero interstitial ad pages.</li>
              <li><strong>Web Portal Analytics &amp; Ad Support:</strong> On our web application pages (such as the homepage, tools, and blog), we use Google Analytics 4 (<span className="font-mono text-foreground">gtag.js</span>) and Google AdSense to measure aggregate site traffic and fund free infrastructure. You can manage or block these cookies via your browser settings or Google Ads Settings.</li>
              <li><strong>No Cross-Site Redirect Profiling:</strong> We never follow or profile where visitors browse after redirecting through a TLink short URL.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">5. Managing Your Cookie Preferences</h2>
            <p>
              You can control and disable cookies at any time via your browser settings. Most modern browsers (Chrome, Firefox, Safari, Edge, Brave) allow you to block all third-party cookies or delete existing cookies upon browser close. Please note that disabling essential cookies may prevent you from logging into your TLink dashboard account.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">6. Questions & Contact</h2>
            <p>
              If you have any questions regarding our cookie practices, please contact us at{" "}
              <a href="mailto:support@tlink.bond" className="font-semibold text-primary hover:underline">
                support@tlink.bond
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

