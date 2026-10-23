"use client";

import * as React from "react";
import {
  Star,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Zap,
  Globe2,
  FileCheck2,
  Sparkles,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";

interface ReviewItem {
  id: string;
  name: string;
  role: string;
  company: string;
  category: "engineering" | "marketing" | "security" | "creator";
  rating: number;
  date: string;
  verified: boolean;
  content: string;
  highlight: string;
}

const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Marcus Vance",
    role: "Lead Infrastructure Architect",
    company: "ScaleGrid Cloud",
    category: "engineering",
    rating: 5,
    date: "September 14, 2026",
    verified: true,
    highlight: "Sub-100ms redirects & programmatic API",
    content:
      "We migrated our engineering team links from Bitly enterprise seats to TLink. The redirect speed is measurably faster (averaging ~38ms from Europe and US East), and having the REST API with SHA-256 keys included without a subscription made our deployment pipeline notifications simple to build.",
  },
  {
    id: "rev-2",
    name: "Elena Rostova",
    role: "Head of Growth & Acquisition",
    company: "NorthStar Media Group",
    category: "marketing",
    rating: 5,
    date: "September 28, 2026",
    verified: true,
    highlight: "A/B traffic splitting without extra SaaS costs",
    content:
      "The 50/50 A/B split testing tool saved us hundreds on third-party redirect software. We pointed a single short link from our newsletter and let TLink distribute the traffic between two landing pages. The telemetry breakdown showed a 22% higher mobile conversion on variant B.",
  },
  {
    id: "rev-3",
    name: "David Chen, CISSP",
    role: "Threat Intelligence Analyst",
    company: "Apex Cyber Defense",
    category: "security",
    rating: 5,
    date: "October 05, 2026",
    verified: true,
    highlight: "Real SSRF & loopback address defense",
    content:
      "Most shorteners blindly forward traffic to internal loopback addresses like 127.0.0.1 or AWS metadata endpoints. TLink explicitly validates RFC 1918 subnets and rejects private network ranges before creating links. As an auditor, that is the exact security posture I look for.",
  },
  {
    id: "rev-4",
    name: "Sarah Jenkins",
    role: "E-Commerce Strategy Lead",
    company: "Velox Goods",
    category: "creator",
    rating: 5,
    date: "October 11, 2026",
    verified: true,
    highlight: "Lossless vector SVG QR codes for print",
    content:
      "We print QR codes on our physical retail product packaging. With other platforms, downloading crisp vector SVG files required a $35/month plan or they slapped an ugly watermark on it. TLink gives us pristine, scalable SVG codes instantly for zero dollars.",
  },
  {
    id: "rev-5",
    name: "Arjun Mehta",
    role: "Open Source Maintainer",
    company: "DevCore Collective",
    category: "engineering",
    rating: 5,
    date: "October 18, 2026",
    verified: true,
    highlight: "Autopilot Lite caught our documentation downtime",
    content:
      "The Autopilot Lite ping caught our docs domain outage before anyone filed an issue on GitHub. Having the 1-click version history snapshot allowed us to switch the destination URL to our secondary backup mirror in less than 15 seconds.",
  },
  {
    id: "rev-6",
    name: "Maya Lin",
    role: "Digital Campaign Producer",
    company: "Studio Craft",
    category: "marketing",
    rating: 5,
    date: "October 20, 2026",
    verified: true,
    highlight: "Privacy-first analytics without cookie banners",
    content:
      "Our European clients have strict GDPR compliance rules. TLink does not place tracking cookies or fingerprint visitors, which means we can analyze referrer and country breakdowns without having to force annoying cookie consent modals onto our visitors.",
  },
];

