"use client";

import * as React from "react";
import {
  Link2,
  Copy,
  Check,
  ExternalLink,
  QrCode,
  ArrowRight,
  Sparkles,
  AlertCircle,
  ShieldCheck,
  GitFork,
  Activity,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Badge } from "@/components/ui/badge";
import { QrGenerator } from "@/components/qr/qr-generator";
import { LinkSafetyInspector } from "@/components/tools/link-safety-inspector";
import { useToast } from "@/components/ui/toast";
import { validateDestinationUrl } from "@/lib/urls/validation";

interface CreatedLinkResult {
  id: string;
  shortCode: string;
  shortUrl: string;
  destinationUrl: string;
  title?: string;
  isAbTest?: boolean;
}

export function HeroStudio() {
  const [activeTab, setActiveTab] = React.useState<"shorten" | "ab_split" | "safety">("shorten");

  // Shorten State
  const [url, setUrl] = React.useState("");
  const [customSlug, setCustomSlug] = React.useState("");
  const [showAdvanced, setShowAdvanced] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  // A/B Split State
  const [abUrlA, setAbUrlA] = React.useState("");
  const [abUrlB, setAbUrlB] = React.useState("");
  const [abSlug, setAbSlug] = React.useState("");
  const [abLoading, setAbLoading] = React.useState(false);
  const [abError, setAbError] = React.useState<string | null>(null);

  // Shared Result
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
        isAbTest: false,
      });

      toast("Link shortened successfully!", "success");
    } catch {
      setError("Network error. Could not connect to the shortening service.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAbSplit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAbError(null);

    if (!abUrlA.trim() || !abUrlB.trim()) {
      setAbError("Both Variant A and Variant B destination URLs are required.");
      return;
    }

    const valA = validateDestinationUrl(abUrlA);
    const valB = validateDestinationUrl(abUrlB);

    if (!valA.isValid) {
      setAbError(`Variant A: ${valA.error || "Invalid URL"}`);
      return;
    }
    if (!valB.isValid) {
      setAbError(`Variant B: ${valB.error || "Invalid URL"}`);
      return;
    }

    setAbLoading(true);

    try {
      const payload: {
        url: string;
        customSlug?: string;
        isAbTest: boolean;
        variants: { destinationUrl: string; weight: number; label: string }[];
      } = {
        url: valA.normalizedUrl || abUrlA.trim(),
        isAbTest: true,
        variants: [
          {
            destinationUrl: valB.normalizedUrl || abUrlB.trim(),
            weight: 50,
            label: "Variant B",
          },
        ],
      };

      if (abSlug.trim()) {
        payload.customSlug = abSlug.trim();
      }

      const res = await fetch("/api/v1/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setAbError(data.error || "Failed to create A/B split link. Please try again.");
        setAbLoading(false);
        return;
      }

      setResult({
        id: data.id,
        shortCode: data.shortCode,
        shortUrl: data.shortUrl,
        destinationUrl: data.destinationUrl,
        title: "A/B Split Test (50/50)",
        isAbTest: true,
      });

      toast("A/B Split link generated successfully!", "success");
    } catch {
      setAbError("Network error while creating A/B test link.");
    } finally {
      setAbLoading(false);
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
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {/* Studio Mode Selector Pills */}
      <div className="flex items-center justify-center">
        <div className="inline-flex rounded-xl border border-border bg-surface-1/90 p-1 shadow-subtle backdrop-blur-md">
          <button
            type="button"
            onClick={() => {
              setActiveTab("shorten");
              setResult(null);
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "shorten"
                ? "bg-surface-2 text-foreground shadow-xs border border-border"
                : "text-muted-foreground hover:text-foreground hover:bg-surface-2/60"
            }`}
          >
            <Link2 className="h-3.5 w-3.5" />
            <span>Instant Shorten</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("ab_split");
              setResult(null);
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "ab_split"
                ? "bg-surface-2 text-foreground shadow-xs border border-border"
                : "text-muted-foreground hover:text-foreground hover:bg-surface-2/60"
            }`}
          >
            <GitFork className="h-3.5 w-3.5" />
            <span>A/B Traffic Split</span>
            <span className="text-[9px] font-mono py-0.5 px-1.5 rounded-full bg-palette-lime/10 text-palette-lime border border-palette-lime/25">
              Free
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("safety");
              setResult(null);
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "safety"
                ? "bg-surface-2 text-foreground shadow-xs border border-border"
                : "text-muted-foreground hover:text-foreground hover:bg-surface-2/60"
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Threat Scanner</span>
          </button>
        </div>
      </div>

      {/* TAB 1: INSTANT SHORTEN */}
      {activeTab === "shorten" && (
        <form
          onSubmit={handleShorten}
          className="rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-subtle space-y-4 animate-in fade-in transition-all hover:border-zinc-400 dark:hover:border-zinc-700"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
                <Link2 className="h-4 w-4" />
              </div>
              <input
                type="text"
                placeholder="Paste long URL (e.g. https://example.com/deep/page)..."
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (error) setError(null);
                }}
                disabled={loading}
                className="w-full h-12 pl-10 pr-4 rounded-xl border border-border bg-surface-2/40 hover:bg-surface-2/60 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-palette-lime/40 focus-visible:border-palette-lime/70 transition-all font-mono text-xs sm:text-sm"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              isLoading={loading}
              className="h-12 px-6 shrink-0 font-semibold gap-2 rounded-xl text-xs active:scale-95 transition-all shadow-sm bg-palette-lime text-black hover:brightness-105 glow-lime-sm"
            >
              <span>Shorten URL</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-foreground hover:underline font-medium flex items-center gap-1 font-mono text-xs"
            >
              <span>{showAdvanced ? "Hide alias options" : "Customize link alias / slug"}</span>
            </button>
            <span className="text-muted-foreground text-[11px] font-mono">Free guest shortening with QR export</span>
          </div>

          {showAdvanced && (
            <div className="pt-2 space-y-2 animate-in fade-in">
              <label className="block text-xs font-semibold text-foreground font-mono">
                Custom Alias / Slug (e.g. tlink.bond/summer-sale)
              </label>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground font-mono bg-surface-2 px-2.5 py-2 rounded-lg border border-border">
                  tlink.bond/
                </span>
                <Input
                  placeholder="my-custom-slug"
                  value={customSlug}
                  onChange={(e) => setCustomSlug(e.target.value)}
                  className="font-mono text-xs rounded-lg"
                />
              </div>
              <p className="text-[11px] text-muted-foreground">
                Custom slugs require a free account to permanently reserve and protect from being claimed by others.
              </p>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium animate-in fade-in">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </form>
      )}

      {/* TAB 2: A/B SPLIT TESTING */}
      {activeTab === "ab_split" && (
        <form
          onSubmit={handleCreateAbSplit}
          className="rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-4 animate-in fade-in hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <GitFork className="h-4 w-4 text-foreground" />
              <h3 className="font-bold text-foreground text-sm">Create a 50/50 A/B Traffic Split Link</h3>
            </div>
            <p className="text-xs text-muted-foreground">
              Provide two different landing pages. Our edge router alternates incoming visitors evenly so you can compare conversion results without third-party services.
            </p>
          </div>

          <div className="space-y-3 pt-1">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Variant A Destination (50% Traffic) <span className="text-destructive">*</span>
              </label>
              <Input
                type="text"
                placeholder="https://mysite.com/landing-page-a"
                value={abUrlA}
                onChange={(e) => setAbUrlA(e.target.value)}
                disabled={abLoading}
                className="text-xs rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Variant B Destination (50% Traffic) <span className="text-destructive">*</span>
              </label>
              <Input
                type="text"
                placeholder="https://mysite.com/landing-page-b"
                value={abUrlB}
                onChange={(e) => setAbUrlB(e.target.value)}
                disabled={abLoading}
                className="text-xs rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Custom Alias (Optional)
              </label>
              <Input
                placeholder="e.g. spring-test"
                value={abSlug}
                onChange={(e) => setAbSlug(e.target.value)}
                disabled={abLoading}
                className="font-mono text-xs rounded-lg"
              />
            </div>
          </div>

          {abError && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium animate-in fade-in">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{abError}</span>
            </div>
          )}

          <div className="pt-2 flex justify-end">
            <Button
              type="submit"
              size="lg"
              isLoading={abLoading}
              className="h-11 px-6 font-semibold gap-2 rounded-xl text-xs active:scale-95 transition-all shadow-xs"
            >
              <span>Generate A/B Split Link</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </form>
      )}

      {/* TAB 3: THREAT SCANNER */}
      {activeTab === "safety" && (
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs animate-in fade-in hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors">
          <LinkSafetyInspector initialUrl="" />
        </div>
      )}

      {/* RESULT CARD (FOR SHORTEN AND A/B SPLIT) */}
      {result && (
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sm space-y-4 animate-in fade-in slide-in-from-top-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold font-mono uppercase tracking-wider text-foreground">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{result.isAbTest ? "A/B Split Link Active" : "Short Link Created"}</span>
            </div>
            {result.isAbTest ? (
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground border border-border inline-flex items-center gap-1">
                <GitFork className="h-3 w-3" />
                <span>50/50 Balanced</span>
              </span>
            ) : (
              <span className="text-xs text-muted-foreground font-mono">Ready to share</span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-border bg-surface-2/40">
            <div className="min-w-0">
              <a
                href={result.shortUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-base font-bold text-foreground hover:underline truncate block"
              >
                {result.shortUrl}
              </a>
              <p className="text-xs text-muted-foreground truncate max-w-md mt-0.5 font-mono">
                Target: {result.destinationUrl}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant={copied ? "secondary" : "primary"}
                size="sm"
                onClick={handleCopy}
                className="gap-1.5 rounded-lg text-xs"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setQrModalOpen(true)}
                title="Generate QR code"
                className="gap-1.5 rounded-lg text-xs"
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
        title="QR Code Studio"
        description="Download vector SVG and raster PNG or test on the smartphone viewfinder simulator."
        className="max-w-2xl"
      >
        {result?.shortUrl && <QrGenerator initialUrl={result.shortUrl} />}
      </Modal>
    </div>
  );
}
