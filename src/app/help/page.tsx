import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Link from "next/link";
import { HelpCircle, ArrowRight, ShieldCheck, QrCode, Layers, BarChart } from "lucide-react";

export const metadata: Metadata = {
  title: "Help Center, Guides & Knowledge Base | TLink",
  description:
    "Guides, technical tutorials, and answers for TLink: URL shortening, custom aliases, vector QR studio, and API integration. A free tool by TTech.",
  alternates: {
    canonical: "/help",
  },
};

export default function HelpPage() {
  const sections = [
    {
      icon: HelpCircle,
      title: "Getting Started with Short Links",
      items: [
        "How to shorten a long URL as a guest or registered user.",
        "Choosing between random 7-character codes and custom aliases.",
        "Editing destination URLs after sharing your link.",
      ],
    },
    {
      icon: QrCode,
      title: "QR Codes & High-Res Downloads",
      items: [
        "Differences between SVG (vector) and PNG (raster) formats.",
        "Color contrast principles for high-reliability scanning.",
        "Embedding QR codes onto printed flyers, packaging, and menus.",
      ],
    },
    {
      icon: BarChart,
      title: "Understanding Click Analytics",
      items: [
        "How total clicks differ from estimated unique visitors.",
        "Interpreting country breakdowns and referrer hostnames.",
        "Why preview crawlers (e.g. Slackbot, Twitterbot) are filtered.",
      ],
    },
    {
      icon: Layers,
      title: "Bulk Shortening & Spreadsheets",
      items: [
        "Preparing CSV files with URL, Title, and Custom Slug columns.",
        "Understanding row-by-row validation and partial error outputs.",
        "CSV injection defense when opening exported reports in Excel.",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main id="main-content" className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-12">
        <div className="text-center space-y-3">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary mx-auto">
            <HelpCircle className="h-6 w-6" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Help Center & Knowledge Base
          </h1>
          <p className="text-muted-foreground text-xs sm:text-sm max-w-xl mx-auto">
            Find answers to common questions, understand product capabilities, and learn how to optimize your link campaigns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((sec, i) => {
            const Icon = sec.icon;
            return (
              <div key={i} className="p-6 rounded-2xl border border-border bg-card space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-foreground text-base">{sec.title}</h3>
                </div>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  {sec.items.map((it, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="p-6 rounded-2xl border border-border bg-card text-center space-y-3">
          <h3 className="font-bold text-foreground text-sm">Still have questions?</h3>
          <p className="text-xs text-muted-foreground">
            Our support engineers are ready to answer your inquiries.
          </p>
          <Link href="/contact" className="inline-block pt-1">
            <span className="text-xs font-semibold text-primary hover:underline">
              Contact our support team →
            </span>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}