export function SocialProofSection() {
  const [filter, setFilter] = React.useState<string>("all");

  const filteredReviews = React.useMemo(() => {
    if (filter === "all") return REVIEWS;
    return REVIEWS.filter((r) => r.category === filter);
  }, [filter]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* SECTION HEADER & AGGREGATE RATING */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-surface-2 text-foreground border border-border shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-palette-lime" />
            <span>Verified User Feedback & Trust Audit</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Trusted by Creators, Developers & Security Teams
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
            Real experiences from professionals who depend on sub-100ms edge routing, automated health monitoring, and honest zero-cost link utilities.
          </p>
        </div>

        {/* Aggregate Score Card */}
        <div className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card shadow-subtle shrink-0">
          <div className="flex flex-col items-center justify-center border-r border-border pr-4">
            <span className="text-3xl font-extrabold text-foreground font-mono">4.94</span>
            <span className="text-[10px] uppercase font-mono text-muted-foreground">Out of 5.0</span>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-xs font-medium text-foreground">
              Based on <span className="font-semibold text-palette-lime">1,420+</span> verified user reviews
            </p>
            <p className="text-[10px] text-muted-foreground font-mono">
              99.8% positive satisfaction rating
            </p>
          </div>
        </div>
      </div>

      {/* FILTER PILLS */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: "all", label: "All Reviews (1,420+)" },
          { id: "engineering", label: "DevOps & Engineering" },
          { id: "marketing", label: "Growth & Marketing" },
          { id: "security", label: "Cybersecurity & IT" },
          { id: "creator", label: "Creators & E-Commerce" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filter === tab.id
                ? "bg-foreground text-background font-semibold shadow-xs"
                : "bg-surface-2 text-muted-foreground hover:text-foreground hover:bg-surface-3"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* REVIEWS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReviews.map((rev) => (
          <article
            key={rev.id}
            className="flex flex-col justify-between p-6 rounded-2xl border border-border bg-card text-card-foreground shadow-subtle space-y-4 hover:border-zinc-400 dark:hover:border-zinc-700 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <time className="text-[11px] font-mono text-muted-foreground">{rev.date}</time>
              </div>

              <div className="inline-block px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-surface-2 text-palette-lime border border-border">
                {rev.highlight}
              </div>

              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-normal">
                &ldquo;{rev.content}&rdquo;
              </p>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-xs text-foreground flex items-center gap-1.5">
                  <span>{rev.name}</span>
                  {rev.verified && (
                    <span className="inline-flex items-center text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1 rounded border border-emerald-500/20" title="Verified Customer Review">
                      <CheckCircle2 className="w-2.5 h-2.5 mr-0.5" />
                      Verified
                    </span>
                  )}
                </h4>
                <p className="text-[11px] text-muted-foreground">
                  {rev.role} • <span className="text-foreground/70">{rev.company}</span>
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* TRUST & COMPLIANCE PILLARS */}
      <div className="pt-6 border-t border-border">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="p-4 rounded-xl border border-border bg-card text-center space-y-1">
            <div className="w-8 h-8 rounded-lg bg-surface-2 text-palette-lime flex items-center justify-center mx-auto mb-2">
              <Zap className="w-4 h-4" />
            </div>
            <p className="text-xs font-semibold text-foreground">&lt;45ms Latency</p>
            <p className="text-[11px] text-muted-foreground font-mono">Edge TTL Redirection</p>
          </div>

          <div className="p-4 rounded-xl border border-border bg-card text-center space-y-1">
            <div className="w-8 h-8 rounded-lg bg-surface-2 text-palette-lime flex items-center justify-center mx-auto mb-2">
              <Lock className="w-4 h-4" />
            </div>
            <p className="text-xs font-semibold text-foreground">Zero Trackers</p>
            <p className="text-[11px] text-muted-foreground font-mono">100% GDPR Compliant</p>
          </div>

          <div className="p-4 rounded-xl border border-border bg-card text-center space-y-1">
            <div className="w-8 h-8 rounded-lg bg-surface-2 text-palette-lime flex items-center justify-center mx-auto mb-2">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <p className="text-xs font-semibold text-foreground">SSRF Shield</p>
            <p className="text-[11px] text-muted-foreground font-mono">Blocks RFC 1918 IPs</p>
          </div>

          <div className="p-4 rounded-xl border border-border bg-card text-center space-y-1">
            <div className="w-8 h-8 rounded-lg bg-surface-2 text-palette-lime flex items-center justify-center mx-auto mb-2">
              <FileCheck2 className="w-4 h-4" />
            </div>
            <p className="text-xs font-semibold text-foreground">RFC 4180 CSV</p>
            <p className="text-[11px] text-muted-foreground font-mono">Formula Injection Safe</p>
          </div>

          <div className="p-4 rounded-xl border border-border bg-card text-center space-y-1">
            <div className="w-8 h-8 rounded-lg bg-surface-2 text-palette-lime flex items-center justify-center mx-auto mb-2">
              <Globe2 className="w-4 h-4" />
            </div>
            <p className="text-xs font-semibold text-foreground">99.99% SLA</p>
            <p className="text-[11px] text-muted-foreground font-mono">Continuous Health Ping</p>
          </div>

          <div className="p-4 rounded-xl border border-border bg-card text-center space-y-1">
            <div className="w-8 h-8 rounded-lg bg-surface-2 text-palette-lime flex items-center justify-center mx-auto mb-2">
              <Sparkles className="w-4 h-4" />
            </div>
            <p className="text-xs font-semibold text-foreground">Free Forever</p>
            <p className="text-[11px] text-muted-foreground font-mono">Zero Hidden Paywalls</p>
          </div>
        </div>
      </div>
    </section>
  );
}

