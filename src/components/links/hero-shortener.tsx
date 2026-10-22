"use client";

import * as React from "react";
import { Link2, Copy, Check, ExternalLink, QrCode, ArrowRight, Sparkles, AlertCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { QrGenerator } from "@/components/qr/qr-generator";
import { useToast } from "@/components/ui/toast";
import { validateDestinationUrl } from "@/lib/urls/validation";

interface CreatedLinkResult {
  id: string;
  shortCode: string;
  shortUrl: string;
  destinationUrl: string;
  title?: string;
  createdAt: string;
}

export function HeroShortener() {
  const [url, setUrl] = React.useState("");
  const [customSlug, setCustomSlug] = React.useState("");
  const [showAdvanced, setShowAdvanced] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [result, setResult] = React.useState<CreatedLinkResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [qrModalOpen, setQrModalOpen] = React.useState(false);

  const { toast } = useToast();

  const handleShorten = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!url.trim()) {
      setError("Please enter a valid destination URL.");
      return;
    }

    // Client-side quick check
    const clientVal = validateDestinationUrl(url);
    if (!clientVal.isValid) {
      setError(clientVal.error || "Enter a valid HTTP or HTTPS URL.");
      return;
    }

    setLoading(true);

    try {
      const payload: { url: string; customSlug?: string } = {
        url: clientVal.normalizedUrl || url.trim(),
      };
      if (customSlug.trim()) {
        payload.customSlug = customSlug.trim();
      }

      const res = await fetch("/api/v1/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to create short link. Please try again.");
        setLoading(false);
        return;
      }

      setResult({
        id: data.id,
        shortCode: data.shortCode,
        shortUrl: data.shortUrl,
        destinationUrl: data.destinationUrl,
        title: data.title,
        createdAt: data.createdAt,
      });

      toast("Link shortened successfully!", "success");
    } catch {
      setError("Network error. Could not connect to the shortening service.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result?.shortUrl) return;
    await navigator.clipboard.writeText(result.shortUrl);
    setCopied(true);
    toast("Link copied to clipboard.", "success");
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Shortening Form Card */}
      <form
        onSubmit={handleShorten}
        className="rounded-2xl border border-border bg-card p-4 sm:p-6 shadow-xl shadow-primary/5 space-y-4"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
              <Link2 className="h-4 w-4" />
            </div>
            <input
              type="text"
              placeholder="Paste your long link here (e.g. https://example.com/very/long/url)..."
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError(null);
              }}
              disabled={loading}
              className="w-full h-12 pl-10 pr-4 rounded-xl border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent transition-all"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            isLoading={loading}
            className="h-12 px-6 shrink-0 font-semibold gap-2"
          >
            <span>Shorten Link</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Toggle optional alias */}
        <div className="flex items-center justify-between text-xs pt-1">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-primary hover:underline font-medium flex items-center gap-1"
          >
            <span>{showAdvanced ? "Hide options" : "Customize link alias"}</span>
          </button>
          <span className="text-muted-foreground text-[11px]">Free guest shortening</span>
        </div>

        {showAdvanced && (
          <div className="pt-2 space-y-2 animate-in fade-in">
            <label className="block text-xs font-medium text-foreground">
              Custom Alias (Registered accounts only)
            </label>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-mono bg-muted px-2.5 py-2 rounded-lg border border-border">
                tlink.app/
              </span>
              <Input
                placeholder="my-custom-name"
                value={customSlug}
                onChange={(e) => setCustomSlug(e.target.value)}
                className="font-mono text-xs"
              />
            </div>
            <p className="text-[11px] text-muted-foreground">
              Custom aliases require a free registered account to reserve permanently.
            </p>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium animate-in fade-in">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </form>

      {/* Result Card */}
      {result && (
        <div className="rounded-2xl border border-primary/30 bg-card p-5 sm:p-6 shadow-lg shadow-primary/5 space-y-4 animate-in fade-in slide-in-from-top-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Short Link Created</span>
            </div>
            <span className="text-xs text-muted-foreground">
              Ready to share
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-border bg-background">
            <div className="min-w-0">
              <a
                href={result.shortUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-base font-bold text-primary hover:underline truncate block"
              >
                {result.shortUrl}
              </a>
              <p className="text-xs text-muted-foreground truncate max-w-md mt-0.5">
                Target: {result.destinationUrl}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant={copied ? "secondary" : "primary"}
                size="sm"
                onClick={handleCopy}
                className="gap-1.5"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setQrModalOpen(true)}
                title="Generate QR code"
                className="gap-1.5"
              >
                <QrCode className="h-3.5 w-3.5" />
                <span>QR Code</span>
              </Button>

              <a
                href={result.shortUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center h-8 w-8 rounded-lg border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                title="Visit link"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      <Modal
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        title="QR Code for Short Link"
        description="Scan with any smartphone camera or download high-resolution PNG / SVG."
        className="max-w-2xl"
      >
        {result?.shortUrl && <QrGenerator initialUrl={result.shortUrl} />}
      </Modal>
    </div>
  );
}

