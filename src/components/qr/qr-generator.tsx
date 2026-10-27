"use client";

import * as React from "react";
import QRCode from "qrcode";
import {
  Download,
  Copy,
  RefreshCw,
  Check,
  Sparkles,
  AlertTriangle,
  Smartphone,
  Eye,
  Layers,
  Palette,
  ShieldCheck,
  Sliders,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

interface QrGeneratorProps {
  initialUrl?: string;
}

const COLOR_PRESETS = [
  { name: "TLink Signature", fg: "#ceff52", bg: "#152e40" },
  { name: "Pearl Contrast", fg: "#152e40", bg: "#f8f9f3" },
  { name: "Electric Indigo", fg: "#4f46e5", bg: "#f8fafc" },
  { name: "Cyan Horizon", fg: "#0284c7", bg: "#f0f9ff" },
  { name: "Emerald Signal", fg: "#059669", bg: "#ecfdf5" },
  { name: "Midnight Glow", fg: "#60a5fa", bg: "#090d16" },
  { name: "Cyberpunk Amber", fg: "#d97706", bg: "#fffbeb" },
];

export function QrGenerator({ initialUrl = "" }: QrGeneratorProps) {
  const [url, setUrl] = React.useState(initialUrl || "https://tlink.bond");
  const [fgColor, setFgColor] = React.useState("#0f172a");
  const [bgColor, setBgColor] = React.useState("#ffffff");
  const [correctionLevel, setCorrectionLevel] = React.useState<"L" | "M" | "Q" | "H">("Q");
  const [qrSize, setQrSize] = React.useState(600);
  const [qrDataUrl, setQrDataUrl] = React.useState<string>("");
  const [svgString, setSvgString] = React.useState<string>("");
  const [copied, setCopied] = React.useState(false);
  const [phonePreviewOpen, setPhonePreviewOpen] = React.useState(false);

  const { toast } = useToast();

  React.useEffect(() => {
    if (initialUrl) setUrl(initialUrl);
  }, [initialUrl]);

  // Generate QR Code
  React.useEffect(() => {
    const textToEncode = url.trim() || "https://tlink.bond";

    QRCode.toDataURL(textToEncode, {
      width: qrSize,
      margin: 2,
      color: {
        dark: fgColor,
        light: bgColor,
      },
      errorCorrectionLevel: correctionLevel,
    })
      .then((dataUrl) => setQrDataUrl(dataUrl))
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
      .then((svg) => setSvgString(svg))
      .catch((err) => console.error("QR Code SVG error:", err));
  }, [url, fgColor, bgColor, correctionLevel, qrSize]);

  // Contrast calculations
  const contrastRatio = React.useMemo(() => {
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
    return diff;
  }, [fgColor, bgColor]);

  const isLowContrast = contrastRatio < 160;

  const handleDownloadPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.download = `ttech-qr-${Date.now()}.png`;
    link.href = qrDataUrl;
    link.click();
    toast("High-resolution PNG downloaded successfully!", "success");
  };

  const handleDownloadSvg = () => {
    if (!svgString) return;
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = `ttech-qr-${Date.now()}.svg`;
    link.href = blobUrl;
    link.click();
    URL.revokeObjectURL(blobUrl);
    toast("Lossless vector SVG downloaded!", "success");
  };

  const handleCopyUrl = async () => {
    if (!url) return;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    toast("URL copied to clipboard.", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePresetSelect = (preset: (typeof COLOR_PRESETS)[0]) => {
    setFgColor(preset.fg);
    setBgColor(preset.bg);
    toast(`Applied ${preset.name} palette`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Configuration Controls (Left) */}
      <div className="lg:col-span-7 space-y-6">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">
            Target Destination URL
          </label>
          <div className="flex gap-2">
            <Input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://tlink.bond/summer-sale"
              className="text-xs sm:text-sm font-mono"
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

        {/* Curated Color Themes */}
        <div className="p-4 rounded-xl border border-border bg-card space-y-3">
          <label className="block text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Palette className="h-4 w-4 text-primary" />
            Curated Designer Themes
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {COLOR_PRESETS.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => handlePresetSelect(preset)}
                className="flex items-center gap-2 p-2 rounded-lg border border-border bg-background hover:border-primary/40 text-left transition-all text-xs"
              >
                <div
                  className="w-5 h-5 rounded-md border shrink-0 flex items-center justify-center"
                  style={{ backgroundColor: preset.bg }}
                >
                  <div
                    className="w-2.5 h-2.5 rounded-xs"
                    style={{ backgroundColor: preset.fg }}
                  />
                </div>
                <span className="truncate font-medium">{preset.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Color Pickers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-border bg-card space-y-2">
            <label className="block text-xs font-medium text-foreground">
              Foreground (Pattern Color)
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
          <div className="flex items-center gap-2.5 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs animate-in fade-in">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>
              Low color contrast detected. Smartphone camera lenses may struggle to decode this color pairing.
            </span>
          </div>
        )}

        {/* Error Correction & Output Quality */}
        <div className="p-4 rounded-xl border border-border bg-card space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <Sliders className="h-4 w-4 text-primary" />
              Reed-Solomon Error Correction
            </label>
            <span className="text-[11px] text-muted-foreground">Print Resilience</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {(["L", "M", "Q", "H"] as const).map((lvl) => {
              const info = {
                L: "7% damage recovery",
                M: "15% damage recovery",
                Q: "25% damage recovery",
                H: "30% maximum recovery",
              };
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setCorrectionLevel(lvl)}
                  className={`py-2 px-2.5 rounded-lg border text-xs font-medium transition-all ${
                    correctionLevel === lvl
                      ? "border-primary bg-primary/10 text-primary font-semibold shadow-xs"
                      : "border-border bg-card hover:bg-muted text-muted-foreground"
                  }`}
                >
                  <span className="block font-bold">{lvl}</span>
                  <span className="text-[9px] block opacity-80">{info[lvl].split(" ")[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Reset */}
        <div className="flex items-center justify-between pt-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPhonePreviewOpen(!phonePreviewOpen)}
            className="text-xs gap-1.5 text-primary"
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span>{phonePreviewOpen ? "Hide Phone Simulator" : "Preview in Smartphone Simulator"}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setFgColor("#0f172a");
              setBgColor("#ffffff");
              setCorrectionLevel("Q");
              toast("QR styling reset to default.");
            }}
            className="gap-1.5 text-xs text-muted-foreground"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
      </div>

      {/* Right Column: Studio Live Preview */}
      <div className="lg:col-span-5 flex flex-col items-center">
        {phonePreviewOpen ? (
          /* Phone Camera Mockup Simulator */
          <div className="w-full max-w-xs rounded-[2.5rem] border-4 border-slate-800 bg-slate-950 p-4 shadow-2xl relative animate-in zoom-in-95">
            {/* Camera notch */}
            <div className="w-24 h-4 bg-slate-800 rounded-full mx-auto mb-4" />

            <div className="rounded-2xl bg-slate-900 p-6 flex flex-col items-center justify-center space-y-4 relative overflow-hidden">
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800">
                 Camera Scanner Active
              </span>

              {/* Viewfinder brackets */}
              <div
                className="relative p-4 rounded-xl shadow-inner border border-white/10"
                style={{ backgroundColor: bgColor }}
              >
                {qrDataUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qrDataUrl}
                    alt="Phone QR Scan"
                    className="w-44 h-44 object-contain"
                  />
                )}
                {/* Viewfinder crosshairs */}
                <div className="absolute inset-0 border-2 border-emerald-500/60 rounded-xl pointer-events-none animate-pulse" />
              </div>

              {/* Simulated pop-up notification */}
              <div className="w-full p-2.5 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-center">
                <span className="text-[10px] text-white/70 block">Detected URL:</span>
                <span className="text-xs text-white font-mono font-semibold truncate block">
                  {url}
                </span>
              </div>
            </div>

            <div className="w-32 h-1 bg-slate-800 rounded-full mx-auto mt-4" />
          </div>
        ) : (
          /* Standard Card Preview */
          <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-xl shadow-primary/5 flex flex-col items-center space-y-6">
            <div className="text-center space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Lossless Vector Preview
              </span>
              <h3 className="text-base font-extrabold text-foreground">Print & Digital Master</h3>
            </div>

            <div
              className="p-6 rounded-2xl border border-border/80 shadow-md flex items-center justify-center transition-all"
              style={{ backgroundColor: bgColor }}
            >
              {qrDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={qrDataUrl}
                  alt="Generated Studio QR Code"
                  className="w-56 h-56 object-contain rounded-md"
                />
              ) : (
                <div className="w-56 h-56 flex items-center justify-center text-muted-foreground text-xs">
                  Generating canvas...
                </div>
              )}
            </div>

            <p className="text-center text-xs text-muted-foreground max-w-xs font-mono truncate">
              {url}
            </p>

            {/* Export Buttons */}
            <div className="w-full grid grid-cols-2 gap-3 pt-2">
              <Button onClick={handleDownloadPng} className="w-full gap-2 shadow-xs">
                <Download className="h-4 w-4" />
                PNG (Raster)
              </Button>
              <Button onClick={handleDownloadSvg} variant="outline" className="w-full gap-2">
                <Download className="h-4 w-4" />
                SVG (Vector)
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
