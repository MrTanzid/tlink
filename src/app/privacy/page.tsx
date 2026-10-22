import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how TTech Link collects, protects, and handles personal and analytic data with strict privacy safeguards.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="space-y-4 mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Privacy Policy
          </h1>
          <p className="text-xs text-muted-foreground">
            Last Updated: October 2026 • Effective Date: October 2026
          </p>
        </div>

        <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-muted-foreground space-y-6 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-foreground">1. Introduction</h2>
            <p>
              TTech Link (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates the URL shortening platform accessible at this domain. We respect your privacy and are committed to safeguarding personal information while providing link management and click analytics.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-foreground">2. Information We Collect</h2>
            <p>
              <strong>A. User Account Information:</strong> When you register an account, we collect your email address and authentication credentials managed securely through Supabase Auth.
            </p>
            <p>
              <strong>B. Link Content:</strong> We store the destination URLs you submit, generated short codes, custom aliases, titles, and organizational tags.
            </p>
            <p>
              <strong>C. Redirection & Click Analytics Data:</strong> When someone visits a shortened link, our redirect engine records minimal metadata necessary to provide campaign analytics:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Timestamp of the redirect event</li>
              <li>Approximate country code (derived from CDN edge headers)</li>
              <li>Referrer hostname (the website where the link was clicked)</li>
              <li>Device category (Desktop, Mobile, Tablet)</li>
              <li>Browser family and Operating System family</li>
              <li>Bot or preview crawler classification</li>
            </ul>
            <p>
              <strong>We do not store full IP addresses</strong> in our click events table by default to prevent invasive visitor tracking.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-foreground">3. How We Use Data</h2>
            <p>
              We process data solely to:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Resolve and redirect short links to their destinations.</li>
              <li>Display aggregated analytics charts to link creators.</li>
              <li>Detect automated abuse, phishing, spam, and malicious redirect chains.</li>
              <li>Enforce rate limits and protect system infrastructure.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-foreground">4. Data Retention & Account Deletion</h2>
            <p>
              Registered users have the right to request deletion of their account and associated links at any time. When a link is deleted, all associated click events and metadata are permanently removed from our active database via cascading delete.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-foreground">5. Contact Information</h2>
            <p>
              If you have any questions or data privacy requests, please contact our privacy compliance officer at <span className="font-mono text-primary">privacy@ttechlink.internal</span>.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

