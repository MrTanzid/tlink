"use client";

import * as React from "react";
import QRCode from "qrcode";
import Link from "next/link";
import { Download, QrCode, Terminal, Smartphone, ArrowUpRight } from "lucide-react";

interface RoutingSpecimenProps {
  previewShortUrl?: string;
  previewDestinationUrl?: string;
}

type SpecimenTab = "qr" | "headers" | "device";
type DeviceOs = "ios" | "android" | "desktop";

export function RoutingSpecimen({
  previewShortUrl,
  previewDestinationUrl,
}: RoutingSpecimenProps) {
  const [tab, setTab] = React.useState<SpecimenTab>("qr");
  const [device, setDevice] = React.useState<DeviceOs>("ios");
  const [svgMarkup, setSvgMarkup] = React.useState<string>("");

  const activeShortUrl = previewShortUrl || "https://tlink.bond/launch";
  const activeTarget = (() => {
    const raw = (previewDestinationUrl || "").trim();
    if (!raw) return "https://example.com/product-launch?utm_source=print";
    return raw.startsWith("http://") || raw.startsWith("https://") ? raw : `https://${raw}`;
  })();

  React.useEffect(() => {
    let cancelled = false;
    const timer = window.setTimeout(() => {
      QRCode.toString(activeShortUrl, {
        type: "svg",
        margin: 1,
        color: {
          dark: "#0B0D10",
          light: "#F4F6F8",
        },
        errorCorrectionLevel: "Q",
      })
        .then((svg) => {
          if (!cancelled) setSvgMarkup(svg);
        })
        .catch(() => {});
    }, 110);

    return () => {
      window.clearTimeout(timer);
      cancelled = true;
    };
  }, [activeShortUrl]);

  const handleDownloadSpecimenSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tlink-specimen-qr.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  const deviceTargets: Record<DeviceOs, { label: string; ua: string; dest: string }> = {
    ios: {
      label: "iOS",
      ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)",
      dest: "https://apps.apple.com/app/id000000000",
    },
    android: {
      label: "Android",
      ua: "Mozilla/5.0 (Linux; Android 15; Pixel 9)",
      dest: "https://play.google.com/store/apps/details?id=com.example.app",
    },
    desktop: {
      label: "Desktop",
      ua: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
      dest: activeTarget,
    },
  };

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      {/* Specimen Header Bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-border bg-surface-2">
        <span className="font-mono text-xs text-muted-foreground truncate">
          Specimen · <span className="text-foreground">{activeShortUrl.replace(/^https?:\/\//, "")}</span>
        </span>
        <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-palette-lime/15 text-palette-lime shrink-0">
          HTTP 307
        </span>
      </div>

      {/* Mode Tabs */}
      <div role="tablist" aria-label="Interactive specimen modes" className="grid grid-cols-3 border-b border-border text-xs">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "qr"}
          onClick={() => setTab("qr")}
          className={`min-h-[44px] py-2.5 px-1.5 sm:px-3 inline-flex items-center justify-center gap-1.5 font-medium transition-colors border-r border-border ${
            tab === "qr" ? "bg-surface-2 text-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <QrCode className="w-3.5 h-3.5 text-palette-lime shrink-0" aria-hidden="true" />
          <span className="truncate">Vector QR</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "headers"}
          onClick={() => setTab("headers")}
          className={`min-h-[44px] py-2.5 px-1.5 sm:px-3 inline-flex items-center justify-center gap-1.5 font-medium transition-colors border-r border-border ${
            tab === "headers" ? "bg-surface-2 text-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Terminal className="w-3.5 h-3.5 text-palette-lime shrink-0" aria-hidden="true" />
          <span className="truncate">307 Headers</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "device"}
          onClick={() => setTab("device")}
          className={`min-h-[44px] py-2.5 px-1.5 sm:px-3 inline-flex items-center justify-center gap-1.5 font-medium transition-colors ${
            tab === "device" ? "bg-surface-2 text-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Smartphone className="w-3.5 h-3.5 text-palette-lime shrink-0" aria-hidden="true" />
          <span className="truncate">OS Dispatch</span>
        </button>
      </div>

      {/* Tab Panels */}
      <div className="p-4 sm:p-5 min-h-[236px] flex flex-col justify-between">
        {tab === "qr" && (
          <div className="flex flex-col sm:flex-row items-center gap-5 my-auto">
            <div
              className="w-36 h-36 rounded-xl p-2 bg-[#f4f6f8] border border-white/15 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
              aria-label={`Live QR code preview for ${activeShortUrl}`}
              dangerouslySetInnerHTML={svgMarkup ? { __html: svgMarkup } : undefined}
            />
            <div className="space-y-3 text-left min-w-0 flex-1">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">Live SVG vector matrix</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Scales cleanly from packaging labels to large-format print with Reed-Solomon Level Q (25%) error recovery and no watermarks.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadSpecimenSvg}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[34px] rounded-lg border border-border bg-surface-2 hover:bg-surface-3 text-xs font-medium text-foreground transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-palette-lime" aria-hidden="true" />
                  <span>Download SVG</span>
                </button>
                <Link
                  href="/qr-code-generator"
                  className="inline-flex items-center gap-1 min-h-[40px] sm:min-h-[34px] px-1.5 text-xs font-medium text-palette-lime hover:underline"
                >
                  <span>Open QR Studio</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {tab === "headers" && (
          <div className="space-y-3 my-auto min-w-0">
            <p className="text-xs text-muted-foreground">
              Actual HTTP response headers returned by <code className="text-foreground font-mono">/[shortCode]</code> on human clicks:
            </p>
            <pre className="p-3.5 rounded-xl bg-background border border-border font-mono text-[11px] leading-relaxed overflow-x-auto max-w-full text-foreground">
{`HTTP/1.1 307 Temporary Redirect
Location: ${activeTarget}
Cache-Control: no-cache, no-store, max-age=0, must-revalidate
X-Robots-Tag: noindex, nofollow
Set-Cookie: (none — stateless edge telemetry)`}
            </pre>
            <p className="text-[11px] text-muted-foreground">
              Method-preserving per RFC 7231; query parameters and UTM tags pass through intact.
            </p>
          </div>
        )}

        {tab === "device" && (
          <div className="space-y-4 my-auto min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {(["ios", "android", "desktop"] as const).map((os) => (
                <button
                  key={os}
                  type="button"
                  onClick={() => setDevice(os)}
                  className={`px-3.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[34px] rounded-lg text-xs font-medium border transition-colors ${
                    device === os
                      ? "bg-primary text-primary-foreground border-primary font-semibold"
                      : "bg-surface-2 text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {deviceTargets[os].label}
                </button>
              ))}
            </div>
            <div className="p-3.5 rounded-xl bg-background border border-border font-mono text-[11px] space-y-2">
              <div>
                <span className="text-muted-foreground block">Incoming User-Agent:</span>
                <span className="text-foreground break-all">{deviceTargets[device].ua}</span>
              </div>
              <div className="pt-2 border-t border-border">
                <span className="text-palette-lime block">Resolved 307 Location:</span>
                <span className="text-foreground break-all">{deviceTargets[device].dest}</span>
              </div>
            </div>
          </div>
        )}

        <div className="pt-3 mt-3 border-t border-border flex items-center justify-between text-[11px] font-mono text-muted-foreground">
          <span>Interactive live preview</span>
          <Link href="/docs" className="hover:text-foreground underline">
            API &amp; Routing Docs
          </Link>
        </div>
      </div>
    </div>
  );
}
