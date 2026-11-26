"use client";

import * as React from "react";
import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  AlertCircle,
  Lock,
  Zap,
  CheckCircle2,
  Clock,
  Search,
  ArrowRight,
  GitBranch,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { SafetyCheckResult } from "@/lib/urls/safety-checker";

export function LinkSafetyInspector({ initialUrl = "" }: { initialUrl?: string }) {
  const [url, setUrl] = React.useState(initialUrl);
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<SafetyCheckResult | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const { toast } = useToast();

  const handleInspect = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!url.trim()) {
      setError("Please enter a URL to inspect.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/v1/tools/safety-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Inspection failed. Please try again.");
        setLoading(false);
        return;
      }

      setResult(data);
      toast("Security scan & redirect expansion completed.", "success");
    } catch {
      setError("Network error while running safety inspection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleInspect} className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <label htmlFor="safety-url-input" className="sr-only">
              URL or short link to inspect
            </label>
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
              <Search className="h-4 w-4" aria-hidden="true" />
            </div>
            <Input
              id="safety-url-input"
              type="text"
              placeholder="Paste any URL or short link (e.g. https://tlink.bond/demo or bit.ly/...)"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError(null);
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "safety-url-error" : undefined}
              className="pl-10 h-12 text-base sm:text-sm bg-card border-border"
              disabled={loading}
            />
          </div>
          <Button
            type="submit"
            size="lg"
            isLoading={loading}
            className="h-12 px-6 shrink-0 gap-2 font-semibold"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Expand &amp; Scan Link</span>
          </Button>
        </div>

        {error && (
          <div
            id="safety-url-error"
            role="alert"
            className="flex items-center gap-2 p-3 rounded-xl bg-destructive/10 border border-destructive/25 text-destructive text-xs font-medium"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}
      </form>

      {result && (
        <div
          role="status"
          className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-6"
        >
          {/* Header & Risk Score Gauge */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Target Inspected
                </span>
                <Badge
                  variant={
                    result.riskLevel === "Low Risk"
                      ? "success"
                      : result.riskLevel === "Moderate Risk"
                      ? "warning"
                      : "destructive"
                  }
                >
                  {result.riskLevel}
                </Badge>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-foreground font-mono truncate max-w-xl">
                {result.finalUrl || result.url}
              </h3>
              {result.finalUrl && result.finalUrl !== result.url && (
                <p className="text-xs font-mono text-muted-foreground truncate">
                  Expanded from: {result.url}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase block">
                  Threat Score
                </span>
                <span
                  className={`text-2xl sm:text-3xl font-extrabold font-mono tabular-nums ${
                    result.score < 25
                      ? "text-emerald-400"
                      : result.score < 60
                      ? "text-amber-400"
                      : "text-rose-400"
                  }`}
                >
                  {result.score}/100
                </span>
              </div>
              <div className="w-12 h-12 rounded-full border-4 flex items-center justify-center font-bold text-xs shrink-0 border-border">
                {result.score < 25 ? (
                  <CheckCircle2 className="h-6 w-6 text-emerald-400" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="h-6 w-6 text-rose-400" aria-hidden="true" />
                )}
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl border border-border bg-background space-y-1">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                SSL / TLS Encryption
              </span>
              <p className="text-sm font-bold text-foreground">
                {result.hasSsl ? "HTTPS Active" : "Unencrypted (HTTP)"}
              </p>
            </div>

            <div className="p-4 rounded-xl border border-border bg-background space-y-1">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                Final Status
              </span>
              <p className="text-sm font-bold text-foreground font-mono tabular-nums">
                {result.statusCode ? `HTTP ${result.statusCode}` : "Unreachable"}
              </p>
            </div>

            <div className="p-4 rounded-xl border border-border bg-background space-y-1">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                Response Latency
              </span>
              <p className="text-sm font-bold text-foreground font-mono tabular-nums">
                {result.responseTimeMs ? `${result.responseTimeMs} ms` : "-"}
              </p>
            </div>

            <div className="p-4 rounded-xl border border-border bg-background space-y-1">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                HSTS Protection
              </span>
              <p className="text-sm font-bold text-foreground">
                {result.securityHeaders.hsts ? "Enforced" : "Not Detected"}
              </p>
            </div>
          </div>

          {/* Redirect Chain / Link Expander */}
          {result.redirectChain && result.redirectChain.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5 tabular-nums">
                <GitBranch className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>Redirect Chain ({result.redirectChain.length} {result.redirectChain.length === 1 ? "Hop" : "Hops"})</span>
              </h4>
              <div className="space-y-2">
                {result.redirectChain.map((hop, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl border border-border bg-background text-xs font-mono"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-[11px] px-1.5 py-0.5 rounded bg-surface-2 text-muted-foreground shrink-0 tabular-nums">
                        #{idx + 1}
                      </span>
                      <ArrowRight className="h-3 w-3 text-primary shrink-0" aria-hidden="true" />
                      <span className="truncate text-foreground">{hop.url}</span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-bold shrink-0 tabular-nums ${
                        hop.statusCode >= 300 && hop.statusCode < 400
                          ? "bg-amber-500/10 text-amber-400"
                          : hop.statusCode >= 200 && hop.statusCode < 300
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-rose-500/10 text-rose-400"
                      }`}
                    >
                      HTTP {hop.statusCode}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Threat Flags & Signals */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
              Inspection Flags &amp; Heuristics
            </h4>
            {result.threatFlags.length === 0 ? (
              <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-xs text-emerald-400 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>No phishing signatures, suspicious TLDs, or unencrypted redirects detected.</span>
              </div>
            ) : (
              <div className="space-y-2">
                {result.threatFlags.map((flag, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-xl border flex items-start gap-3 text-xs ${
                      flag.severity === "danger"
                        ? "bg-rose-500/10 border-rose-500/25 text-rose-300"
                        : flag.severity === "warning"
                        ? "bg-amber-500/10 border-amber-500/25 text-amber-300"
                        : "bg-surface-2 border-border text-foreground"
                    }`}
                  >
                    {flag.severity === "danger" ? (
                      <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="font-bold">{flag.flag}</p>
                      <p className="text-[11px] opacity-90 mt-0.5">{flag.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-4 rounded-xl border border-border bg-muted/40 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Inspector Verdict &amp; Recommendation
            </span>
            <p className="text-xs text-foreground leading-relaxed font-medium">
              {result.recommendation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
