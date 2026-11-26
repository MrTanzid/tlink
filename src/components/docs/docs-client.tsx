"use client";

import * as React from "react";
import Link from "next/link";
import { Zap, Activity, GitFork, ShieldCheck, QrCode, Code2, Lock, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { id: "quickstart", title: "Quickstart & Overview", icon: Zap },
  { id: "edge-routing", title: "Edge Routing & HTTP 307", icon: Activity },
  { id: "ab-split", title: "50/50 A/B Traffic Splitting", icon: GitFork },
  { id: "autopilot", title: "Autopilot Lite & 1-Click Undo", icon: ShieldCheck },
  { id: "vector-qr", title: "Lossless Vector QR Studio", icon: QrCode },
  { id: "rest-api", title: "Developer REST API Reference", icon: Code2 },
  { id: "security-ssrf", title: "SSRF Defense & Privacy", icon: Lock },
];

export function DocsSidebarNav() {
  const [activeSection, setActiveSection] = React.useState("quickstart");

  return (
    <aside className="lg:col-span-3 space-y-6">
      <div className="sticky top-24 space-y-4">
        <div className="space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
            Documentation
          </span>
          <h2 className="text-xl font-bold text-foreground">API &amp; Guides</h2>
        </div>

        <nav className="space-y-1 border-l border-border pl-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors flex items-center gap-2 ${
                  isActive
                    ? "bg-surface-2 text-foreground font-semibold border border-border"
                    : "text-muted-foreground hover:text-foreground hover:bg-surface-2/60"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-palette-lime" : "text-muted-foreground"}`} />
                <span>{item.title}</span>
              </a>
            );
          })}
        </nav>

        <div className="p-4 rounded-xl border border-border bg-card shadow-subtle space-y-2">
          <span className="text-[10px] font-mono uppercase text-palette-lime font-semibold">
            REST API v1
          </span>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Ready to automate? Generate SHA-256 protected API tokens in your dashboard.
          </p>
          <Link href="/login">
            <Button variant="outline" size="sm" className="w-full text-xs font-medium rounded-lg mt-1">
              Get API Keys
            </Button>
          </Link>
        </div>
      </div>
    </aside>
  );
}

export function CopySnippetButton({ text }: { text: string }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="hover:text-foreground flex items-center gap-1"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
      <span>{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
