"use client";

import * as React from "react";
import Link from "next/link";
import {
  Link2,
  Copy,
  Check,
  ExternalLink,
  QrCode,
  ArrowRight,
  AlertCircle,
  SlidersHorizontal,
  Wand2,
  History,
  Trash2,
} from "lucide-react";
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

interface HeroShortenerProps {
  onDestinationChange?: (url: string) => void;
  onShortLinkCreated?: (shortUrl: string, destinationUrl: string) => void;
}

const RECENT_STORAGE_KEY = "tlink_recent_guest_links_v1";

export function HeroShortener({
  onDestinationChange,
  onShortLinkCreated,
}: HeroShortenerProps = {}) {
  const [url, setUrl] = React.useState("");
  const [customSlug, setCustomSlug] = React.useState("");
  const [showAdvanced, setShowAdvanced] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [suggesting, setSuggesting] = React.useState(false);
  const [suggestions, setSuggestions] = React.useState<string[]>([]);
  const [error, setError] = React.useState<string | null>(null);
  const [requiresAuthForSlug, setRequiresAuthForSlug] = React.useState(false);
  const [result, setResult] = React.useState<CreatedLinkResult | null>(null);
  const [recentLinks, setRecentLinks] = React.useState<CreatedLinkResult[]>([]);
  const [copied, setCopied] = React.useState(false);
  const [qrModalUrl, setQrModalUrl] = React.useState<string | null>(null);

  const errorId = React.useId();
  const { toast } = useToast();

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(RECENT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setRecentLinks(parsed.slice(0, 5));
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  const persistRecent = (item: CreatedLinkResult) => {
    setRecentLinks((prev) => {
      const updated = [item, ...prev.filter((p) => p.shortCode !== item.shortCode)].slice(0, 5);
      try {
        localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }
      return updated;
    });
  };

  const handleSuggestSlug = async () => {
    const val = validateDestinationUrl(url);
    if (!val.isValid || !val.normalizedUrl) {
      setError(val.error || "Enter a destination URL before generating suggestions.");
      return;
    }

    setSuggesting(true);
    setError(null);
    try {
      const res = await fetch("/api/v1/tools/suggest-slug", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: val.normalizedUrl }),
      });
      const data = await res.json();
      if (res.ok && Array.isArray(data.suggestions) && data.suggestions.length > 0) {
        setSuggestions(data.suggestions);
        setCustomSlug(data.suggestions[0]);
      } else {
        toast("No alias suggestions returned for this URL.", "error");
      }
    } catch {
      toast("Network error while checking alias suggestions.", "error");
    } finally {
      setSuggesting(false);
    }
  };

  const handleShorten = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setRequiresAuthForSlug(false);

    if (!url.trim()) {
      setError("Enter a destination URL (for example, https://example.com).");
      return;
    }

    const clientVal = validateDestinationUrl(url);
    if (!clientVal.isValid) {
      setError(clientVal.error || "Enter a valid HTTP or HTTPS web address.");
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
        if (res.status === 403 && customSlug.trim()) {
          setRequiresAuthForSlug(true);
        }
        setError(data.error || "Unable to create short link. Check the URL and try again.");
        setLoading(false);
        return;
      }

      const created: CreatedLinkResult = {
        id: data.id,
        shortCode: data.shortCode,
        shortUrl: data.shortUrl,
        destinationUrl: data.destinationUrl,
        title: data.title,
        createdAt: data.createdAt,
      };

      setResult(created);
      persistRecent(created);
      onShortLinkCreated?.(created.shortUrl, created.destinationUrl);
      toast("Short link created", "success");
    } catch {
      setError("Network connection interrupted. Check your connection and retry.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (linkToCopy?: string) => {
    const target = linkToCopy || result?.shortUrl;
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target);
      setCopied(true);
      toast("Link copied to clipboard", "success");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast("Unable to copy automatically. Select and copy the link manually.", "error");
    }
  };

  return (
    <div className="w-full space-y-4">
      <form
        onSubmit={handleShorten}
        noValidate
        className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-3.5"
      >
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1 min-w-0">
            <label htmlFor="hero-destination-url" className="sr-only">
              Destination URL
            </label>
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
              <Link2 className="h-4 w-4" aria-hidden="true" />
            </div>
            <input
              id="hero-destination-url"
              name="url"
              type="url"
              inputMode="url"
              autoComplete="url"
              spellCheck={false}
              autoCapitalize="none"
              placeholder="https://example.com/campaign-page"
              value={url}
              onChange={(e) => {
                const next = e.target.value;
                setUrl(next);
                onDestinationChange?.(next);
                if (error) setError(null);
              }}
              disabled={loading}
              aria-invalid={error ? "true" : undefined}
              aria-describedby={error ? errorId : undefined}
              className="w-full h-12 pl-10 pr-4 rounded-xl border border-input bg-surface-2/80 hover:border-white/25 text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-ring transition-colors font-mono text-base sm:text-sm"
              required
            />
          </div>

          <Button
            type="submit"
            size="lg"
            isLoading={loading}
            className="h-12 px-6 shrink-0 font-semibold gap-2 rounded-xl text-sm"
          >
            <span>Shorten link</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        {/* Custom Slug Toggle */}
        <div className="flex flex-wrap items-center justify-between text-xs pt-0.5 px-0.5 gap-2">
          <button
            type="button"
            aria-expanded={showAdvanced}
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-muted-foreground hover:text-foreground font-medium inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg py-2 px-1 -ml-1 min-h-[40px] sm:min-h-0 sm:py-1"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{showAdvanced ? "Hide custom alias" : "Add custom alias (free account)"}</span>
          </button>
          <span className="text-muted-foreground text-xs font-mono shrink-0">Permanent · HTTP 307</span>
        </div>

        {showAdvanced && (
          <div className="pt-3 space-y-2.5 border-t border-border text-left">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="hero-custom-slug" className="block text-xs font-semibold text-foreground">
                Custom alias (sign in required)
              </label>
              <button
                type="button"
                onClick={handleSuggestSlug}
                disabled={suggesting || !url.trim()}
                className="inline-flex items-center gap-1 text-xs font-mono font-medium text-palette-lime hover:underline disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded px-1.5 py-1.5 min-h-[36px] sm:min-h-0 sm:py-0.5"
              >
                <Wand2 className="w-3 h-3" aria-hidden="true" />
                <span>{suggesting ? "Suggesting…" : "Suggest alias"}</span>
              </button>
            </div>
            <div className="flex flex-wrap xs:flex-nowrap items-center gap-2">
              <span className="text-xs text-muted-foreground font-mono bg-surface-2 px-3 h-11 sm:h-10 inline-flex items-center rounded-xl border border-border shrink-0">
                tlink.bond/
              </span>
              <Input
                id="hero-custom-slug"
                placeholder="spring-launch"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                value={customSlug}
                onChange={(e) => {
                  setCustomSlug(e.target.value);
                  if (requiresAuthForSlug) setRequiresAuthForSlug(false);
                }}
                className="min-w-[160px] flex-1"
              />
            </div>
            {suggestions.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-muted-foreground">Suggestions:</span>
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setCustomSlug(s)}
                    className="text-xs font-mono px-3 py-1.5 min-h-[36px] sm:min-h-0 sm:py-1 rounded-lg bg-surface-2 hover:bg-surface-3 border border-border text-foreground transition-colors"
                  >
                    /{s}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {error && (
          <div
            id={errorId}
            role="alert"
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-destructive/10 border border-destructive/25 text-rose-200 text-xs font-medium text-left"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-destructive shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
            {requiresAuthForSlug && (
              <div className="flex items-center gap-2 shrink-0">
                <Link href="/signup" className="underline font-semibold text-foreground">
                  Create free account
                </Link>
                <span className="text-muted-foreground">or</span>
                <button
                  type="button"
                  onClick={() => {
                    setCustomSlug("");
                    setError(null);
                    setRequiresAuthForSlug(false);
                  }}
                  className="underline font-semibold text-foreground"
                >
                  Shorten as guest
                </button>
              </div>
            )}
          </div>
        )}
      </form>

      {/* Result Card */}
      {result && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl border border-palette-lime/40 bg-card p-4 sm:p-5 space-y-3 text-left"
        >
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-palette-lime">Short link ready</span>
            <span className="text-muted-foreground font-mono">HTTP 307 redirect</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-border bg-surface-2">
            <div className="min-w-0">
              <a
                href={result.shortUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-base font-bold text-foreground hover:text-palette-lime underline truncate block transition-colors"
              >
                {result.shortUrl}
              </a>
              <p className="text-xs text-muted-foreground truncate max-w-md mt-0.5 font-mono">
                {result.destinationUrl}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Button
                variant={copied ? "secondary" : "primary"}
                size="sm"
                onClick={() => handleCopy()}
                className="gap-1.5"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copied ? "Copied" : "Copy link"}</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setQrModalUrl(result.shortUrl)}
                className="gap-1.5"
              >
                <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                <span>QR code</span>
              </Button>

              <a
                href={result.shortUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center h-10 w-10 sm:h-9 sm:w-9 rounded-xl border border-border hover:bg-surface-3 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Open short link in new tab"
              >
                <ExternalLink className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Recent Browser Links */}
      {recentLinks.length > 0 && !result && (
        <div className="rounded-2xl border border-border bg-card p-3.5 text-left space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground px-1">
            <span className="inline-flex items-center gap-1.5">
              <History className="w-3.5 h-3.5 text-palette-lime" aria-hidden="true" />
              Recent links on this browser
            </span>
            <button
              type="button"
              onClick={() => {
                setRecentLinks([]);
                try {
                  localStorage.removeItem(RECENT_STORAGE_KEY);
                } catch {
                  // Ignore
                }
              }}
              className="hover:text-foreground inline-flex items-center gap-1 py-1.5 px-2 -mr-2 rounded-lg"
            >
              <Trash2 className="w-3 h-3" aria-hidden="true" />
              Clear
            </button>
          </div>
          <div className="space-y-1.5">
            {recentLinks.slice(0, 3).map((item) => (
              <div
                key={item.shortCode}
                className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-surface-2 border border-border text-xs"
              >
                <div className="min-w-0">
                  <a
                    href={item.shortUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono font-semibold text-foreground hover:text-palette-lime truncate block"
                  >
                    {item.shortUrl}
                  </a>
                  <span className="text-[11px] font-mono text-muted-foreground truncate block">
                    {item.destinationUrl}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopy(item.shortUrl)}
                    className="h-10 sm:h-8 px-3 sm:px-2.5 text-xs"
                  >
                    Copy
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setQrModalUrl(item.shortUrl)}
                    className="h-10 sm:h-8 px-3 sm:px-2.5 text-xs"
                  >
                    QR
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <Modal
        isOpen={!!qrModalUrl}
        onClose={() => setQrModalUrl(null)}
        title="Vector QR code for short link"
        description="Scan with any smartphone or download lossless SVG and high-DPI PNG."
        className="max-w-2xl"
      >
        {qrModalUrl && <QrGenerator initialUrl={qrModalUrl} />}
      </Modal>
    </div>
  );
}
