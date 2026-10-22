import Link from "next/link";
import { ShieldAlert, ExternalLink } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-surface-1/50 text-muted-foreground text-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link aria-label="TTech Link Home" className="inline-flex items-center group" href="/">
              <div className="inline-flex items-center gap-2.5 select-none">
                <div className="w-8 h-8 relative rounded-xl bg-foreground text-background flex items-center justify-center shadow-xs shrink-0 overflow-hidden group-hover:scale-105 transition-transform">
                  <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[68%] h-[68%]" aria-hidden="true">
                    <path d="M5 8.5C5 7.67157 5.67157 7 6.5 7H25.5C26.3284 7 27 7.67157 27 8.5V11C27 11.5523 26.5523 12 26 12H6C5.44772 12 5 11.5523 5 11V8.5Z" fill="currentColor" />
                    <path d="M13.5 13.5C13.5 12.9477 13.9477 12.5 14.5 12.5H17.5C18.0523 12.5 18.5 12.9477 18.5 13.5V23.5C18.5 24.3284 17.8284 25 17 25H15C14.1716 25 13.5 24.3284 13.5 23.5V13.5Z" fill="currentColor" />
                    <rect x="20.5" y="14" width="3" height="3" rx="1" fill="currentColor" opacity="0.45" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 leading-none">
                    <span className="text-lg font-bold font-mono tracking-tight text-foreground">TTech</span>
                    <span className="text-[11px] font-mono font-semibold text-primary px-1.5 py-0.5 rounded bg-surface-2 border border-border">Link</span>
                  </div>
                  <span className="text-[10px] tracking-wider uppercase font-mono font-medium text-muted-foreground mt-0.5">Link Intelligence</span>
                </div>
              </div>
            </Link>

            <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
              Part of the <a href="https://ttech.bond" target="_blank" rel="noreferrer" className="text-foreground hover:underline font-medium">TTech online utility suite</a>. Fast, private link management, A/B traffic splitting, vector QR generation, and real-time click telemetry.
            </p>

            <div className="pt-1 flex items-center gap-3 text-xs">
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
                <span>410+ Online Tools</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Column 1: Core Tools */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider font-semibold text-foreground mb-3">
              Link Tools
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
                <Link href="/safety-checker" className="hover:text-foreground transition-colors">
                  Threat Scanner
                </Link>
              </li>
              <li>
                <Link href="/bulk-url-shortener" className="hover:text-foreground transition-colors">
                  Bulk CSV Shortener
                </Link>
              </li>
              <li>
                <Link href="/utm-builder" className="hover:text-foreground transition-colors">
                  UTM Campaign Builder
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Intelligence */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider font-semibold text-foreground mb-3">
              Intelligence
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/dashboard" className="hover:text-foreground transition-colors">
                  Click Analytics
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-foreground transition-colors">
                  Link Autopilot Lite
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-foreground transition-colors">
                  Version History & Undo
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-foreground transition-colors">
                  A/B Traffic Splitting
                </Link>
              </li>
              <li>
                <Link href="/dashboard/settings" className="hover:text-foreground transition-colors">
                  Developer API Keys
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Trust & Legal */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider font-semibold text-foreground mb-3">
              Trust & Legal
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
                <Link href="/help" className="hover:text-foreground transition-colors">
                  Help & FAQ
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
          <p>© {currentYear} TTech Link. Built by the TTech Team. Fast, privacy-first URL management.</p>
          <div className="flex items-center gap-4">
            <span>Client-side security & edge routing</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
