import Link from "next/link";
import { ShieldAlert, ExternalLink, Mail } from "lucide-react";
import { Logo } from "@/components/ui/logo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-surface-1/50 text-muted-foreground text-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="md" />

            <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
              Simple, fast, and privacy-first URL shortener with free vector QR codes, link-in-bio pages, UTM builder, and real-time click insights. Part of the <a href="https://ttech.bond" target="_blank" rel="noreferrer" className="text-foreground hover:underline font-medium">TTech online utility suite</a>.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3 text-xs">
              <a
                href="https://ttech.bond"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>TTech Hub</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <span className="text-border">•</span>
              <a
                href="https://ttech.bond/tools"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>410+ Free Tools</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <span className="text-border">•</span>
              <a
                href="mailto:support@tlink.bond"
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="h-3 w-3" />
                <span>support@tlink.bond</span>
              </a>
            </div>
          </div>

          {/* Column 1: Free Tools */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider font-semibold text-foreground mb-3">
              Free Tools
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/url-shortener" className="hover:text-foreground transition-colors">
                  URL Shortener
                </Link>
              </li>
              <li>
                <Link href="/qr-code-generator" className="hover:text-foreground transition-colors">
                  Vector QR Studio
                </Link>
              </li>
              <li>
                <Link href="/utm-builder" className="hover:text-foreground transition-colors">
                  GA4 UTM Builder
                </Link>
              </li>
              <li>
                <Link href="/bulk-url-shortener" className="hover:text-foreground transition-colors">
                  Bulk CSV Shortener
                </Link>
              </li>
              <li>
                <Link href="/safety-checker" className="hover:text-foreground transition-colors">
                  Link Safety &amp; Expander
                </Link>
              </li>
              <li>
                <Link href="/link-in-bio" className="hover:text-foreground transition-colors">
                  Link-in-Bio Builder
                </Link>
              </li>
              <li>
                <Link href="/app-store-link-generator" className="hover:text-foreground transition-colors">
                  App Store Smart Link
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Resources & Company */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider font-semibold text-foreground mb-3">
              Resources
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/features" className="hover:text-foreground transition-colors">
                  Platform Features
                </Link>
              </li>
              <li>
                <Link href="/bitly-alternative" className="hover:text-foreground transition-colors">
                  Bitly Free Alternative
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-foreground transition-colors">
                  Developer API &amp; Docs
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-foreground transition-colors">
                  Engineering Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-foreground transition-colors">
                  FAQ &amp; Guides
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-foreground transition-colors">
                  About TLink
                </Link>
              </li>
              <li>
                <Link href="/help" className="hover:text-foreground transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Trust & Legal */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider font-semibold text-foreground mb-3">
              Trust &amp; Legal
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/privacy" className="hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-foreground transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/dmca" className="hover:text-foreground transition-colors">
                  DMCA &amp; Copyright
                </Link>
              </li>
              <li>
                <Link
                  href="/report-abuse"
                  className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-medium hover:underline"
                >
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>Report Abuse</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 mt-12 border-t border-border flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
          <p>© {currentYear} TLink. All rights reserved. A free utility by <a href="https://ttech.bond" target="_blank" rel="noreferrer" className="text-foreground hover:underline font-medium">TTech</a>.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono">https://tlink.bond</span>
            <span className="text-border">•</span>
            <a href="mailto:support@tlink.bond" className="hover:text-foreground transition-colors">
              support@tlink.bond
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
