"use client";

import { useState, useEffect } from "react";
import { Copy, Check, Share2 } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  slug: string;
  variant?: "horizontal" | "floating";
}

export function ShareButtons({ title, slug, variant = "horizontal" }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const [currentUrl, setCurrentUrl] = useState("");
  const [hasNativeShare, setHasNativeShare] = useState(false);

  useEffect(() => {
    const url = typeof window !== "undefined" ? window.location.href : `https://tlink.bond/blog/${slug}`;
    setCurrentUrl(url);
    setHasNativeShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, [slug]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error("Failed to copy link", e);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          url: currentUrl,
        });
      } catch {
        // User cancelled share
      }
    }
  };

  const shareX = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    title
  )}&url=${encodeURIComponent(currentUrl)}`;

  const shareLinkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    currentUrl
  )}`;

  const shareWhatsApp = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `${title} - ${currentUrl}`
  )}`;

  if (variant === "floating") {
    return (
      <aside
        aria-label="Share article"
        className="hidden 2xl:flex fixed left-8 top-44 flex-col items-center gap-2.5 z-30 p-2 rounded-2xl border border-border bg-card shadow-subtle print:hidden"
      >
        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground pb-1 border-b border-border/60">
          Share
        </span>

        {/* Copy */}
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy link to clipboard"
          title="Copy link"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-2 hover:bg-surface-3 text-foreground hover:text-palette-lime hover:border-palette-lime/40 transition-colors touch-manipulation"
        >
          {copied ? (
            <Check className="w-4 h-4 text-palette-lime" aria-hidden="true" />
          ) : (
            <Copy className="w-4 h-4" aria-hidden="true" />
          )}
          {copied && (
            <span className="absolute left-full ml-2 px-2 py-0.5 rounded text-[10px] font-mono bg-palette-lime text-black font-bold whitespace-nowrap shadow-sm">
              Copied
            </span>
          )}
        </button>

        {/* X */}
        <a
          href={shareX}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X"
          title="Share on X"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-2 hover:bg-surface-3 text-foreground hover:text-palette-lime hover:border-palette-lime/40 transition-colors touch-manipulation"
        >
          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>

        {/* LinkedIn */}
        <a
          href={shareLinkedIn}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
          title="Share on LinkedIn"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-2 hover:bg-surface-3 text-foreground hover:text-palette-lime hover:border-palette-lime/40 transition-colors touch-manipulation"
        >
          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        </a>

        {/* WhatsApp */}
        <a
          href={shareWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on WhatsApp"
          title="Share on WhatsApp"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-2 hover:bg-surface-3 text-foreground hover:text-palette-lime hover:border-palette-lime/40 transition-colors touch-manipulation"
        >
          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
          </svg>
        </a>

        {/* Native share on modern OS */}
        {hasNativeShare && (
          <button
            type="button"
            onClick={handleNativeShare}
            aria-label="Share via system share"
            title="System share"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-2 hover:bg-surface-3 text-foreground hover:text-palette-lime hover:border-palette-lime/40 transition-colors touch-manipulation"
          >
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </aside>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
      <span className="text-xs font-mono text-muted-foreground mr-0.5 hidden xs:inline">Share:</span>

      {/* Mobile-first Native Share Button (if supported) */}
      {hasNativeShare && (
        <button
          type="button"
          onClick={handleNativeShare}
          aria-label="Share article via device dialog"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-palette-lime/30 bg-palette-lime/10 text-palette-lime hover:bg-palette-lime/20 text-xs font-mono font-medium transition-colors touch-manipulation min-h-[40px]"
        >
          <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Share</span>
        </button>
      )}

      {/* Copy Link */}
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy link to clipboard"
        className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl border border-border bg-surface-2 hover:bg-surface-3 text-xs font-mono text-foreground hover:text-palette-lime hover:border-palette-lime/40 transition-colors touch-manipulation min-h-[40px]"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-palette-lime" aria-hidden="true" />
            <span className="text-palette-lime font-bold">Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Copy Link</span>
            <span className="sm:hidden text-[11px]">Copy</span>
          </>
        )}
      </button>

      {/* X (Twitter) */}
      <a
        href={shareX}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X (Twitter)"
        className="inline-flex items-center justify-center sm:gap-1.5 w-10 sm:w-auto px-0 sm:px-3 py-2 rounded-xl border border-border bg-surface-2 hover:bg-surface-3 text-xs font-mono text-foreground hover:text-palette-lime hover:border-palette-lime/40 transition-colors touch-manipulation min-h-[40px]"
      >
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
        <span className="hidden sm:inline">X (Twitter)</span>
      </a>

      {/* LinkedIn */}
      <a
        href={shareLinkedIn}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        className="inline-flex items-center justify-center sm:gap-1.5 w-10 sm:w-auto px-0 sm:px-3 py-2 rounded-xl border border-border bg-surface-2 hover:bg-surface-3 text-xs font-mono text-foreground hover:text-palette-lime hover:border-palette-lime/40 transition-colors touch-manipulation min-h-[40px]"
      >
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
        <span className="hidden sm:inline">LinkedIn</span>
      </a>

      {/* WhatsApp */}
      <a
        href={shareWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on WhatsApp"
        className="inline-flex items-center justify-center sm:gap-1.5 w-10 sm:w-auto px-0 sm:px-3 py-2 rounded-xl border border-border bg-surface-2 hover:bg-surface-3 text-xs font-mono text-foreground hover:text-palette-lime hover:border-palette-lime/40 transition-colors touch-manipulation min-h-[40px]"
      >
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
        </svg>
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
