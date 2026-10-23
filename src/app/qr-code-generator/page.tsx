import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { QrGenerator } from "@/components/qr/qr-generator";
import { QrCode, Sparkles, ShieldCheck, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Vector SVG & High-DPI PNG QR Code Generator | TLink",
  description:
    "Create, customize, and download lossless vector SVG and high-resolution PNG QR codes with smartphone viewfinder simulator. 100% free with zero watermarks or subscriptions.",
  alternates: {
    canonical: "/qr-code-generator",
  },
};

export default function QrCodeGeneratorPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="max-w-3xl mx-auto text-center mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Client-side, Fast & 100% Free</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Custom QR Code Generator
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Generate crisp, print-ready QR codes for short links, websites, Wi-Fi networks, or contact cards. Customize foreground and background colors and download in high-resolution vector SVG or raster PNG.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-sm max-w-5xl mx-auto mb-16">
          <QrGenerator initialUrl="https://tlink.bond" />
        </div>

        {/* Feature badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-5 rounded-xl border border-border bg-card text-center space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-primary mx-auto">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-foreground text-sm">Instant Generation</h3>
            <p className="text-xs text-muted-foreground">
              Generated in real-time in your browser without transmitting your payload to third-party APIs.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-card text-center space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mx-auto">
              <QrCode className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-foreground text-sm">Vector SVG & PNG</h3>
            <p className="text-xs text-muted-foreground">
              Download lossless SVG files for billboards, brochures, and packaging, or PNG for digital displays.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-card text-center space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 mx-auto">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-foreground text-sm">Error-Resistant</h3>
            <p className="text-xs text-muted-foreground">
              Configurable Reed-Solomon error correction keeps codes readable even with physical wear.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

