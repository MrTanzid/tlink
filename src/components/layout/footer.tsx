import Link from "next/link";
import { Link2, ShieldAlert } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/50 text-muted-foreground text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand info */}
          <div className="space-y-3 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-base text-foreground">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Link2 className="h-4 w-4" />
              </div>
              <span>TTech Link</span>
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Modern URL shortening and click intelligence platform. Fast, secure, and privacy-focused link management for everyone.
            </p>
          </div>

          {/* Product links */}
          <div>
            <h4 className="font-semibold text-foreground text-xs uppercase tracking-wider mb-3">
              Tools
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/url-shortener" className="hover:text-foreground transition-colors">
                  URL Shortener
                </Link>
              </li>
              <li>
                <Link href="/qr-code-generator" className="hover:text-foreground transition-colors">
                  QR Code Generator
                </Link>
              </li>
              <li>
                <Link href="/bulk-url-shortener" className="hover:text-foreground transition-colors">
                  Bulk Shortener
                </Link>
              </li>
              <li>
                <Link href="/utm-builder" className="hover:text-foreground transition-colors">
                  UTM Campaign Builder
                </Link>
              </li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="font-semibold text-foreground text-xs uppercase tracking-wider mb-3">
              Resources
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/features" className="hover:text-foreground transition-colors">
                  Features Overview
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-foreground transition-colors">
                  About TTech Link
                </Link>
              </li>
              <li>
                <Link href="/help" className="hover:text-foreground transition-colors">
                  Help Center & FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal and trust */}
          <div>
            <h4 className="font-semibold text-foreground text-xs uppercase tracking-wider mb-3">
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
                <Link
                  href="/report-abuse"
                  className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-medium hover:underline"
                >
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Report Abuse / Phishing
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
          <p>© {currentYear} TTech Link. All rights reserved. Free and privacy-friendly URL shortener.</p>
          <div className="flex items-center gap-4">
            <span>Built with Next.js & Supabase</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

