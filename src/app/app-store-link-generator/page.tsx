import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ToolPageJsonLd } from "@/components/seo/json-ld";
import { Smartphone, ArrowRight, Globe2, QrCode, Zap, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "One Link for App Store & Google Play (Smart Device Routing) | TLink",
  description:
    "Create one universal short link that automatically routes iOS users to the Apple App Store, Android users to Google Play, and desktop visitors to your website.",
  keywords: [
    "one link for app store and google play",
    "smart app link generator",
    "ios android redirect link",
    "device targeted short link",
    "app download short link generator free",
    "TLink",
  ],
  alternates: {
    canonical: "/app-store-link-generator",
  },
};

export default function AppStoreLinkGeneratorPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <ToolPageJsonLd
        name="TLink App Store & Google Play Smart Link Generator"
        description="Universal device-aware short link routing for iOS App Store, Android Google Play, and desktop fallback URLs."
        path="/app-store-link-generator"
        featureList={[
          "Automatic iOS (iPhone / iPad) App Store Routing",
          "Automatic Android Google Play Routing",
          "Desktop Web Landing Page Fallback",
          "Country-Level Geo-Targeted Overrides",
          "REST API Support for Automated App Campaigns",
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "App Store Smart Link", path: "/app-store-link-generator" },
        ]}
      />
      <Header />

      <main id="main-content" className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full space-y-14">
        <section className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-palette-lime/10 border border-palette-lime/25 text-palette-lime text-xs font-mono font-semibold">
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Dynamic OS &amp; Geo Edge Routing</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground leading-[1.1]">
            One Smart Link for App Store, Google Play &amp; Web
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Stop pasting two separate download URLs in your social bio or printing two QR codes on product packaging. Route iPhone, Android, and desktop visitors automatically from a single TLink URL.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/signup">
              <Button size="lg" className="gap-2 font-semibold">
                <span>Create App Smart Link</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
            <Link href="/blog/device-and-os-dynamic-routing-guide">
              <Button variant="outline" size="lg" className="font-medium">
                Read Technical Guide
              </Button>
            </Link>
          </div>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl border border-border bg-card space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-4">
            <div>
              <h2 className="text-xl font-bold text-foreground">Single Universal Alias: <code className="text-palette-lime font-mono">tlink.bond/get-app</code></h2>
            </div>
            <span className="text-xs font-mono tabular-nums text-muted-foreground">HTTP 307 / Sub-45ms Edge Lookup</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 rounded-xl bg-surface-1 border border-border space-y-2">
              <span className="text-[11px] uppercase text-palette-lime font-bold">iPhone / iPad (iOS)</span>
              <p className="font-sans font-bold text-sm text-foreground">Routes to Apple App Store</p>
              <p className="text-xs text-muted-foreground break-all">https://apps.apple.com/app/id...</p>
            </div>
            <div className="p-4 rounded-xl bg-surface-1 border border-border space-y-2">
              <span className="text-[11px] uppercase text-emerald-400 font-bold">Android Smartphones</span>
              <p className="font-sans font-bold text-sm text-foreground">Routes to Google Play</p>
              <p className="text-xs text-muted-foreground break-all">https://play.google.com/store/apps/details?id=...</p>
            </div>
            <div className="p-4 rounded-xl bg-surface-1 border border-border space-y-2">
              <span className="text-[11px] uppercase text-sky-400 font-bold">macOS / Windows / Linux</span>
              <p className="font-sans font-bold text-sm text-foreground">Routes to Web Landing Page</p>
              <p className="text-xs text-muted-foreground break-all">https://yourapp.com/download</p>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: QrCode, title: "One QR Code on Packaging", desc: "Print one vector SVG QR code on boxes, flyers, and posters — every smartphone scans straight to its native store." },
            { icon: Globe2, title: "Country Geo-Overrides", desc: "Pair OS rules with country targets to route UK, US, or Japanese users to localized storefronts." },
            { icon: Code2, title: "Automate via REST API", desc: "Pass iosUrl, androidUrl, and geoTargets directly to POST /api/v1/links in your CI/CD release pipeline." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="p-6 rounded-2xl border border-border bg-card space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-surface-2 border border-border text-palette-lime flex items-center justify-center">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-sm text-foreground">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </section>

        <section className="p-8 rounded-2xl border border-border bg-surface-1 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-foreground">Configure iOS, Android &amp; Country Routing in Dashboard</h2>
            <p className="text-xs text-muted-foreground">
              Explore full payload examples in the <Link href="/docs" className="text-palette-lime underline">Developer API Docs</Link>.
            </p>
          </div>
          <Link href="/dashboard/links" className="shrink-0">
            <Button className="gap-2 font-semibold">
              <span>Open Links Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
