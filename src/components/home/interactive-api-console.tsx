"use client";

import * as React from "react";
import Link from "next/link";
import {
  Code2,
  Copy,
  Check,
  Play,
  Terminal,
  ArrowRight,
  Sparkles,
  Zap,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type LangKey = "curl" | "typescript" | "python" | "go";

export function InteractiveApiConsole() {
  const [lang, setLang] = React.useState<LangKey>("curl");
  const [copied, setCopied] = React.useState(false);
  const [testing, setTesting] = React.useState(false);
  const [hasExecuted, setHasExecuted] = React.useState(false);
  const [execLatency, setExecLatency] = React.useState(38);

  const snippets: Record<LangKey, { code: string; ext: string }> = {
    curl: {
      ext: "bash",
      code: `curl -X POST https://tlink.bond/api/v1/links \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"url": "https://github.com/my-project", "customSlug": "repo"}'`,
    },
    typescript: {
      ext: "ts",
      code: `import { TLinkClient } from "@ttech/link";

const tlink = new TLinkClient({ apiKey: process.env.TLINK_API_KEY });

const shortLink = await tlink.links.create({
  url: "https://github.com/my-project",
  customSlug: "repo",
  abVariantBUrl: "https://github.com/my-project/v2", // 50/50 split
});

console.log(shortLink.shortUrl); // https://tlink.bond/repo`,
    },
    python: {
      ext: "py",
      code: `import requests

res = requests.post(
    "https://tlink.bond/api/v1/links",
    headers={"Authorization": "Bearer YOUR_API_KEY"},
    json={
        "url": "https://github.com/my-project",
        "customSlug": "repo"
    }
)

short_data = res.json()
print(short_data["shortUrl"]) # https://tlink.bond/repo`,
    },
    go: {
      ext: "go",
      code: `package main

import (
    "bytes"
    "net/http"
)

func main() {
    payload := []byte(\`{"url":"https://github.com/my-project","customSlug":"repo"}\`)
    req, _ := http.NewRequest("POST", "https://tlink.bond/api/v1/links", bytes.NewBuffer(payload))
    req.Header.Set("Authorization", "Bearer YOUR_API_KEY")
    req.Header.Set("Content-Type", "application/json")
    
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
}`,
    },
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(snippets[lang].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExecute = () => {
    setTesting(true);
    setHasExecuted(false);
    setTimeout(() => {
      setExecLatency(Math.floor(Math.random() * 12) + 32);
      setTesting(false);
      setHasExecuted(true);
    }, 450);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-subtle space-y-6">
        {/* Top Action & Description Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-mono font-medium border border-border">
              <Code2 className="h-3.5 w-3.5 text-palette-lime" />
              <span>Developer REST Engine</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">
              Programmatic Shortening in 2 Lines of Code
            </h3>
            <p className="text-xs text-muted-foreground max-w-xl leading-relaxed">
              Generate SHA-256 protected API keys and integrate link creation directly into your CI/CD pipelines, webhooks, or mobile applications.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link href="/dashboard/settings">
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 text-xs rounded-xl font-medium"
              >
                <Lock className="w-3.5 h-3.5 text-palette-lime" />
                <span>Generate API Key</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Console Container */}
        <div className="rounded-xl border border-border bg-surface-1 overflow-hidden shadow-sm">
          {/* Console Header Tabs */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-surface-2/60">
            <div className="flex items-center gap-1">
              {(["curl", "typescript", "python", "go"] as LangKey[]).map((k) => (
                <button
                  key={k}
                  onClick={() => setLang(k)}
                  className={`px-3 py-1 rounded-md text-xs font-mono transition-all uppercase ${
                    lang === k
                      ? "bg-card text-foreground font-semibold shadow-xs border border-border"
                      : "text-muted-foreground hover:text-foreground hover:bg-surface-2"
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExecute}
                disabled={testing}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono font-semibold bg-palette-lime text-black hover:brightness-105 active:scale-95 transition-all shadow-xs glow-lime-sm"
              >
                <Play className={`w-3 h-3 ${testing ? "animate-spin" : "fill-black"}`} />
                <span>{testing ? "Executing..." : "Run Test"}</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-surface-2 transition-colors border border-border/40"
                title="Copy code snippet"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          {/* Code Viewer */}
          <div className="p-4 sm:p-5 font-mono text-xs overflow-x-auto text-foreground/90 bg-surface-2/30 leading-relaxed">
            <pre className="selection:bg-palette-lime/30 selection:text-black">
              <code>{snippets[lang].code}</code>
            </pre>
          </div>

          {/* Interactive Test Response Output */}
          {hasExecuted && (
            <div className="border-t border-border bg-surface-2/70 p-4 space-y-2 animate-in fade-in">
              <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-emerald-400 font-bold">HTTP 201 Created</span>
                </div>
                <span className="text-muted-foreground">Edge Latency: {execLatency}ms</span>
              </div>
              <pre className="text-[11px] font-mono text-palette-lime bg-surface-1 p-3 rounded-lg border border-border overflow-x-auto">
{`{
  "id": "lnk_92f8a1",
  "shortCode": "repo",
  "shortUrl": "https://tlink.bond/repo",
  "destinationUrl": "https://github.com/my-project",
  "status": "active",
  "latency": "${execLatency}ms",
  "createdAt": "${new Date().toISOString()}"
}`}
              </pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

