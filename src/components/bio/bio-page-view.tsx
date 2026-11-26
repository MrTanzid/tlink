"use client";

import * as React from "react";
import Link from "next/link";
import {
  Share2,
  Check,
  QrCode,
  Globe,
  Mail,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BioPageData } from "@/lib/bio/bio-store";
import { getAppBaseUrl } from "@/lib/utils";
import { QrGenerator } from "@/components/qr/qr-generator";
import { Modal } from "@/components/ui/modal";

interface BioPageViewProps {
  bio: BioPageData;
  isPreview?: boolean;
}

export function BioPageView({ bio, isPreview = false }: BioPageViewProps) {
  const [copied, setCopied] = React.useState(false);
  const [qrOpen, setQrOpen] = React.useState(false);

  const fullBioUrl = typeof window !== "undefined"
    ? `${window.location.origin}/bio/${bio.handle}`
    : `${getAppBaseUrl()}/bio/${bio.handle}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullBioUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Theme styling presets
  const themeClasses = {
    obsidian: "bg-[#08090C] text-white",
    midnight: "bg-[#090D1A] text-white",
    emerald: "bg-[#071410] text-white",
    minimal: "bg-zinc-950 text-white",
  }[bio.theme || "obsidian"];

  return (
    <div className={`min-h-screen ${themeClasses} transition-colors flex flex-col justify-between py-12 px-4 selection:bg-palette-lime selection:text-black`}>
      <div className="max-w-md w-full mx-auto space-y-7">
        {/* Top Action Bar */}
        {!isPreview && (
          <div className="flex items-center justify-end gap-2">
            <button
              onClick={() => setQrOpen(true)}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-all active:scale-95"
              title="View QR Code"
            >
              <QrCode className="h-4 w-4" />
            </button>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-zinc-300 hover:text-white transition-all active:scale-95"
              title="Copy Profile Link"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-palette-lime" />
                  <span className="text-palette-lime font-medium">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Profile Header */}
        <div className="text-center space-y-3.5">
          {/* Avatar */}
          <div className="relative inline-block">
            <div className="w-24 h-24 rounded-full p-0.5 bg-gradient-to-tr from-palette-lime to-emerald-400 mx-auto shadow-lg">
              {bio.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={bio.avatarUrl}
                  alt={bio.displayName}
                  className="w-full h-full rounded-full object-cover bg-surface-2"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-surface-1 flex items-center justify-center font-mono font-bold text-2xl text-palette-lime uppercase">
                  {bio.displayName.charAt(0)}
                </div>
              )}
            </div>
            <span
              className="absolute bottom-0 right-0 p-1 rounded-full bg-palette-lime text-black shadow-xs ring-4 ring-[#08090C]"
              title="Verified Creator"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center justify-center gap-1.5">
              <span>{bio.displayName}</span>
            </h1>
            <p className="text-xs font-mono text-zinc-400 mt-0.5">@{bio.handle}</p>
          </div>

          {bio.bio && (
            <p className="text-xs text-zinc-300 max-w-sm mx-auto leading-relaxed">
              {bio.bio}
            </p>
          )}

          {/* Social Icons Bar */}
          {bio.socialLinks && Object.values(bio.socialLinks).some(Boolean) && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {bio.socialLinks.twitter && (
                <a
                  href={bio.socialLinks.twitter}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Twitter / X"
                  className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
                  title="Twitter / X"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
              )}
              {bio.socialLinks.github && (
                <a
                  href={bio.socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
                  title="GitHub"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                </a>
              )}
              {bio.socialLinks.linkedin && (
                <a
                  href={bio.socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
                  title="LinkedIn"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
              )}
              {bio.socialLinks.website && (
                <a
                  href={bio.socialLinks.website}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Website"
                  className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
                  title="Website"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {bio.socialLinks.email && (
                <a
                  href={`mailto:${bio.socialLinks.email}`}
                  aria-label="Email"
                  className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
                  title="Email"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Custom Links Column */}
        <div className="space-y-3 pt-2">
          {(!bio.customLinks || bio.customLinks.length === 0) ? (
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5 text-center text-xs text-zinc-400">
              No links published yet. Add links in your bio dashboard!
            </div>
          ) : (
            bio.customLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className={`group relative flex items-center justify-between p-4 min-h-[54px] rounded-2xl border transition-colors ${
                  link.highlight
                    ? "bg-white/10 hover:bg-white/15 border-palette-lime/45 text-white"
                    : "bg-white/5 hover:bg-white/10 border-white/10 text-zinc-200"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 pr-2">
                  {link.icon && (
                    <span className="text-lg shrink-0">{link.icon}</span>
                  )}
                  <span className="font-semibold text-sm truncate">
                    {link.title}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {link.highlight && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-palette-lime text-black">
                      Featured
                    </span>
                  )}
                  <ExternalLink className="h-4 w-4 text-zinc-400 group-hover:text-white transition-colors" aria-hidden="true" />
                </div>
              </a>
            ))
          )}
        </div>

        {/* Footer Brand Credit */}
        <div className="pt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 hover:text-palette-lime transition-colors"
          >
            <Sparkles className="h-3 w-3 text-palette-lime" />
            <span>Powered by TLink</span>
          </Link>
        </div>
      </div>

      {/* QR Code Modal for Physical Sharing */}
      {qrOpen && (
        <Modal
          isOpen={qrOpen}
          onClose={() => setQrOpen(false)}
          title={`Scan @${bio.handle}'s Bio`}
        >
          <div className="space-y-4 pt-2">
            <p className="text-xs text-muted-foreground">
              Scan this vector QR code to open this bio profile on any smartphone camera:
            </p>
            <QrGenerator initialUrl={fullBioUrl} />
          </div>
        </Modal>
      )}
    </div>
  );
}

