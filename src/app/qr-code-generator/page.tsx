import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { QrGenerator } from "@/components/qr/qr-generator";
import { ToolPageJsonLd } from "@/components/seo/json-ld";
import { QrCode, Sparkles, ShieldCheck, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Vector SVG QR Code Generator (No Watermark) | TLink",
  description:
    "Generate lossless vector SVG and 300 DPI PNG QR codes for URLs, Wi-Fi, vCards, and email with custom colors, center badges, and zero watermarks.",
  keywords: [
    "free vector qr code generator svg",
    "svg qr code generator no watermark",
    "free QR code generator",
    "custom QR code with label",
    "wifi qr code generator free",
    "vcard qr code svg",
    "print ready QR codes",
    "TLink",
  ],
  alternates: {
    canonical: "/qr-code-generator",
  },
};

export default function QrCodeGeneratorPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <ToolPageJsonLd
        name="TLink Free Vector SVG QR Code Studio"
        description="Generate lossless vector SVG and high-DPI PNG QR codes for URLs, Wi-Fi, vCards, and text with customizable colors and Reed-Solomon error correction."
        path="/qr-code-generator"
        featureList={[
          "Lossless Vector SVG & High-DPI PNG Exports",
          "URL, Wi-Fi, vCard, Email, and Text Modes",
          "Center Monogram Badge & Bottom CTA Label",
          "Reed-Solomon Error Correction (L, M, Q, H)",
          "100% Client-Side with Zero Watermarks",
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Vector QR Studio", path: "/qr-code-generator" },
        ]}
      />
      <Header />

      <main id="main-content" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-12">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-2 border border-border text-palette-lime text-xs font-mono font-semibold">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Client-side, Fast &amp; 100% Free</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Custom QR Code Generator
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Generate crisp, print-ready QR codes for short links, websites, Wi-Fi networks, or contact cards. Customize foreground and background colors and download in high-resolution vector SVG or raster PNG.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 sm:p-10 max-w-5xl mx-auto">
          <QrGenerator initialUrl="https://tlink.bond" />
        </div>

        {/* Feature badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-5 rounded-2xl border border-border bg-card space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-2 border border-border text-palette-lime">
              <Zap className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-semibold text-foreground text-sm">Instant Generation</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Generated in real-time in your browser without transmitting your payload to third-party APIs.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-border bg-card space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-2 border border-border text-palette-lime">
              <QrCode className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-semibold text-foreground text-sm">Vector SVG &amp; PNG</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Download lossless SVG files for billboards, brochures, and packaging, or PNG for digital displays.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-border bg-card space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-2 border border-border text-palette-lime">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-semibold text-foreground text-sm">Error-Resistant</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Configurable Reed-Solomon error correction keeps codes readable even with physical wear.
            </p>
          </div>
        </div>

        {/* Print & Quality Guide */}
        <div className="max-w-4xl mx-auto pt-8 border-t border-border space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              Print Quality Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Why Vector SVG is Required for Professional Print
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Standard PNG screenshots stretch and blur on offset printing presses, resulting in camera focus hunting and failed scans. TLink provides mathematically precise, resolution-independent SVG vector exports for perfect print reproduction at any scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl border border-border bg-card space-y-2">
              <h4 className="font-semibold text-xs text-foreground flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-palette-lime" />
                Quiet Zone Compliance
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Every exported code maintains the ISO/IEC 18004 Quiet Zone margin (4x module width) on all four sides so smartphone cameras calibrate instantly.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border bg-card space-y-2">
              <h4 className="font-semibold text-xs text-foreground flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-palette-lime" />
                Zero Watermarks or Expiration
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Generated codes are 100% free with no watermarks, no forced branding, and no expiration dates. Download as many as your projects require.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-card space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-foreground">
              Frequently Asked Questions About Vector &amp; Static QR Codes
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground leading-relaxed">
              <div className="space-y-1">
                <p className="font-semibold text-foreground">Do TLink Wi-Fi and vCard QR codes expire?</p>
                <p>No. Wi-Fi, vCard, Email, and Text QR codes encode data directly into the QR matrix statically, so they work offline and never expire.</p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-foreground">Which format should I pick for print vs. digital?</p>
                <p>Use lossless SVG for print packaging, posters, and Illustrator/Figma layouts; use PNG for social media or slides. Learn more in our <Link href="/blog/static-vs-dynamic-qr-codes-wifi-vcard-guide" className="text-palette-lime underline">Static vs. Dynamic QR Guide</Link>.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
