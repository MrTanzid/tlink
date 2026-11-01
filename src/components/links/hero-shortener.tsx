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
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { QrGenerator } from "@/components/qr/qr-generator";
import { useToast } from "@/components/ui/toast";
import { validateDestinationUrl } from "@/lib/urls/validation";
import { getTranslations, type SupportedLanguage, defaultLang } from "@/i18n/utils";

interface CreatedLinkResult {
  id: string;
  shortCode: string;
  shortUrl: string;
  destinationUrl: string;
  title?: string;
  createdAt: string;
}

interface HeroShortenerProps {
  lang?: SupportedLanguage;
}

export function HeroShortener({ lang = defaultLang }: HeroShortenerProps) {
  const t = getTranslations(lang).hero;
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
      setError(t.errorDest || "Please enter a valid destination link.");
      return;
    }

    const clientVal = validateDestinationUrl(url);
    if (!clientVal.isValid) {
      setError(clientVal.error || t.errorInvalid || "Enter a valid HTTP or HTTPS web address.");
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

      toast(t.linkReady || "Short link created successfully.", "success");
    } catch {
      setError(t.errorNetwork || "Network connection issue. Please check your network and retry.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result?.shortUrl) return;
    try {
      await navigator.clipboard.writeText(result.shortUrl);
      setCopied(true);
      toast(t.copied || "Link copied to clipboard.", "success");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast("Could not copy automatically. Please copy manually.", "error");
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      {/* Shortening Form Card */}
      <form
        onSubmit={handleShorten}
        className="rounded-2xl border border-border bg-card/90 backdrop-blur-md p-4 sm:p-5 shadow-sm space-y-3.5 hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors"
      >
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1 min-w-0">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
              <Link2 className="h-4 w-4" />
            </div>
            <input
              type="url"
              inputMode="url"
              placeholder={t.inputPlaceholder}
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError(null);
              }}
              disabled={loading}
              className="w-full h-12 pl-10 pr-4 rounded-xl border border-border bg-surface-2/60 hover:bg-surface-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-palette-lime/40 focus:border-palette-lime/60 transition-all font-mono text-xs sm:text-sm"
              aria-label="Destination URL"
              required
            />
          </div>

          <Button
            type="submit"
            size="lg"
            isLoading={loading}
            className="h-12 px-6 shrink-0 font-semibold gap-2 rounded-xl text-xs active:scale-[0.98] transition-all bg-palette-lime text-black hover:brightness-105"
          >
            <span>{loading ? t.shortening : t.shortenButton}</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Custom Slug Toggle */}
        <div className="flex items-center justify-between text-xs pt-1 px-1">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-muted-foreground hover:text-foreground font-medium flex items-center gap-1.5 transition-colors focus:outline-none"
          >
            <SlidersHorizontal className="w-3 h-3" />
            <span>{showAdvanced ? t.hideCustomAlias : t.customAlias}</span>
          </button>
          <span className="text-muted-foreground text-[11px] font-mono">{t.freePermanentBadge}</span>
        </div>

        {showAdvanced && (
          <div className="pt-2 space-y-2 border-t border-border/60">
            <label className="block text-xs font-semibold text-foreground">
              {t.customAlias.split("(")[0].trim()}
            </label>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-mono bg-surface-2 px-3 py-2 rounded-lg border border-border shrink-0">
                tlink.bond/
              </span>
              <Input
                placeholder={t.aliasPlaceholder}
                value={customSlug}
                onChange={(e) => setCustomSlug(e.target.value)}
                className="font-mono text-xs h-10 min-w-0 flex-1"
              />
            </div>
            <p className="text-[11px] text-muted-foreground">
              {t.aliasDescription}
            </p>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </form>

      {/* Result Card */}
      {result && (
        <div className="rounded-2xl border border-palette-lime/40 bg-card p-4 sm:p-5 shadow-sm space-y-3 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-palette-lime">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.linkReady}</span>
            </div>
            <span className="text-[11px] text-muted-foreground font-mono">
              {t.redirectingAtEdge}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-border bg-surface-1">
            <div className="min-w-0">
              <a
                href={result.shortUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-base font-bold text-foreground hover:text-palette-lime underline underline-offset-4 truncate block transition-colors"
              >
                {result.shortUrl}
              </a>
              <p className="text-xs text-muted-foreground truncate max-w-md mt-0.5 font-mono text-[11px]">
                {t.targetLabel}: {result.destinationUrl}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Button
                variant={copied ? "secondary" : "primary"}
                size="sm"
                onClick={handleCopy}
                className="gap-1.5 rounded-lg text-xs font-semibold"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copied ? t.copied : t.copy}</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setQrModalOpen(true)}
                title={t.qrCode}
                className="gap-1.5 rounded-lg text-xs font-medium"
              >
                <QrCode className="h-3.5 w-3.5" />
                <span>{t.qrCode}</span>
              </Button>

              <a
                href={result.shortUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center h-8 w-8 rounded-lg border border-border hover:bg-surface-2 text-muted-foreground hover:text-foreground transition-colors"
                title="Open short link"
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
        title={t.qrModalTitle}
        description={t.qrModalDesc}
        className="max-w-2xl"
      >
        {result?.shortUrl && <QrGenerator initialUrl={result.shortUrl} />}
      </Modal>
    </div>
  );
}
