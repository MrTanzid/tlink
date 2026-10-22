"use client";

import * as React from "react";
import { Copy, Check, Link2, Sparkles, AlertCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { validateDestinationUrl } from "@/lib/urls/validation";

export function UtmBuilderTool() {
  const [destinationUrl, setDestinationUrl] = React.useState("");
  const [source, setSource] = React.useState("");
  const [medium, setMedium] = React.useState("");
  const [campaign, setCampaign] = React.useState("");
  const [term, setTerm] = React.useState("");
  const [content, setContent] = React.useState("");

  const [copied, setCopied] = React.useState(false);
  const [shortening, setShortening] = React.useState(false);
  const [shortenedUrl, setShortenedUrl] = React.useState<string | null>(null);
  const [duplicateWarning, setDuplicateWarning] = React.useState<string | null>(null);

  const { toast } = useToast();

  // Compute final URL
  const generatedUrl = React.useMemo(() => {
    if (!destinationUrl.trim()) return "";

    let base = destinationUrl.trim();
    if (!base.startsWith("http://") && !base.startsWith("https://")) {
      base = `https://${base}`;
    }

    try {
      const urlObj = new URL(base);
      const duplicates: string[] = [];

      const setParam = (key: string, val: string) => {
        if (val.trim()) {
          if (urlObj.searchParams.has(key)) {
            duplicates.push(key);
          }
          urlObj.searchParams.set(key, val.trim());
        }
      };

      setParam("utm_source", source);
      setParam("utm_medium", medium);
      setParam("utm_campaign", campaign);
      setParam("utm_term", term);
      setParam("utm_content", content);

      if (duplicates.length > 0) {
        setDuplicateWarning(
          `Note: The original URL already had [${duplicates.join(", ")}]. They were overwritten with your new values.`
        );
      } else {
        setDuplicateWarning(null);
      }

      return urlObj.toString();
    } catch {
      return "";
    }
  }, [destinationUrl, source, medium, campaign, term, content]);

  const handleCopy = async () => {
    if (!generatedUrl) return;
    await navigator.clipboard.writeText(generatedUrl);
    setCopied(true);
    toast("Campaign URL copied to clipboard.", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShortenCampaignUrl = async () => {
    if (!generatedUrl) return;
    setShortening(true);
    setShortenedUrl(null);

    const val = validateDestinationUrl(generatedUrl);
    if (!val.isValid) {
      toast(val.error || "Invalid destination URL", "error");
      setShortening(false);
      return;
    }

    try {
      const res = await fetch("/api/v1/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: generatedUrl,
          title: campaign ? `Campaign: ${campaign}` : "UTM Campaign Link",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast(data.error || "Failed to shorten campaign URL.", "error");
        setShortening(false);
        return;
      }

      setShortenedUrl(data.shortUrl);
      toast("Short link created successfully!", "success");
    } catch {
      toast("Network failure while creating short link.", "error");
    } finally {
      setShortening(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Destination URL */}
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-1.5">
            Website Destination URL <span className="text-destructive">*</span>
          </label>
          <Input
            placeholder="https://mycompany.com/product/landing-page"
            value={destinationUrl}
            onChange={(e) => setDestinationUrl(e.target.value)}
          />
          <p className="text-[11px] text-muted-foreground mt-1">
            The full landing page URL you want your audience to visit.
          </p>
        </div>

        {/* Source */}
        <div>
          <label className="block text-xs font-semibold text-foreground mb-1.5">
            Campaign Source (<code className="text-primary font-mono">utm_source</code>){" "}
            <span className="text-destructive">*</span>
          </label>
          <Input
            placeholder="e.g. google, newsletter, twitter, linkedin"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />
          <p className="text-[11px] text-muted-foreground mt-1">
            Where the traffic is coming from (e.g. referrer or platform).
          </p>
        </div>

        {/* Medium */}
        <div>
          <label className="block text-xs font-semibold text-foreground mb-1.5">
            Campaign Medium (<code className="text-primary font-mono">utm_medium</code>){" "}
            <span className="text-destructive">*</span>
          </label>
          <Input
            placeholder="e.g. cpc, email, social, banner, qr"
            value={medium}
            onChange={(e) => setMedium(e.target.value)}
          />
          <p className="text-[11px] text-muted-foreground mt-1">
            Marketing channel type (e.g. email, cpc, organic_social).
          </p>
        </div>

        {/* Campaign Name */}
        <div>
          <label className="block text-xs font-semibold text-foreground mb-1.5">
            Campaign Name (<code className="text-primary font-mono">utm_campaign</code>)
          </label>
          <Input
            placeholder="e.g. spring_launch, webinar_q4, holiday_deal"
            value={campaign}
            onChange={(e) => setCampaign(e.target.value)}
          />
          <p className="text-[11px] text-muted-foreground mt-1">
            Specific promotion, sale, or product initiative.
          </p>
        </div>

        {/* Term */}
        <div>
          <label className="block text-xs font-semibold text-foreground mb-1.5">
            Campaign Term (<code className="text-primary font-mono">utm_term</code>)
          </label>
          <Input
            placeholder="e.g. running+shoes, link_shortening"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
          <p className="text-[11px] text-muted-foreground mt-1">
            Used for paid search keywords or audience targets.
          </p>
        </div>

        {/* Content */}
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-foreground mb-1.5">
            Campaign Content (<code className="text-primary font-mono">utm_content</code>)
          </label>
          <Input
            placeholder="e.g. hero_cta_button, sidebar_banner_v2, logo_link"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <p className="text-[11px] text-muted-foreground mt-1">
            Differentiate creative variations or A/B test links pointing to the same URL.
          </p>
        </div>
      </div>

      {duplicateWarning && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{duplicateWarning}</span>
        </div>
      )}

      {/* Generated Result Output */}
      {generatedUrl && (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Generated Campaign URL
            </span>
            <span className="text-xs text-muted-foreground">
              {generatedUrl.length} characters
            </span>
          </div>

          <div className="p-3.5 rounded-lg border border-border bg-card font-mono text-xs text-foreground break-all select-all">
            {generatedUrl}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={handleCopy} variant="outline" size="sm" className="gap-2">
              {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy UTM URL"}
            </Button>

            <Button
              onClick={handleShortenCampaignUrl}
              size="sm"
              isLoading={shortening}
              className="gap-2"
            >
              <Link2 className="h-4 w-4" />
              Shorten into a TTech Link
            </Button>
          </div>

          {/* If shortened */}
          {shortenedUrl && (
            <div className="pt-4 border-t border-border/80 flex items-center justify-between p-3 rounded-lg bg-card border">
              <div>
                <p className="text-xs text-muted-foreground">Your shortened campaign link:</p>
                <a
                  href={shortenedUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-sm font-semibold text-primary hover:underline"
                >
                  {shortenedUrl}
                </a>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  navigator.clipboard.writeText(shortenedUrl);
                  toast("Short URL copied!", "success");
                }}
              >
                Copy
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

