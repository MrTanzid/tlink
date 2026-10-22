import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Link2,
  BarChart3,
  QrCode,
  Layers,
  Compass,
  ShieldCheck,
  Tag,
  Lock,
  Clock,
  ArrowRight,
  FileSpreadsheet,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Features & Capabilities",
  description: "Explore all features of TTech Link: link management, QR code customization, click intelligence, bulk shortening, and abuse moderation.",
};

export default function FeaturesPage() {
  const featureList = [
    {
      icon: Link2,
      title: "Custom Aliases & Slugs",
      description: "Create memorable short links with your own custom words and campaign identifiers (e.g. /summer-sale).",
    },
    {
      icon: BarChart3,
      title: "Granular Click Analytics",
      description: "Understand your audience with real-time tracking of visitor countries, referrers, devices, operating systems, and browsers.",
    },
    {
      icon: QrCode,
      title: "Customizable QR Codes",
      description: "Generate scannable QR codes with custom foreground and background colors, contrast validation, and SVG/PNG downloads.",
    },
    {
      icon: Layers,
      title: "Bulk URL Shortening",
      description: "Shorten up to 50 links at once using simple copy-paste or CSV file upload with independent error reporting.",
    },
    {
      icon: Compass,
      title: "UTM Campaign Builder",
      description: "Generate structured tracking links for Google Analytics campaigns with utm_source, medium, and campaign parameters.",
    },
    {
      icon: Tag,
      title: "Tags & Organization",
      description: "Tag and categorize your links by client, marketing campaign, or channel to keep your dashboard organized.",
    },
    {
      icon: Clock,
      title: "Scheduled Links & Expiration",
      description: "Set links to automatically activate in the future or deactivate on a specific expiration date and time in UTC.",
    },
    {
      icon: Lock,
      title: "Password Protection",
      description: "Secure sensitive destinations with a password. Only visitors who enter the correct key can unlock the redirect.",
    },
    {
      icon: FileSpreadsheet,
      title: "CSV Export with Formula Defense",
      description: "Export all your links and click totals to CSV with built-in protection against spreadsheet formula injection attacks.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            Complete Feature Suite
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Everything you need to shorten, track, brand, and manage your links in one streamlined platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {featureList.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="p-6 rounded-2xl border border-border bg-card space-y-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-base">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.description}</p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="p-8 sm:p-12 rounded-2xl border border-border bg-card text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground">Ready to try TTech Link?</h2>
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            Get started for free today. No credit card required.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link href="/signup">
              <Button size="lg" className="gap-2">
                <span>Sign Up Free</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

