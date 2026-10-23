"use client";

import * as React from "react";
import Link from "next/link";
import {
  User,
  Plus,
  Trash2,
  ExternalLink,
  Sparkles,
  Save,
  Globe,
  Share2,
  Check,
  Smartphone,
  Eye,
  Link2,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useToast } from "@/components/ui/toast";
import { BioPageData, CustomBioLink } from "@/lib/bio/bio-store";
import { BioPageView } from "@/components/bio/bio-page-view";

let cachedBioPage: BioPageData | null = null;

export default function DashboardBioPage() {
  const [handle, setHandle] = React.useState(() => cachedBioPage?.handle || "");
  const [displayName, setDisplayName] = React.useState(() => cachedBioPage?.displayName || "");
  const [bioText, setBioText] = React.useState(() => cachedBioPage?.bio || "");
  const [avatarUrl, setAvatarUrl] = React.useState(() => cachedBioPage?.avatarUrl || "");
  const [theme, setTheme] = React.useState<"obsidian" | "midnight" | "emerald" | "minimal">(() => cachedBioPage?.theme || "obsidian");

  const [twitter, setTwitter] = React.useState(() => cachedBioPage?.socialLinks?.twitter || "");
  const [github, setGithub] = React.useState(() => cachedBioPage?.socialLinks?.github || "");
  const [linkedin, setLinkedin] = React.useState(() => cachedBioPage?.socialLinks?.linkedin || "");
  const [website, setWebsite] = React.useState(() => cachedBioPage?.socialLinks?.website || "");

  const [customLinks, setCustomLinks] = React.useState<CustomBioLink[]>(() => cachedBioPage?.customLinks || []);
  const [newLinkTitle, setNewLinkTitle] = React.useState("");
  const [newLinkUrl, setNewLinkUrl] = React.useState("");
  const [newLinkIcon, setNewLinkIcon] = React.useState("-");
  const [newLinkHighlight, setNewLinkHighlight] = React.useState(false);

  const [loading, setLoading] = React.useState(!cachedBioPage);
  const [saving, setSaving] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const { toast } = useToast();

  // Load existing bio
  React.useEffect(() => {
    fetch("/api/v1/me/bio")
      .then((res) => res.json())
      .then((data) => {
        if (data.bioPage) {
          const bp: BioPageData = data.bioPage;
          cachedBioPage = bp;
          setHandle(bp.handle || "");
          setDisplayName(bp.displayName || "");
          setBioText(bp.bio || "");
          setAvatarUrl(bp.avatarUrl || "");
          setTheme(bp.theme || "obsidian");
          setTwitter(bp.socialLinks?.twitter || "");
          setGithub(bp.socialLinks?.github || "");
          setLinkedin(bp.socialLinks?.linkedin || "");
          setWebsite(bp.socialLinks?.website || "");
          setCustomLinks(bp.customLinks || []);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLinkTitle.trim() || !newLinkUrl.trim()) return;

    const newItem: CustomBioLink = {
      id: Date.now().toString(),
      title: newLinkTitle.trim(),
      url: newLinkUrl.trim(),
      icon: newLinkIcon.trim() || "-",
      highlight: newLinkHighlight,
    };

    setCustomLinks((prev) => [...prev, newItem]);
    setNewLinkTitle("");
    setNewLinkUrl("");
    setNewLinkIcon("-");
    setNewLinkHighlight(false);
  };

  const handleRemoveLink = (id: string) => {
    setCustomLinks((prev) => prev.filter((l) => l.id !== id));
  };

  const handleSaveBio = async () => {
    if (!handle.trim() || !displayName.trim()) {
      toast("Handle and Display Name are required.", "warning");
      return;
    }

    setSaving(true);
    try {
      const payload: BioPageData = {
        handle: handle.trim(),
        displayName: displayName.trim(),
        bio: bioText.trim() || null,
        avatarUrl: avatarUrl.trim() || null,
        theme,
        socialLinks: {
          twitter: twitter.trim() || undefined,
          github: github.trim() || undefined,
          linkedin: linkedin.trim() || undefined,
          website: website.trim() || undefined,
        },
        customLinks,
      };

      const res = await fetch("/api/v1/me/bio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        toast("Bio page updated & live!", "success");
      } else {
        toast(data.error || "Failed to save bio page.", "error");
      }
    } catch {
      toast("Network error saving bio page.", "error");
    } finally {
      setSaving(false);
    }
  };

  // Preview bio data computed live
  const previewBio: BioPageData = {
    handle: handle || "your-handle",
    displayName: displayName || "Your Name",
    bio: bioText || "Add your biography and share your portfolio...",
    avatarUrl: avatarUrl || undefined,
    theme,
    socialLinks: { twitter, github, linkedin, website },
    customLinks,
  };

  const liveBioUrl = typeof window !== "undefined"
    ? `${window.location.origin}/bio/${handle || "your-handle"}`
    : `/bio/${handle || "your-handle"}`;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                Link-in-Bio Studio
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-palette-lime/10 text-palette-lime border border-palette-lime/30">
                Live Edge
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Create and customize a personal micro-page with your links, social icons, and vector QR code.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {handle && (
              <a
                href={`/bio/${handle}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-surface-2 text-xs font-medium text-foreground hover:bg-surface-3 transition-colors"
              >
                <span>View Public Bio</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}

            <Button
              onClick={handleSaveBio}
              disabled={saving}
              className="gap-1.5 text-xs font-semibold rounded-xl bg-palette-lime text-black hover:brightness-105 active:scale-95 glow-lime-sm shadow-sm"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? "Saving..." : "Publish Bio Page"}</span>
            </Button>
          </div>
        </div>

        {/* Studio Grid: Editor (Left) & Mobile Mockup (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Editor Form (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Identity Card */}
            <Card className="p-5 space-y-4">
              <h3 className="text-sm font-bold text-foreground font-mono uppercase tracking-wider flex items-center gap-2">
                <User className="h-4 w-4 text-palette-lime" />
                <span>Profile & Identity</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground">Handle (URL Slug)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono text-muted-foreground">
                      /bio/
                    </span>
                    <Input
                      value={handle}
                      onChange={(e) => setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, ""))}
                      placeholder="tanzid"
                      className="pl-14 text-xs font-mono h-10 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground">Display Name</label>
                  <Input
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Tanzid"
                    className="text-xs h-10 rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-foreground">Bio Biography</label>
                <textarea
                  value={bioText}
                  onChange={(e) => setBioText(e.target.value)}
                  placeholder="Software engineer & founder. Check out my latest tools and repositories below."
                  rows={2}
                  className="w-full p-3 rounded-xl border border-border bg-surface-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-palette-lime resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-foreground">Avatar Image URL (Optional)</label>
                <Input
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  placeholder="https://example.com/my-photo.jpg"
                  className="text-xs h-10 rounded-xl"
                />
              </div>

              {/* Theme Picker */}
              <div className="space-y-1.5 pt-1">
                <label className="text-xs font-medium text-foreground">Canvas Theme</label>
                <div className="grid grid-cols-4 gap-2">
                  {(["obsidian", "midnight", "emerald", "minimal"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTheme(t)}
                      className={`p-2 rounded-xl border text-xs capitalize text-center font-medium transition-all ${
                        theme === t
                          ? "border-palette-lime bg-palette-lime/10 text-palette-lime shadow-xs font-semibold"
                          : "border-border bg-surface-2/60 text-muted-foreground hover:bg-surface-2"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </Card>

            {/* Social Links Card */}
            <Card className="p-5 space-y-4">
              <h3 className="text-sm font-bold text-foreground font-mono uppercase tracking-wider flex items-center gap-2">
                <Globe className="h-4 w-4 text-sky-400" />
                <span>Social Profiles</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="space-y-1">
                  <label className="font-medium text-muted-foreground">Twitter / X</label>
                  <Input
                    value={twitter}
                    onChange={(e) => setTwitter(e.target.value)}
                    placeholder="https://x.com/username"
                    className="text-xs h-9 rounded-xl"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-medium text-muted-foreground">GitHub</label>
                  <Input
                    value={github}
                    onChange={(e) => setGithub(e.target.value)}
                    placeholder="https://github.com/username"
                    className="text-xs h-9 rounded-xl"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-medium text-muted-foreground">LinkedIn</label>
                  <Input
                    value={linkedin}
                    onChange={(e) => setLinkedin(e.target.value)}
                    placeholder="https://linkedin.com/in/username"
                    className="text-xs h-9 rounded-xl"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-medium text-muted-foreground">Personal Website</label>
                  <Input
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://mywebsite.com"
                    className="text-xs h-9 rounded-xl"
                  />
                </div>
              </div>
            </Card>

            {/* Custom Links Card */}
            <Card className="p-5 space-y-4">
              <h3 className="text-sm font-bold text-foreground font-mono uppercase tracking-wider flex items-center gap-2">
                <Link2 className="h-4 w-4 text-palette-lime" />
                <span>Curated Link Buttons</span>
              </h3>

              {/* Add New Link Box */}
              <form onSubmit={handleAddLink} className="p-3.5 rounded-xl border border-border bg-surface-2/40 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <div className="sm:col-span-2">
                    <Input
                      value={newLinkIcon}
                      onChange={(e) => setNewLinkIcon(e.target.value)}
                      placeholder="Icon"
                      className="text-xs h-9 text-center rounded-xl"
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <Input
                      value={newLinkTitle}
                      onChange={(e) => setNewLinkTitle(e.target.value)}
                      placeholder="Button Label (e.g. My Portfolio)"
                      className="text-xs h-9 rounded-xl"
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <Input
                      value={newLinkUrl}
                      onChange={(e) => setNewLinkUrl(e.target.value)}
                      placeholder="Destination URL (https://...)"
                      className="text-xs h-9 rounded-xl"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newLinkHighlight}
                      onChange={(e) => setNewLinkHighlight(e.target.checked)}
                      className="rounded border-border accent-palette-lime"
                    />
                    <span>Highlight with neon glow</span>
                  </label>

                  <Button type="submit" size="sm" variant="secondary" className="text-xs h-8 px-3 rounded-lg gap-1">
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Link</span>
                  </Button>
                </div>
              </form>

              {/* List of current links */}
              <div className="space-y-2">
                {customLinks.map((l) => (
                  <div
                    key={l.id}
                    className="flex items-center justify-between p-3 rounded-xl border border-border bg-surface-1 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0 pr-2">
                      <span className="text-base">{l.icon || "-"}</span>
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground truncate">{l.title}</p>
                        <p className="text-[10px] text-muted-foreground truncate">{l.url}</p>
                      </div>
                      {l.highlight && (
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-mono uppercase bg-palette-lime/10 text-palette-lime border border-palette-lime/30 shrink-0">
                          Glow
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveLink(l.id)}
                      className="p-1 rounded text-muted-foreground hover:text-rose-500 transition-colors"
                      title="Remove link"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Smartphone Live Preview (5 cols) */}
          <div className="lg:col-span-5 sticky top-20">
            <div className="text-center mb-2 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <Smartphone className="h-4 w-4 text-palette-lime" />
              <span>Real-Time Mobile Preview</span>
            </div>

            {/* Phone Container */}
            <div className="w-[340px] max-w-full mx-auto rounded-[40px] border-4 border-zinc-800 bg-[#08090C] p-2 shadow-2xl overflow-hidden ring-1 ring-white/10">
              <div className="w-24 h-4 bg-zinc-800 rounded-full mx-auto mb-2" />
              <div className="rounded-[30px] overflow-hidden max-h-[620px] overflow-y-auto scrollbar-none border border-white/5">
                <BioPageView bio={previewBio} isPreview={true} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

