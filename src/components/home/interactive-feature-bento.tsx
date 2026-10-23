"use client";

import * as React from "react";
import QRCode from "qrcode";
import Link from "next/link";
import {
  QrCode,
  GitFork,
  Activity,
  RotateCcw,
  Download,
  Check,
  Zap,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Smartphone,
  Globe2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function InteractiveFeatureBento() {
  // QR Code Playground State
  const [qrColor, setQrColor] = React.useState<"neon" | "obsidian" | "amber">("neon");
  const [qrDataUrl, setQrDataUrl] = React.useState<string>("");

  React.useEffect(() => {
    const colorMap = {
      neon: { fg: "#a7f432", bg: "#08090c" },
      obsidian: { fg: "#08090c", bg: "#ffffff" },
      amber: { fg: "#f59e0b", bg: "#08090c" },
    };
    const c = colorMap[qrColor];
    QRCode.toDataURL("https://tlink.bond", {
      width: 320,
      margin: 1,
      color: { dark: c.fg, light: c.bg },
      errorCorrectionLevel: "H",
    }).then(setQrDataUrl).catch(() => {});
  }, [qrColor]);

  // A/B Split Interactive State
  const [activeVariant, setActiveVariant] = React.useState<"A" | "B">("B");

  // Autopilot Ping Simulated Latency
  const [pingStatus, setPingStatus] = React.useState<"healthy" | "testing">("healthy");
  const [pingLatency, setPingLatency] = React.useState(38);

  const handleTestPing = () => {
    setPingStatus("testing");
    setTimeout(() => {
      setPingLatency(Math.floor(Math.random() * 15) + 32);
      setPingStatus("healthy");
    }, 600);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-surface-2 text-foreground border border-border shadow-xs mb-3">
            <Sparkles className="w-3.5 h-3.5 text-palette-lime" />
            <span>Live Interactive Capabilities</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Precision Link Engineering in Action
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-xl">
            Test our real-time utilities right from your screen. No signups or subscriptions needed.
          </p>
        </div>

        <Link
          href="/features"
          className="text-xs font-medium text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
        >
          <span>Explore all 12 capabilities</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Card 1: Interactive Vector QR Designer (Spans 5 cols) */}
        <div className="md:col-span-5 p-6 rounded-2xl border border-border bg-card shadow-subtle flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-semibold text-palette-lime bg-palette-lime/10 border border-palette-lime/20 px-2 py-0.5 rounded">
                Live QR Engine
              </span>
              <QrCode className="w-4 h-4 text-muted-foreground" />
            </div>
            <h3 className="font-bold text-base text-foreground">
              Lossless Vector QR Studio
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Toggle high-contrast palettes and generate lossless print-ready QR codes in real-time.
            </p>
          </div>

          {/* QR Canvas Display */}
          <div className="flex flex-col items-center justify-center p-4 rounded-xl border border-border bg-surface-2/40">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="Interactive QR Code Preview"
                className="w-36 h-36 rounded-lg shadow-sm"
              />
            ) : (
              <div className="w-36 h-36 rounded-lg bg-surface-2 animate-pulse" />
            )}
            <span className="text-[10px] font-mono text-muted-foreground mt-2">
              tlink.bond • Error Correction Q (25%)
            </span>
          </div>

          {/* Palette Switcher */}
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-border">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setQrColor("neon")}
                className={`w-6 h-6 rounded-full border-2 transition-all ${
                  qrColor === "neon" ? "border-foreground scale-110" : "border-transparent opacity-60"
                }`}
                style={{ backgroundColor: "#a7f432" }}
                title="Neon Luxury"
              />
              <button
                type="button"
                onClick={() => setQrColor("obsidian")}
                className={`w-6 h-6 rounded-full border-2 transition-all ${
                  qrColor === "obsidian" ? "border-palette-lime scale-110" : "border-transparent opacity-60"
                }`}
                style={{ backgroundColor: "#ffffff" }}
                title="Obsidian Classic"
              />
              <button
                type="button"
                onClick={() => setQrColor("amber")}
                className={`w-6 h-6 rounded-full border-2 transition-all ${
                  qrColor === "amber" ? "border-foreground scale-110" : "border-transparent opacity-60"
                }`}
                style={{ backgroundColor: "#f59e0b" }}
                title="Cyber Amber"
              />
            </div>

            <Link href="/qr-code-generator">
              <Button variant="outline" size="sm" className="text-xs gap-1.5 rounded-xl font-medium">
                <Download className="w-3 h-3" />
                <span>Export SVG</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Card 2: Interactive 50/50 A/B Traffic Split Simulator (Spans 7 cols) */}
        <div className="md:col-span-7 p-6 rounded-2xl border border-border bg-card shadow-subtle flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-semibold text-foreground bg-surface-2 border border-border px-2 py-0.5 rounded">
                Split Routing Simulator
              </span>
              <GitFork className="w-4 h-4 text-muted-foreground" />
            </div>
            <h3 className="font-bold text-base text-foreground">
              Dynamic 50/50 A/B Traffic Splitting
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Distribute visitors across landing pages without paying for expensive third-party optimization tools.
            </p>
          </div>

          {/* Interactive Split Visualization */}
          <div className="p-4 rounded-xl border border-border bg-surface-2/40 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-muted-foreground">Incoming Slug:</span>
              <span className="text-palette-lime font-bold">tlink.bond/summer-promo</span>
            </div>

            {/* Split Distribution Bar */}
            <div className="space-y-2">
              <div className="w-full h-3 rounded-full bg-surface-2 overflow-hidden flex">
                <div
                  className={`h-full transition-all duration-300 ${
                    activeVariant === "A" ? "bg-foreground w-1/2" : "bg-muted-foreground/40 w-1/2"
                  }`}
                />
                <div
                  className={`h-full transition-all duration-300 ${
                    activeVariant === "B" ? "bg-palette-lime w-1/2" : "bg-muted-foreground/40 w-1/2"
                  }`}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className={activeVariant === "A" ? "text-foreground font-bold" : "text-muted-foreground"}>
                  Variant A: 50%
                </span>
                <span className={activeVariant === "B" ? "text-palette-lime font-bold" : "text-muted-foreground"}>
                  Variant B: 50% (+22.4% conversion)
                </span>
              </div>
            </div>

            {/* Variant Switcher Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setActiveVariant("A")}
                className={`p-3 rounded-xl border text-left transition-all ${
                  activeVariant === "A"
                    ? "border-foreground bg-card shadow-xs"
                    : "border-border bg-surface-2/60 opacity-70 hover:opacity-100"
                }`}
              >
                <div className="text-[10px] font-mono uppercase text-muted-foreground">Variant A Target</div>
                <div className="text-xs font-semibold text-foreground truncate mt-0.5">mysite.com/landing-a</div>
                <div className="text-[10px] font-mono text-muted-foreground mt-1">1,240 Clicks • 8.4% CVR</div>
              </button>

              <button
                type="button"
                onClick={() => setActiveVariant("B")}
                className={`p-3 rounded-xl border text-left transition-all ${
                  activeVariant === "B"
                    ? "border-palette-lime bg-card shadow-xs"
                    : "border-border bg-surface-2/60 opacity-70 hover:opacity-100"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase text-palette-lime font-semibold">Variant B (Leader)</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-palette-lime shadow-[0_0_6px_#a7f432]" />
                </div>
                <div className="text-xs font-semibold text-foreground truncate mt-0.5">mysite.com/landing-b</div>
                <div className="text-[10px] font-mono text-palette-lime mt-1">1,510 Clicks • 10.3% CVR (+22%)</div>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-muted-foreground font-mono text-[11px]">
              Cookie-free round-robin edge rotation
            </span>
            <Link
              href="/dashboard"
              className="font-semibold text-palette-lime hover:underline flex items-center gap-1"
            >
              <span>Setup A/B Split Free</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Card 3: Autopilot Lite Health Sentinel (Spans 6 cols) */}
        <div className="md:col-span-6 p-6 rounded-2xl border border-border bg-card shadow-subtle flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                Autopilot Sentinel
              </span>
              <Activity className="w-4 h-4 text-emerald-400" />
            </div>
            <h3 className="font-bold text-base text-foreground">
              Proactive Outage Detection & 1-Click Undo
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Continuous HTTP 200 health verification prevents dead links from burning your ad spend.
            </p>
          </div>

          {/* Interactive Ping Monitor */}
          <div className="p-4 rounded-xl border border-border bg-surface-2/40 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)] animate-pulse" />
                <span className="text-xs font-semibold text-foreground">Destination Server Online</span>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-bold">
                {pingStatus === "testing" ? "Pinging..." : `${pingLatency}ms latency`}
              </span>
            </div>

            {/* Simulated Ping Timeline */}
            <div className="flex items-center gap-1.5 pt-1">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="flex-1 h-5 rounded-sm bg-emerald-500/20 border border-emerald-500/40 hover:bg-emerald-400 transition-colors"
                  title={`Check #${i + 1}: 200 OK (38ms)`}
                />
              ))}
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground pt-1">
              <span>Last verified: Just now</span>
              <span>HTTP 200 OK • Zero Loops</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-border">
            <button
              type="button"
              onClick={handleTestPing}
              className="text-xs font-mono font-medium text-foreground hover:text-palette-lime flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className={`w-3.5 h-3.5 ${pingStatus === "testing" ? "animate-spin" : ""}`} />
              <span>{pingStatus === "testing" ? "Pinging target..." : "Simulate Outage Ping"}</span>
            </button>
            <span className="text-[11px] text-muted-foreground font-mono">1-Click History Undo</span>
          </div>
        </div>

        {/* Card 4: Zero-Cookie Telemetry Radar (Spans 6 cols) */}
        <div className="md:col-span-6 p-6 rounded-2xl border border-border bg-card shadow-subtle flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-semibold text-palette-lime bg-surface-2 border border-border px-2 py-0.5 rounded">
                Zero-Cookie Telemetry
              </span>
              <Smartphone className="w-4 h-4 text-muted-foreground" />
            </div>
            <h3 className="font-bold text-base text-foreground">
              Privacy-First Traffic Breakdown
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Deep device, referrer, and country telemetry extracted from stateless headers without persistent cookies.
            </p>
          </div>

          {/* Telemetry Progress Bars */}
          <div className="p-4 rounded-xl border border-border bg-surface-2/40 space-y-3 font-mono text-xs">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-foreground">Mobile Browsers (iOS / Android)</span>
                <span className="text-palette-lime font-bold">72.4%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-2 overflow-hidden">
                <div className="h-full bg-palette-lime w-[72%]" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-foreground">Desktop Workstations</span>
                <span className="text-muted-foreground">24.1%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-2 overflow-hidden">
                <div className="h-full bg-foreground w-[24%]" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-foreground">Tablet Devices</span>
                <span className="text-muted-foreground">3.5%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-2 overflow-hidden">
                <div className="h-full bg-muted-foreground/40 w-[4%]" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-border text-xs">
            <span className="text-muted-foreground font-mono text-[11px]">100% GDPR & CCPA Compliant</span>
            <Link href="/dashboard" className="font-semibold text-foreground hover:text-palette-lime transition-colors flex items-center gap-1">
              <span>View Analytics</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

