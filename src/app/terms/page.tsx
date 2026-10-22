import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and conditions governing the use of TTech Link URL shortening and link management platform.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="space-y-4 mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Terms of Service
          </h1>
          <p className="text-xs text-muted-foreground">
            Last Updated: October 2026 • Effective Date: October 2026
          </p>
        </div>

        <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-muted-foreground space-y-6 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-foreground">1. Acceptance of Terms</h2>
            <p>
              By accessing or using TTech Link, whether as a guest visitor or as a registered account holder, you agree to be bound by these Terms of Service and all applicable laws and regulations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-foreground">2. Permissible Use & Prohibited Activities</h2>
            <p>
              TTech Link is designed to shorten and track legitimate web links. You agree NOT to use the service to create or distribute links that:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Direct to phishing websites, credential harvesters, or deceptive login pages.</li>
              <li>Distribute malware, ransomware, spyware, trojans, or malicious payloads.</li>
              <li>Promote child sexual abuse material (CSAM), hate speech, harassment, or illegal acts.</li>
              <li>Circumvent security controls, launch Denial of Service (DoS) attacks, or attempt SSRF against internal networks.</li>
              <li>Send unsolicited bulk commercial email (SPAM).</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-foreground">3. Suspension & Termination</h2>
            <p>
              We reserve the right to suspend, disable, or delete any short link, alias, or account without prior notice if we identify violations of our security policies or receive verified abuse reports.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-foreground">4. Service Availability & Disclaimers</h2>
            <p>
              TTech Link is provided on an &quot;as-is&quot; and &quot;as-available&quot; basis. While we strive for high uptime and sub-100ms redirect performance, we do not warrant that service will be uninterrupted or error-free.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

