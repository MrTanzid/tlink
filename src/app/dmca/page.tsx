import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Link from "next/link";
import { ShieldCheck, Mail, AlertTriangle, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "DMCA & Copyright Policy | TLink",
  description:
    "Review TLink's Digital Millennium Copyright Act (DMCA) notice procedure and instructions for reporting copyright infringements on https://tlink.bond.",
  alternates: {
    canonical: "/dmca",
  },
};

export default function DmcaPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main id="main-content" className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-10">
        <div className="space-y-4 border-b border-border pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-surface-2 text-foreground border border-border">
            <ShieldCheck className="w-3.5 h-3.5 text-palette-lime" />
            <span>Intellectual Property Protection</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            DMCA & Copyright Policy
          </h1>
          <p className="text-xs text-muted-foreground">
            Last Updated: October 2026 • Platform: <span className="font-mono text-foreground">https://tlink.bond</span>
          </p>
        </div>

        <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-muted-foreground space-y-8 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">1. Policy Overview</h2>
            <p>
              <strong>TLink</strong> (<a href="https://tlink.bond" className="text-primary hover:underline font-mono">https://tlink.bond</a>), operating as part of the{" "}
              <a href="https://ttech.bond" target="_blank" rel="noreferrer" className="text-foreground hover:underline font-medium">
                TTech suite of tools
              </a>
              , respects the intellectual property rights of others and adheres to the provisions of the United States Digital Millennium Copyright Act (DMCA, 17 U.S.C. § 512) and international copyright directives.
            </p>
            <p>
              TLink functions as an automated online URL shortening and redirection conduit. We do not host destination content on our servers; however, we promptly investigate and disable links that direct to infringing materials upon receipt of a compliant takedown notice.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">2. Designated DMCA Agent</h2>
            <p>
              Formal notices of claimed copyright infringement should be dispatched directly to our Designated Agent:
            </p>
            <div className="p-4 rounded-xl border border-border bg-card space-y-1 text-xs">
              <p className="font-semibold text-foreground">Designated Copyright Agent</p>
              <p>Platform: TLink (https://tlink.bond)</p>
              <p>Organization: TTech (https://ttech.bond)</p>
              <p>
                Email:{" "}
                <a href="mailto:support@tlink.bond?subject=DMCA%20Notice" className="font-mono font-semibold text-primary hover:underline">
                  support@tlink.bond
                </a>
              </p>
              <p className="text-muted-foreground">Subject Line: DMCA Takedown Notice</p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">3. Notice Requirements</h2>
            <p>
              To ensure prompt action, your written notification must include substantially the following information:
            </p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                A physical or electronic signature of a person authorized to act on behalf of the owner of an exclusive right that is allegedly infringed.
              </li>
              <li>
                Identification of the copyrighted work claimed to have been infringed, or a representative list of works if multiple works are covered by a single notification.
              </li>
              <li>
                Identification of the material that is claimed to be infringing, specifically including the exact <strong>TLink short URL</strong> (e.g. <span className="font-mono text-foreground">https://tlink.bond/xyz123</span>) to enable us to locate and disable the link.
              </li>
              <li>
                Information reasonably sufficient to permit us to contact you, such as an address, telephone number, and email address.
              </li>
              <li>
                A statement that you have a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law.
              </li>
              <li>
                A statement that the information in the notification is accurate, and under penalty of perjury, that you are authorized to act on behalf of the owner.
              </li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">4. Counter-Notification Procedure</h2>
            <p>
              If a link you created was disabled as a result of a DMCA notice and you believe the removal was mistaken or misidentified, you may submit a counter-notification to our Designated Agent containing your contact details, the disabled URL, and a statement consenting to the jurisdiction of the federal district court.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">5. Repeat Infringer Policy</h2>
            <p>
              In accordance with Section 512(i) of the DMCA, TLink maintains a strict policy to suspend and terminate the accounts of users who are found to be repeat copyright infringers.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

