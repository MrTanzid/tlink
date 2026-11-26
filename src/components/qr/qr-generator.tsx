"use client";

import * as React from "react";
import QRCode from "qrcode";
import {
  Download,
  Copy,
  RefreshCw,
  Check,
  AlertTriangle,
  Smartphone,
  Palette,
  Sliders,
  Link2,
  Wifi,
  UserSquare2,
  Mail,
  FileText,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

interface QrGeneratorProps {
  initialUrl?: string;
}

type QrMode = "url" | "wifi" | "vcard" | "email" | "text";

const COLOR_PRESETS = [
  { name: "Neon Luxury", fg: "#a7f432", bg: "#000000" },
  { name: "Obsidian Classic", fg: "#000000", bg: "#ffffff" },
  { name: "Electric Indigo", fg: "#4f46e5", bg: "#f8fafc" },
  { name: "Cyan Horizon", fg: "#0284c7", bg: "#f0f9ff" },
  { name: "Emerald Signal", fg: "#059669", bg: "#ecfdf5" },
  { name: "Midnight Glow", fg: "#60a5fa", bg: "#090d16" },
  { name: "Cyberpunk Amber", fg: "#d97706", bg: "#fffbeb" },
];

function escapeWifi(val: string): string {
  return val.replace(/([\\;,:"])/g, "\\$1");
}

function escapeXml(val: string): string {
  return val.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m] || m));
}

export function QrGenerator({ initialUrl = "" }: QrGeneratorProps) {
  const [mode, setMode] = React.useState<QrMode>("url");
  const [url, setUrl] = React.useState(initialUrl || "https://tlink.bond");

  // Wi-Fi fields
  const [wifiSsid, setWifiSsid] = React.useState("");
  const [wifiPass, setWifiPass] = React.useState("");
  const [wifiEnc, setWifiEnc] = React.useState<"WPA" | "WEP" | "nopass">("WPA");

  // vCard fields
  const [vcName, setVcName] = React.useState("");
  const [vcOrg, setVcOrg] = React.useState("");
  const [vcPhone, setVcPhone] = React.useState("");
  const [vcEmail, setVcEmail] = React.useState("");
  const [vcUrl, setVcUrl] = React.useState("");

  // Email fields
  const [mailTo, setMailTo] = React.useState("");
  const [mailSubject, setMailSubject] = React.useState("");

  // Plain text
  const [plainText, setPlainText] = React.useState("");

  // Styling
  const [fgColor, setFgColor] = React.useState("#0f172a");
  const [bgColor, setBgColor] = React.useState("#ffffff");
  const [correctionLevel, setCorrectionLevel] = React.useState<"L" | "M" | "Q" | "H">("Q");
  const [centerBadge, setCenterBadge] = React.useState("");
  const [frameLabel, setFrameLabel] = React.useState("");
  const [qrSize] = React.useState(600);
  const [qrDataUrl, setQrDataUrl] = React.useState<string>("");
  const [svgString, setSvgString] = React.useState<string>("");
  const [copied, setCopied] = React.useState(false);
  const [phonePreviewOpen, setPhonePreviewOpen] = React.useState(false);

  const { toast } = useToast();

  React.useEffect(() => {
    if (initialUrl) {
      setMode("url");
      setUrl(initialUrl);
    }
  }, [initialUrl]);

  const encodedPayload = React.useMemo(() => {
    switch (mode) {
      case "wifi":
        return `WIFI:T:${wifiEnc};S:${escapeWifi(wifiSsid || "MyNetwork")};P:${wifiEnc === "nopass" ? "" : escapeWifi(wifiPass)};;`;
      case "vcard":
        return [
          "BEGIN:VCARD",
          "VERSION:3.0",
          `FN:${vcName || "Alex Rivera"}`,
          vcOrg ? `ORG:${vcOrg}` : "",
          vcPhone ? `TEL:${vcPhone}` : "",
          vcEmail ? `EMAIL:${vcEmail}` : "",
          vcUrl ? `URL:${vcUrl}` : "",
          "END:VCARD",
        ]
          .filter(Boolean)
          .join("\n");
      case "email": {
        const params = mailSubject ? `?subject=${encodeURIComponent(mailSubject)}` : "";
        return `mailto:${mailTo || "hello@example.com"}${params}`;
      }
      case "text":
        return plainText.trim() || "Hello from TLink QR Studio";
      case "url":
      default:
        return url.trim() || "https://tlink.bond";
    }
  }, [mode, url, wifiSsid, wifiPass, wifiEnc, vcName, vcOrg, vcPhone, vcEmail, vcUrl, mailTo, mailSubject, plainText]);

  // If center badge is set, enforce H (30%) error correction so badge occlusion stays scannable
  const effectiveCorrectionLevel = centerBadge.trim() ? "H" : correctionLevel;

  React.useEffect(() => {
    let cancelled = false;

    async function renderQr() {
      try {
        const baseSvg = await QRCode.toString(encodedPayload, {
          type: "svg",
          margin: 2,
          color: {
            dark: fgColor,
            light: bgColor,
          },
          errorCorrectionLevel: effectiveCorrectionLevel,
        });

        let finalSvg = baseSvg;
        const badge = centerBadge.trim().slice(0, 4);
        const label = frameLabel.trim().slice(0, 28);

        // Inject crisp center badge and/or bottom caption into SVG
        if (badge || label) {
          const viewBoxMatch = baseSvg.match(/viewBox="0 0 (\d+) (\d+)"/);
          const vbW = viewBoxMatch ? parseInt(viewBoxMatch[1], 10) : 33;
          const vbH = viewBoxMatch ? parseInt(viewBoxMatch[2], 10) : 33;
          const extraH = label ? Math.round(vbH * 0.2) : 0;
          const totalH = vbH + extraH;

          let additions = "";
          if (badge) {
            const boxSize = vbW * 0.24;
            const bx = (vbW - boxSize) / 2;
            const by = (vbH - boxSize) / 2;
            additions += `<rect x="${bx}" y="${by}" width="${boxSize}" height="${boxSize}" rx="${boxSize * 0.22}" fill="${escapeXml(bgColor)}" stroke="${escapeXml(fgColor)}" stroke-width="${vbW * 0.018}" />`;
            additions += `<text x="${vbW / 2}" y="${vbH / 2}" text-anchor="middle" dominant-baseline="central" fill="${escapeXml(fgColor)}" font-family="monospace, sans-serif" font-weight="800" font-size="${boxSize * 0.42}">${escapeXml(badge)}</text>`;
          }
          if (label) {
            additions += `<rect x="0" y="${vbH}" width="${vbW}" height="${extraH}" fill="${escapeXml(bgColor)}" />`;
            additions += `<text x="${vbW / 2}" y="${vbH + extraH * 0.58}" text-anchor="middle" dominant-baseline="central" fill="${escapeXml(fgColor)}" font-family="sans-serif" font-weight="800" font-size="${extraH * 0.55}">${escapeXml(label)}</text>`;
          }

          finalSvg = baseSvg
            .replace(/viewBox="0 0 \d+ \d+"/, `viewBox="0 0 ${vbW} ${totalH}"`)
            .replace("</svg>", `${additions}</svg>`);
        }

        if (!cancelled) setSvgString(finalSvg);

        // Render high-res PNG via Canvas
        const canvas = document.createElement("canvas");
        const labelPx = label ? Math.round(qrSize * 0.14) : 0;
        canvas.width = qrSize;
        canvas.height = qrSize + labelPx;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const baseQrCanvas = document.createElement("canvas");
        await QRCode.toCanvas(baseQrCanvas, encodedPayload, {
          width: qrSize,
          margin: 2,
          color: {
            dark: fgColor,
            light: bgColor,
          },
          errorCorrectionLevel: effectiveCorrectionLevel,
        });

        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(baseQrCanvas, 0, 0);

        if (badge) {
          const boxPx = Math.round(qrSize * 0.22);
          const bx = (qrSize - boxPx) / 2;
          const by = (qrSize - boxPx) / 2;
          const radius = Math.round(boxPx * 0.2);

          ctx.fillStyle = bgColor;
          ctx.strokeStyle = fgColor;
          ctx.lineWidth = Math.max(4, Math.round(qrSize * 0.012));
          ctx.beginPath();
          ctx.roundRect(bx, by, boxPx, boxPx, radius);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = fgColor;
          ctx.font = `800 ${Math.round(boxPx * 0.36)}px ui-monospace, SFMono-Regular, Menlo, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(badge, qrSize / 2, qrSize / 2 + 2);
        }

        if (label) {
          ctx.fillStyle = fgColor;
          ctx.font = `800 ${Math.round(labelPx * 0.5)}px system-ui, -apple-system, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(label, qrSize / 2, qrSize + labelPx * 0.45);
        }

        if (!cancelled) setQrDataUrl(canvas.toDataURL("image/png"));
      } catch (err) {
        console.error("QR render error:", err);
      }
    }

    const timer = window.setTimeout(() => {
      renderQr();
    }, 130);

    return () => {
      window.clearTimeout(timer);
      cancelled = true;
    };
  }, [encodedPayload, fgColor, bgColor, effectiveCorrectionLevel, qrSize, centerBadge, frameLabel]);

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
    return Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2);
  }, [fgColor, bgColor]);

  const isLowContrast = contrastRatio < 160;

  const handleDownloadPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.download = `tlink-qr-${mode}-${Date.now()}.png`;
    link.href = qrDataUrl;
    link.click();
    toast("PNG downloaded", "success");
  };

  const handleDownloadSvg = () => {
    if (!svgString) return;
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = `tlink-qr-${mode}-${Date.now()}.svg`;
    link.href = blobUrl;
    link.click();
    URL.revokeObjectURL(blobUrl);
    toast("SVG downloaded", "success");
  };

  const handleCopyPayload = async () => {
    if (!encodedPayload) return;
    await navigator.clipboard.writeText(encodedPayload);
    setCopied(true);
    toast("Encoded QR payload copied", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePresetSelect = (preset: (typeof COLOR_PRESETS)[0]) => {
    setFgColor(preset.fg);
    setBgColor(preset.bg);
    toast(`Applied ${preset.name} palette`);
  };

  const modes: { id: QrMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "url", label: "URL", icon: Link2 },
    { id: "wifi", label: "Wi-Fi", icon: Wifi },
    { id: "vcard", label: "vCard", icon: UserSquare2 },
    { id: "email", label: "Email", icon: Mail },
    { id: "text", label: "Text", icon: FileText },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Configuration Controls (Left) */}
      <div className="lg:col-span-7 space-y-6">
        {/* Payload Mode Selector */}
        <div className="space-y-2" role="group" aria-label="QR Content Type">
          <span className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            QR Content Type
          </span>
          <div className="flex flex-wrap gap-1.5">
            {modes.map((m) => {
              const Icon = m.icon;
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMode(m.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    active
                      ? "bg-palette-lime/15 text-palette-lime border-palette-lime/40"
                      : "bg-card text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Inputs by Mode */}
        {mode === "url" && (
          <div>
            <label
              htmlFor="qr-url-input"
              className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-2"
            >
              Target Destination URL
            </label>
            <div className="flex gap-2">
              <Input
                id="qr-url-input"
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://tlink.bond/summer-sale"
                className="font-mono"
              />
              {url && (
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={handleCopyPayload}
                  aria-label="Copy link payload"
                  className="shrink-0 h-11 w-11"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </Button>
              )}
            </div>
          </div>
        )}

        {mode === "wifi" && (
          <div className="p-4 rounded-xl border border-border bg-card space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="qr-wifi-ssid" className="text-xs font-medium text-foreground block">
                  Network Name (SSID)
                </label>
                <Input
                  id="qr-wifi-ssid"
                  value={wifiSsid}
                  onChange={(e) => setWifiSsid(e.target.value)}
                  placeholder="Guest_WiFi"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="qr-wifi-enc" className="text-xs font-medium text-foreground block">
                  Security Type
                </label>
                <select
                  id="qr-wifi-enc"
                  value={wifiEnc}
                  onChange={(e) => setWifiEnc(e.target.value as "WPA" | "WEP" | "nopass")}
                  className="w-full h-11 rounded-xl border border-input bg-surface-1 px-3.5 text-base sm:text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="WPA">WPA / WPA2 / WPA3</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">Open (No Password)</option>
                </select>
              </div>
            </div>
            {wifiEnc !== "nopass" && (
              <div className="space-y-1.5">
                <label htmlFor="qr-wifi-pass" className="text-xs font-medium text-foreground block">
                  Wi-Fi Password
                </label>
                <Input
                  id="qr-wifi-pass"
                  value={wifiPass}
                  onChange={(e) => setWifiPass(e.target.value)}
                  placeholder="Enter Wi-Fi password"
                  className="font-mono"
                />
              </div>
            )}
          </div>
        )}

        {mode === "vcard" && (
          <div className="p-4 rounded-xl border border-border bg-card grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="qr-vc-name" className="text-xs font-medium text-foreground block">
                Full Name
              </label>
              <Input
                id="qr-vc-name"
                value={vcName}
                onChange={(e) => setVcName(e.target.value)}
                placeholder="Alex Rivera"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="qr-vc-org" className="text-xs font-medium text-foreground block">
                Company / Role
              </label>
              <Input
                id="qr-vc-org"
                value={vcOrg}
                onChange={(e) => setVcOrg(e.target.value)}
                placeholder="TTech Studio"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="qr-vc-phone" className="text-xs font-medium text-foreground block">
                Phone
              </label>
              <Input
                id="qr-vc-phone"
                value={vcPhone}
                onChange={(e) => setVcPhone(e.target.value)}
                placeholder="+1 555 0199"
                className="font-mono"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="qr-vc-email" className="text-xs font-medium text-foreground block">
                Email
              </label>
              <Input
                id="qr-vc-email"
                value={vcEmail}
                onChange={(e) => setVcEmail(e.target.value)}
                placeholder="alex@example.com"
                className="font-mono"
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="qr-vc-url" className="text-xs font-medium text-foreground block">
                Website
              </label>
              <Input
                id="qr-vc-url"
                value={vcUrl}
                onChange={(e) => setVcUrl(e.target.value)}
                placeholder="https://tlink.bond"
                className="font-mono"
              />
            </div>
          </div>
        )}

        {mode === "email" && (
          <div className="p-4 rounded-xl border border-border bg-card grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="qr-mail-to" className="text-xs font-medium text-foreground block">
                Recipient Email
              </label>
              <Input
                id="qr-mail-to"
                value={mailTo}
                onChange={(e) => setMailTo(e.target.value)}
                placeholder="support@example.com"
                className="font-mono"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="qr-mail-subject" className="text-xs font-medium text-foreground block">
                Subject (Optional)
              </label>
              <Input
                id="qr-mail-subject"
                value={mailSubject}
                onChange={(e) => setMailSubject(e.target.value)}
                placeholder="Partnership Inquiry"
              />
            </div>
          </div>
        )}

        {mode === "text" && (
          <div className="space-y-1.5">
            <label
              htmlFor="qr-plain-text"
              className="text-xs font-semibold uppercase tracking-wider text-foreground block"
            >
              Plain Text Content
            </label>
            <textarea
              id="qr-plain-text"
              rows={3}
              value={plainText}
              onChange={(e) => setPlainText(e.target.value)}
              placeholder="Enter any coupon code, note, or instructions..."
              className="w-full rounded-xl border border-input bg-surface-1 p-3.5 text-base sm:text-sm font-mono text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        )}

        {/* Center Monogram & Frame Label */}
        <div className="p-4 rounded-xl border border-border bg-card grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label
              htmlFor="qr-center-badge"
              className="text-xs font-semibold text-foreground flex items-center gap-1.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-palette-lime" aria-hidden="true" />
              Center Badge (Max 4 chars)
            </label>
            <Input
              id="qr-center-badge"
              value={centerBadge}
              onChange={(e) => setCenterBadge(e.target.value.slice(0, 4))}
              placeholder="e.g. TL, VIP"
              className="font-mono uppercase"
              maxLength={4}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="qr-frame-label" className="text-xs font-semibold text-foreground block">
              Bottom CTA Label (Optional)
            </label>
            <Input
              id="qr-frame-label"
              value={frameLabel}
              onChange={(e) => setFrameLabel(e.target.value.slice(0, 28))}
              placeholder="e.g. SCAN ME"
              maxLength={28}
            />
          </div>
        </div>

        {/* Curated Color Themes */}
        <div className="p-4 rounded-xl border border-border bg-card space-y-3">
          <span className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Palette className="h-4 w-4 text-primary" aria-hidden="true" />
            Curated Designer Themes
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {COLOR_PRESETS.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => handlePresetSelect(preset)}
                className="flex items-center gap-2 p-2 rounded-lg border border-border bg-background hover:border-primary/40 text-left transition-colors text-xs"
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
            <label htmlFor="qr-fg-hex" className="block text-xs font-medium text-foreground">
              Foreground (Pattern Color)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                aria-label="Pick QR foreground color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="h-10 w-12 rounded border border-border cursor-pointer bg-transparent shrink-0"
              />
              <Input
                id="qr-fg-hex"
                type="text"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="font-mono uppercase"
              />
            </div>
          </div>

          <div className="p-4 rounded-xl border border-border bg-card space-y-2">
            <label htmlFor="qr-bg-hex" className="block text-xs font-medium text-foreground">
              Background Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                aria-label="Pick QR background color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-10 w-12 rounded border border-border cursor-pointer bg-transparent shrink-0"
              />
              <Input
                id="qr-bg-hex"
                type="text"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="font-mono uppercase"
              />
            </div>
          </div>
        </div>

        {/* Contrast Warning */}
        {isLowContrast && (
          <div
            role="alert"
            className="flex items-center gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs"
          >
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Low color contrast detected. Smartphone camera lenses may struggle to decode this color pairing.
            </span>
          </div>
        )}

        {/* Error Correction & Output Quality */}
        <div className="p-4 rounded-xl border border-border bg-card space-y-3" role="group" aria-label="Reed-Solomon Error Correction">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <Sliders className="h-4 w-4 text-primary" aria-hidden="true" />
              Reed-Solomon Error Correction
            </span>
            <span className="text-xs text-muted-foreground tabular-nums">
              {centerBadge.trim() ? "Locked to H (30%) for Center Badge" : "Print Resilience"}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {(["L", "M", "Q", "H"] as const).map((lvl) => {
              const info = {
                L: "7% recovery",
                M: "15% recovery",
                Q: "25% recovery",
                H: "30% recovery",
              };
              const isSelected = effectiveCorrectionLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  aria-pressed={isSelected}
                  disabled={!!centerBadge.trim()}
                  onClick={() => setCorrectionLevel(lvl)}
                  className={`py-2 px-2.5 rounded-lg border text-xs font-medium transition-colors disabled:opacity-60 ${
                    isSelected
                      ? "border-primary bg-primary/10 text-primary font-semibold"
                      : "border-border bg-card hover:bg-surface-2 text-muted-foreground"
                  }`}
                >
                  <span className="block font-bold">{lvl}</span>
                  <span className="text-[11px] block opacity-80 tabular-nums">{info[lvl].split(" ")[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Reset */}
        <div className="flex items-center justify-between pt-1">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setPhonePreviewOpen(!phonePreviewOpen)}
            className="text-xs gap-1.5 text-primary"
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{phonePreviewOpen ? "Hide Phone Simulator" : "Preview in Smartphone Simulator"}</span>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setFgColor("#0f172a");
              setBgColor("#ffffff");
              setCorrectionLevel("Q");
              setCenterBadge("");
              setFrameLabel("");
              toast("QR styling reset to default");
            }}
            className="gap-1.5 text-xs text-muted-foreground"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </Button>
        </div>
      </div>

      {/* Right Column: Studio Live Preview */}
      <div className="lg:col-span-5 flex flex-col items-center">
        {phonePreviewOpen ? (
          <div className="w-full max-w-xs rounded-[2.5rem] border-4 border-zinc-800 bg-zinc-950 p-4 shadow-surface relative">
            <div className="w-24 h-4 bg-zinc-800 rounded-full mx-auto mb-4" />

            <div className="rounded-2xl bg-zinc-900 p-6 flex flex-col items-center justify-center space-y-4 relative overflow-hidden">
              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800">
                Camera Scanner Active
              </span>

              <div
                className="relative p-4 rounded-xl border border-white/10"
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
                <div className="absolute inset-0 border-2 border-emerald-500/60 rounded-xl pointer-events-none" />
              </div>

              <div className="w-full p-2.5 rounded-lg bg-white/10 border border-white/20 text-center">
                <span className="text-[11px] text-white/70 block">Detected Payload</span>
                <span className="text-xs text-white font-mono font-semibold truncate block">
                  {encodedPayload}
                </span>
              </div>
            </div>

            <div className="w-32 h-1 bg-zinc-800 rounded-full mx-auto mt-4" />
          </div>
        ) : (
          <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 flex flex-col items-center space-y-6">
            <div className="text-center space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Lossless Vector Preview
              </span>
              <h3 className="text-base font-bold text-foreground">Print &amp; Digital Master</h3>
            </div>

            <div
              className="p-6 rounded-2xl border border-border flex items-center justify-center transition-colors"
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
              {encodedPayload}
            </p>

            <div className="w-full grid grid-cols-2 gap-3 pt-2">
              <Button type="button" onClick={handleDownloadPng} className="w-full gap-2">
                <Download className="h-4 w-4" aria-hidden="true" />
                PNG (Raster)
              </Button>
              <Button type="button" onClick={handleDownloadSvg} variant="outline" className="w-full gap-2">
                <Download className="h-4 w-4" aria-hidden="true" />
                SVG (Vector)
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
