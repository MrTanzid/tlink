import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Link from "next/link";
import { ShieldAlert, FileText, Mail, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | TLink",
  description:
    "Review the Terms of Service and Acceptable Use Policy governing your access and use of the TLink URL management platform (https://tlink.bond).",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main id="main-content" className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-10">
        <div className="space-y-4 border-b border-border pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-surface-2 text-foreground border border-border">
            <FileText className="w-3.5 h-3.5 text-palette-lime" />
            <span>Acceptable Use & User Agreement</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Terms of Service
          </h1>
          <p className="text-xs text-muted-foreground">
            Last Updated: October 2026 • Effective Date: October 2026 • Platform: <span className="font-mono text-foreground">https://tlink.bond</span>
          </p>
        </div>

        <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-muted-foreground space-y-8 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">1. Agreement to Terms</h2>
            <p>
              These Terms of Service constitute a legally binding agreement between you and <strong>TLink</strong> (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), operating at{" "}
              <a href="https://tlink.bond" className="text-primary hover:underline font-mono">
                https://tlink.bond
              </a>{" "}
              as part of the{" "}
              <a href="https://ttech.bond" target="_blank" rel="noreferrer" className="text-foreground hover:underline font-semibold inline-flex items-center gap-1">
                TTech online utility suite <ExternalLink className="w-3 h-3" />
              </a>
              .
            </p>
            <p>
              By accessing our website, creating short links, generating QR codes, or building link-in-bio pages, you agree to comply with and be bound by these Terms. If you do not agree, you must immediately discontinue use of TLink.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">2. Permissible Use & Acceptable Use Policy</h2>
            <p>
              TLink is provided to facilitate legitimate, safe, and transparent URL redirection and marketing communications. You agree that you will not use TLink to create or distribute links that:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Phishing & Credential Theft:</strong> Direct visitors to deceptive login portals, bank impersonation pages, fake tech support scams, or any attempt to harvest sensitive credentials.
              </li>
              <li>
                <strong>Malware & Exploit Delivery:</strong> Deliver trojans, ransomware, spyware, backdoors, drive-by downloads, or software that executes without informed user consent.
              </li>
              <li>
                <strong>Spam & Unsolicited Messaging:</strong> Send bulk unsolicited emails (SPAM), automated SMS spam, or manipulate search engine ranking through blackhat link networks.
              </li>
              <li>
                <strong>Illegal, Harmful, or Abusive Content:</strong> Promote illegal drugs, firearms trafficking, child sexual abuse material (CSAM), hate speech, terrorism, non-consensual pornography, or violence.
              </li>
              <li>
                <strong>Infrastructure Attacks:</strong> Perform Server-Side Request Forgery (SSRF) against internal addresses (127.0.0.1, 169.254.169.254, RFC 1918), denial-of-service floods, or unauthorized vulnerability probing.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">3. Link Moderation & Immediate Termination</h2>
            <p>
              To maintain the integrity of our domain and protect web visitors, TLink reserves the unconditional right to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Disable, suspend, or delete any short link, alias, or user account without prior notice if it is found or suspected to violate our Acceptable Use Policy.</li>
              <li>Cooperate fully with legitimate law enforcement agencies, cybersecurity registries, and Google Safe Browsing authorities investigating online fraud or abuse.</li>
              <li>Block abusive IP addresses and submit offending domains to public threat feeds.</li>
            </ul>
            <p>
              If your link is flagged or you wish to report an abusive link, please use our dedicated{" "}
              <Link href="/report-abuse" className="text-primary hover:underline font-semibold">
                Report Abuse Form
              </Link>{" "}
              or email{" "}
              <a href="mailto:support@tlink.bond" className="text-primary hover:underline font-mono">
                support@tlink.bond
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">4. Intellectual Property & DMCA Copyright Notice</h2>
            <p>
              You retain all ownership rights to the original content you link to. TLink does not claim ownership of user-submitted destination URLs.
            </p>
            <p>
              If you believe a link shortened on TLink infringes your intellectual property or copyright, you may submit a formal DMCA takedown request to our designated agent at <span className="font-mono text-foreground font-semibold">support@tlink.bond</span> with identifying details and proof of ownership.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">5. Disclaimer of Warranties</h2>
            <p>
              TLink is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without warranties of any kind, whether express or implied. While we strive for 99.9% uptime, rapid sub-100ms redirection, and continuous service availability, we make no guarantees that our services will be error-free or uninterrupted.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">6. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by applicable law, TLink, its operators, and the TTech team shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits, data, goodwill, or business interruption arising out of your access or inability to access our services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">7. Modifications to Terms</h2>
            <p>
              We reserve the right to revise these Terms of Service at our discretion. Significant changes will be reflected with an updated &quot;Last Updated&quot; date at the top of this document. Continued use of TLink following updates constitutes your acceptance of the revised Terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">8. Contact Information</h2>
            <p>
              For legal inquiries, copyright notices, or questions regarding these Terms, please contact us:
            </p>
            <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
              <p className="font-semibold text-foreground">TLink Legal & Compliance</p>
              <p>Website: <span className="font-mono">https://tlink.bond</span></p>
              <p>Email: <a href="mailto:support@tlink.bond" className="font-semibold text-primary hover:underline">support@tlink.bond</a></p>
              <p>Parent Network: <a href="https://ttech.bond" target="_blank" rel="noreferrer" className="text-foreground hover:underline">TTech (https://ttech.bond)</a></p>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
