"use client";

import * as React from "react";
import QRCode from "qrcode";
import { Download, Copy, RefreshCw, Check, Sparkles, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

interface QrGeneratorProps {
  initialUrl?: string;
}

export function QrGenerator({ initialUrl = "" }: QrGeneratorProps) {
  const [url, setUrl] = React.useState(initialUrl);
  const [fgColor, setFgColor] = React.useState("#000000");
  const [bgColor, setBgColor] = React.useState("#ffffff");
  const [correctionLevel, setCorrectionLevel] = React.useState<"L" | "M" | "Q" | "H">("M");
  const [qrDataUrl, setQrDataUrl] = React.useState<string>("");
  const [svgString, setSvgString] = React.useState<string>("");
  const [copied, setCopied] = React.useState(false);
  const { toast } = useToast();

  React.useEffect(() => {
    if (initialUrl) setUrl(initialUrl);
  }, [initialUrl]);

  // Generate QR Code whenever parameters change
  React.useEffect(() => {
    const textToEncode = url.trim() || "https://tlink.app";

    QRCode.toDataURL(textToEncode, {
      width: 400,
      margin: 2,
      color: {
        dark: fgColor,
        light: bgColor,
      },
      errorCorrectionLevel: correctionLevel,
    })
      .then((dataUrl) => {
        setQrDataUrl(dataUrl);
      })
      .catch((err) => console.error("QR Code canvas error:", err));

    QRCode.toString(textToEncode, {
      type: "svg",
      margin: 2,
      color: {
        dark: fgColor,
        light: bgColor,
      },
      errorCorrectionLevel: correctionLevel,
    })
      .then((svg) => {
        setSvgString(svg);
      })
      .catch((err) => console.error("QR Code SVG error:", err));
  }, [url, fgColor, bgColor, correctionLevel]);

  // Check contrast difference
  const isLowContrast = React.useMemo(() => {
    const hexToRgb = (hex: string) => {
      const sanitized = hex.replace("#", "");
      if (sanitized.length !== 6) return [0, 0, 0];
      return [
        parseInt(sanitized.slice(0, 2), 16),
        parseInt(sanitized.slice(2, 4), 16),
        parseInt(sanitized.slice(4, 6), 16),
      ];
    };
    const [r1, g1, b1] = hexToRgb(fgColor);
    const [r2, g2, b2] = hexToRgb(bgColor);
    const diff = Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2);
    return diff < 150;
  }, [fgColor, bgColor]);

  const handleDownloadPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.download = `qrcode-${Date.now()}.png`;
    link.href = qrDataUrl;
    link.click();
    toast("QR Code (PNG) downloaded successfully!", "success");
  };

  const handleDownloadSvg = () => {
    if (!svgString) return;
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = `qrcode-${Date.now()}.svg`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
    toast("QR Code (SVG) downloaded successfully!", "success");
  };

  const handleCopyUrl = async () => {
    if (!url) return;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    toast("Link copied to clipboard.", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setFgColor("#000000");
    setBgColor("#ffffff");
    setCorrectionLevel("M");
    toast("QR styling reset to default.");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Configuration Controls */}
      <div className="lg:col-span-7 space-y-6">
        <div>
          <label className="block text-xs font-semibold text-foreground uppercase tracking-wider mb-2">
            Target URL or Content
          </label>
          <div className="flex gap-2">
            <Input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://tlink.app/example"
            />
            {url && (
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopyUrl}
                title="Copy link"
                className="shrink-0"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              </Button>
            )}
          </div>
        </div>

        {/* Color customization */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-border bg-card space-y-2">
            <label className="block text-xs font-medium text-foreground">
              Foreground Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="h-10 w-12 rounded border border-border cursor-pointer bg-transparent"
              />
              <Input
                type="text"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="font-mono text-xs uppercase"
              />
            </div>
          </div>

          <div className="p-4 rounded-xl border border-border bg-card space-y-2">
            <label className="block text-xs font-medium text-foreground">
              Background Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-10 w-12 rounded border border-border cursor-pointer bg-transparent"
              />
              <Input
                type="text"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="font-mono text-xs uppercase"
              />
            </div>
          </div>
        </div>

        {/* Contrast Warning */}
        {isLowContrast && (
          <div className="flex items-center gap-2.5 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>
              Low color contrast detected. Some camera scanners might struggle to scan this code reliably.
            </span>
          </div>
        )}

        {/* Error Correction Level */}
        <div className="p-4 rounded-xl border border-border bg-card space-y-3">
          <label className="block text-xs font-semibold text-foreground uppercase tracking-wider">
            Error Correction Level
          </label>
          <div className="grid grid-cols-4 gap-2">
            {(["L", "M", "Q", "H"] as const).map((lvl) => {
              const labels = {
                L: "Low (7%)",
                M: "Medium (15%)",
                Q: "Quartile (25%)",
                H: "High (30%)",
              };
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setCorrectionLevel(lvl)}
                  className={`py-2 px-3 rounded-lg border text-xs font-medium transition-all ${
                    correctionLevel === lvl
                      ? "border-primary bg-primary/10 text-primary font-semibold"
                      : "border-border bg-card hover:bg-muted text-muted-foreground"
                  }`}
                >
                  <span className="block font-bold">{lvl}</span>
                  <span className="text-[10px] opacity-80">{labels[lvl].split(" ")[1]}</span>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-muted-foreground">
            Higher error correction enables scans even if the printed code is partially scuffed or damaged.
          </p>
        </div>

        {/* Reset button */}
        <div className="flex justify-end">
          <Button variant="ghost" size="sm" onClick={handleReset} className="gap-1.5 text-xs text-muted-foreground">
            <RefreshCw className="h-3.5 w-3.5" />
            Reset to Defaults
          </Button>
        </div>
      </div>

      {/* QR Code Preview Card */}
      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-md flex flex-col items-center space-y-6">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">Live Preview</span>
            <h3 className="text-base font-bold text-foreground">Scannable QR Code</h3>
          </div>

          <div
            className="p-5 rounded-xl border border-border/80 shadow-xs flex items-center justify-center transition-all"
            style={{ backgroundColor: bgColor }}
          >
            {qrDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={qrDataUrl}
                alt="Generated QR Code"
                className="w-56 h-56 object-contain rounded-md"
              />
            ) : (
              <div className="w-56 h-56 flex items-center justify-center text-muted-foreground text-xs">
                Generating preview...
              </div>
            )}
          </div>

          <p className="text-center text-xs text-muted-foreground max-w-xs truncate">
            {url || "https://tlink.app"}
          </p>

          {/* Download Actions */}
          <div className="w-full grid grid-cols-2 gap-3 pt-2">
            <Button onClick={handleDownloadPng} className="w-full gap-2">
              <Download className="h-4 w-4" />
              Download PNG
            </Button>
            <Button onClick={handleDownloadSvg} variant="outline" className="w-full gap-2">
              <Download className="h-4 w-4" />
              Download SVG
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
