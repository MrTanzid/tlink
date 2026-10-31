"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  BarChart3,
  Calendar,
  Globe2,
  Laptop,
  Compass,
  ArrowLeft,
  Users,
  MousePointerClick,
  ExternalLink,
  Sparkles,
  Smartphone,
  Layers,
  Clock,
  Activity,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  GitFork,
  Trophy,
  Zap,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { formatNumber, formatDate, truncateUrl } from "@/lib/utils";

interface SmartInsight {
  id: string;
  type: "spike" | "drop" | "milestone" | "referral_source" | "device_skew" | "health_warning" | "general";
  title: string;
  description: string;
  badge: string;
  actionSuggestion?: string;
}

interface VariantAnalytics {
  id: string;
  label: string;
  destinationUrl: string;
  weight: number;
  clicks: number;
  percentage: number;
}

interface AnalyticsData {
  link: {
    id: string;
    shortCode: string;
    title: string | null;
    destinationUrl: string;
    isAbTest?: boolean;
    lastHealthStatus?: "healthy" | "broken" | "degraded" | "untested";
  };
  summary: {
    totalClicks: number;
    uniqueVisitors: number;
    todayClicks: number;
    last7DaysClicks: number;
    last30DaysClicks: number;
    avgDailyClicks: number;
    clicksOverTime: { date: string; clicks: number }[];
    byLocation?: { location: string; city: string; country: string; countryCode: string; flagEmoji?: string; count: number; percentage: number }[];
    byCity?: { name: string; country: string; countryCode: string; flagEmoji?: string; count: number; percentage: number }[];
    byCountry: { name: string; code?: string; flagEmoji?: string; count: number; percentage: number }[];
    byReferrer: { name: string; count: number; percentage: number }[];
    byDevice: { name: string; count: number; percentage: number }[];
    byBrowser: { name: string; count: number; percentage: number }[];
    byOS: { name: string; count: number; percentage: number }[];
    variants?: VariantAnalytics[];
    smartInsights?: SmartInsight[];
  };
}

export default function LinkAnalyticsPage() {
  const params = useParams();
  const linkId = params.id as string;
  const { toast } = useToast();

  const [timeRange, setTimeRange] = React.useState<"24h" | "7d" | "30d" | "90d" | "all">("7d");
  const [data, setData] = React.useState<AnalyticsData | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [geoTab, setGeoTab] = React.useState<"locations" | "cities" | "countries">("locations");
  const [pinging, setPinging] = React.useState(false);
  const [pingData, setPingData] = React.useState<{
    status: string;
    statusCode: number;
    responseTimeMs: number;
    isHealthy: boolean;
  } | null>(null);

  const fetchAnalytics = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/v1/me/links/${linkId}/analytics?range=${timeRange}`);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (err) {
      console.error("Error fetching link analytics:", err);
    } finally {
      setLoading(false);
    }
  }, [linkId, timeRange]);

  const handlePingAutopilot = async () => {
    if (!data?.link.shortCode) return;
    setPinging(true);
    try {
      const res = await fetch(`/api/v1/links/${data.link.shortCode}/health`, {
        method: "POST",
      });
      const json = await res.json();
      if (res.ok) {
        setPingData(json);
        toast(
          `Autopilot Ping: Status ${json.statusCode} (${json.responseTimeMs}ms) - ${json.status.toUpperCase()}`,
          json.isHealthy ? "success" : "warning"
        );
      } else {
        toast(json.error || "Failed to check destination health.", "error");
      }
    } catch {
      toast("Health check request failed.", "error");
    } finally {
      setPinging(false);
    }
  };

  React.useEffect(() => {
    if (linkId) {
      fetchAnalytics();
    }
  }, [linkId, fetchAnalytics]);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header with back link and range selector */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-medium transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Links</span>
            </Link>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                {data?.link.title || (data ? `/${data.link.shortCode}` : "Link Analytics")}
              </h1>

              {data?.link.isAbTest && (
                <Badge variant="outline" className="text-xs bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20 gap-1">
                  <GitFork className="h-3 w-3" />
                  <span>A/B Traffic Split Active</span>
                </Badge>
              )}

              {data && (
                <a
                  href={data.link.destinationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1"
                >
                  <span className="max-w-xs truncate">{data.link.destinationUrl}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          {/* Time range selector */}
          <div className="inline-flex rounded-lg border border-border bg-card p-1 text-xs">
            {(["24h", "7d", "30d", "90d", "all"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setTimeRange(r)}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                  timeRange === r
                    ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {r === "all" ? "All Time" : `Last ${r}`}
              </button>
            ))}
          </div>
        </div>

        {/* Smart Analytics Insights Banner */}
        {data?.summary.smartInsights && data.summary.smartInsights.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <h2 className="text-sm font-bold text-foreground">Smart Analytics Insights</h2>
              </div>
              <span className="text-[11px] text-muted-foreground font-mono">
                Rule-Based Intelligence
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.summary.smartInsights.map((insight) => (
                <div
                  key={insight.id}
                  className={`p-4 rounded-xl border transition-all ${
                    insight.type === "health_warning"
                      ? "bg-rose-500/5 border-rose-500/30 text-rose-700 dark:text-rose-300"
                      : insight.type === "spike"
                      ? "bg-emerald-500/5 border-emerald-500/30 text-emerald-700 dark:text-emerald-300"
                      : insight.type === "drop"
                      ? "bg-amber-500/5 border-amber-500/30 text-amber-700 dark:text-amber-300"
                      : "bg-card border-border text-foreground"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold">{insight.title}</span>
                    <Badge
                      variant="outline"
                      className={`text-[10px] shrink-0 ${
                        insight.type === "health_warning"
                          ? "border-rose-500/30 text-rose-600 dark:text-rose-400"
                          : insight.type === "spike"
                          ? "border-emerald-500/30 text-emerald-600 dark:text-emerald-400"
                          : "border-primary/30 text-primary"
                      }`}
                    >
                      {insight.badge}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {insight.description}
                  </p>
                  {insight.actionSuggestion && (
                    <div className="mt-3 pt-2.5 border-t border-border/40 flex items-start gap-1.5 text-[11px] text-primary">
                      <Lightbulb className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                      <span>{insight.actionSuggestion}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* A/B Traffic Splitting & Winner Matrix */}
        {data?.summary.variants && data.summary.variants.length > 0 && (
          <Card className="p-6 border-indigo-500/30 bg-gradient-to-r from-indigo-500/[0.03] to-transparent space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GitFork className="h-4 w-4 text-indigo-500" />
                <h3 className="font-bold text-foreground text-sm">A/B Testing Traffic Matrix</h3>
              </div>
              <Badge variant="outline" className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 border-indigo-500/30">
                Split Ratio: 50/50
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Variant A (Original) */}
              <div className="p-4 rounded-xl border border-border bg-card space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-foreground">Variant A (Primary)</span>
                  <Badge variant="outline" className="text-[10px]">Weight: 50%</Badge>
                </div>
                <p className="font-mono text-[11px] text-muted-foreground truncate" title={data.link.destinationUrl}>
                  {data.link.destinationUrl}
                </p>
                <div className="flex items-baseline justify-between pt-1">
                  <span className="text-2xl font-extrabold text-foreground">
                    {formatNumber(
                      Math.max(
                        0,
                        data.summary.totalClicks -
                          data.summary.variants.reduce((acc, v) => acc + v.clicks, 0)
                      )
                    )}
                  </span>
                  <span className="text-xs text-muted-foreground font-semibold">
                    {data.summary.totalClicks > 0
                      ? `${Math.round(
                          (Math.max(
                            0,
                            data.summary.totalClicks -
                              data.summary.variants.reduce((acc, v) => acc + v.clicks, 0)
                          ) /
                            data.summary.totalClicks) *
                            100
                        )}% of total clicks`
                      : "0%"}
                  </span>
                </div>
              </div>

              {/* Variant B and additional variants */}
              {data.summary.variants.map((v) => {
                const variantAClicks = Math.max(
                  0,
                  data.summary.totalClicks -
                    data.summary.variants!.reduce((acc, item) => acc + item.clicks, 0)
                );
                const isWinner = v.clicks > variantAClicks;

                return (
                  <div
                    key={v.id}
                    className={`p-4 rounded-xl border bg-card space-y-3 relative ${
                      isWinner ? "border-amber-500/50 shadow-xs" : "border-border"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-xs text-foreground">{v.label}</span>
                        {isWinner && (
                          <Badge variant="outline" className="text-[10px] text-amber-600 dark:text-amber-400 border-amber-500/30 gap-1">
                            <Trophy className="h-3 w-3" />
                            <span>Winner</span>
                          </Badge>
                        )}
                      </div>
                      <Badge variant="outline" className="text-[10px]">Weight: {v.weight}%</Badge>
                    </div>
                    <p className="font-mono text-[11px] text-muted-foreground truncate" title={v.destinationUrl}>
                      {v.destinationUrl}
                    </p>
                    <div className="flex items-baseline justify-between pt-1">
                      <span className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                        {formatNumber(v.clicks)}
                      </span>
                      <span className="text-xs text-muted-foreground font-semibold">
                        {v.percentage}% of total clicks
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        )}

        {/* Autopilot Lite Diagnostics Bar */}
        <div className="p-4 rounded-xl border border-border bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
              <Activity className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-foreground">Link Autopilot Lite Status:</span>
                <span
                  className={`font-semibold capitalize px-2 py-0.5 rounded text-[11px] ${
                    (pingData?.status || data?.link.lastHealthStatus) === "healthy"
                      ? "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20"
                      : (pingData?.status || data?.link.lastHealthStatus) === "broken"
                      ? "bg-rose-500/10 text-rose-600 border border-rose-500/20"
                      : "bg-muted text-muted-foreground border border-border"
                  }`}
                >
                  {pingData?.status || data?.link.lastHealthStatus || "Untested"}
                </span>
                {pingData && (
                  <span className="text-muted-foreground">
                    ({pingData.statusCode} in {pingData.responseTimeMs}ms)
                  </span>
                )}
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                Autopilot monitors destination URLs to protect against 404 dead ends and server outages.
              </p>
            </div>
          </div>

          <Button
            size="sm"
            variant="outline"
            onClick={handlePingAutopilot}
            disabled={pinging}
            className="gap-1.5 shrink-0 text-xs"
          >
            <Activity className={`h-3.5 w-3.5 ${pinging ? "animate-spin text-primary" : ""}`} />
            <span>{pinging ? "Pinging..." : "Ping Destination Now"}</span>
          </Button>
        </div>

        {/* Metric Overview Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Total Clicks
            </span>
            <p className="text-2xl font-extrabold text-foreground">
              {data ? formatNumber(data.summary.totalClicks) : "-"}
            </p>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Unique Visitors
            </span>
            <p className="text-2xl font-extrabold text-primary">
              {data ? formatNumber(data.summary.uniqueVisitors) : "-"}
            </p>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Clicks Today
            </span>
            <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {data ? formatNumber(data.summary.todayClicks) : "-"}
            </p>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Last 7 Days
            </span>
            <p className="text-2xl font-extrabold text-foreground">
              {data ? formatNumber(data.summary.last7DaysClicks) : "-"}
            </p>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Last 30 Days
            </span>
            <p className="text-2xl font-extrabold text-foreground">
              {data ? formatNumber(data.summary.last30DaysClicks) : "-"}
            </p>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Daily Average
            </span>
            <p className="text-2xl font-extrabold text-indigo-500">
              {data ? data.summary.avgDailyClicks : "-"}
            </p>
          </Card>
        </div>

        {/* Clicks Over Time Chart */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-foreground">Clicks Over Time</h3>
              <p className="text-xs text-muted-foreground">
                Recorded redirect events for the selected timeframe.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-primary" />
              <span className="text-xs text-muted-foreground">Total Clicks</span>
            </div>
          </div>

          <div className="h-72 w-full">
            {loading ? (
              <div className="h-full flex items-center justify-center text-xs text-muted-foreground animate-pulse">
                Loading time-series analytics...
              </div>
            ) : data?.summary.clicksOverTime.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-muted-foreground">
                No click data recorded yet for this link.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={data?.summary.clicksOverTime}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.2} />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                    axisLine={{ opacity: 0.3 }}
                  />
                  <YAxis
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                    axisLine={{ opacity: 0.3 }}
                    allowDecimals={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      borderColor: "var(--border)",
                      borderRadius: "0.5rem",
                      fontSize: "12px",
                      color: "var(--foreground)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="clicks"
                    stroke="#2563eb"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorClicks)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>

        {/* Breakdown Grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Precision Geographic Intelligence (City + Country) */}
          <Card className="p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-primary" />
                <h3 className="font-bold text-foreground text-sm">Top Geographic Locations</h3>
              </div>
              <div className="inline-flex items-center rounded-lg border border-border bg-muted/40 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setGeoTab("locations")}
                  className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                    geoTab === "locations"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  City & Country
                </button>
                <button
                  type="button"
                  onClick={() => setGeoTab("cities")}
                  className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                    geoTab === "cities"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Cities
                </button>
                <button
                  type="button"
                  onClick={() => setGeoTab("countries")}
                  className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                    geoTab === "countries"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Countries
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {geoTab === "locations" && (
                (!data?.summary.byLocation || data.summary.byLocation.length === 0) ? (
                  <p className="text-xs text-muted-foreground py-4 text-center">No precision location data recorded yet.</p>
                ) : (
                  data.summary.byLocation.map((item) => (
                    <div key={item.location} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-medium">
                        <div className="flex items-center gap-1.5 truncate max-w-[70%]">
                          <span className="text-sm shrink-0" aria-hidden="true">
                            {item.flagEmoji || "🌐"}
                          </span>
                          {item.countryCode && item.countryCode !== "XX" && (
                            <span className="shrink-0 px-1.5 py-0.5 text-[10px] font-bold rounded bg-muted text-muted-foreground border border-border">
                              {item.countryCode}
                            </span>
                          )}
                          <span className="text-foreground truncate">{item.location}</span>
                        </div>
                        <span className="text-muted-foreground shrink-0">
                          {item.count} clicks ({item.percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))
                )
              )}

              {geoTab === "cities" && (
                (!data?.summary.byCity || data.summary.byCity.length === 0) ? (
                  <p className="text-xs text-muted-foreground py-4 text-center">No city data recorded yet.</p>
                ) : (
                  data.summary.byCity.map((item) => (
                    <div key={`${item.name}-${item.countryCode}`} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-medium">
                        <div className="flex items-center gap-1.5 truncate max-w-[70%]">
                          <span className="text-sm shrink-0" aria-hidden="true">
                            {item.flagEmoji || "🌐"}
                          </span>
                          {item.countryCode && item.countryCode !== "XX" && (
                            <span className="shrink-0 px-1.5 py-0.5 text-[10px] font-bold rounded bg-muted text-muted-foreground border border-border">
                              {item.countryCode}
                            </span>
                          )}
                          <span className="text-foreground truncate">{item.name}</span>
                          <span className="text-[11px] text-muted-foreground">({item.country})</span>
                        </div>
                        <span className="text-muted-foreground shrink-0">
                          {item.count} clicks ({item.percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-primary/20 overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))
                )
              )}

              {geoTab === "countries" && (
                (!data?.summary.byCountry || data.summary.byCountry.length === 0) ? (
                  <p className="text-xs text-muted-foreground py-4 text-center">No country data recorded yet.</p>
                ) : (
                  data.summary.byCountry.map((item) => (
                    <div key={item.name} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-medium">
                        <div className="flex items-center gap-1.5 truncate max-w-[70%]">
                          <span className="text-sm shrink-0" aria-hidden="true">
                            {item.flagEmoji || "🌐"}
                          </span>
                          {item.code && item.code !== "XX" && (
                            <span className="shrink-0 px-1.5 py-0.5 text-[10px] font-bold rounded bg-muted text-muted-foreground border border-border">
                              {item.code}
                            </span>
                          )}
                          <span className="text-foreground truncate">{item.name}</span>
                        </div>
                        <span className="text-muted-foreground shrink-0">
                          {item.count} clicks ({item.percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))
                )
              )}
            </div>

            <p className="text-[11px] text-muted-foreground/80 pt-1 border-t border-border/50">
              Zero-latency edge IP telemetry extracted directly from Cloudflare and Vercel infrastructure without tracking cookies.
            </p>
          </Card>

          {/* Referrers */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-emerald-500" />
              <h3 className="font-bold text-foreground text-sm">Referrer Sources</h3>
            </div>

            <div className="space-y-3">
              {data?.summary.byReferrer.length === 0 ? (
                <p className="text-xs text-muted-foreground py-4 text-center">No referrer data yet.</p>
              ) : (
                data?.summary.byReferrer.map((item) => (
                  <div key={item.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-foreground truncate max-w-xs">{item.name}</span>
                      <span className="text-muted-foreground shrink-0">
                        {item.count} clicks ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Devices */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-indigo-500" />
              <h3 className="font-bold text-foreground text-sm">Device Categories</h3>
            </div>

            <div className="space-y-3">
              {data?.summary.byDevice.length === 0 ? (
                <p className="text-xs text-muted-foreground py-4 text-center">No device data yet.</p>
              ) : (
                data?.summary.byDevice.map((item) => (
                  <div key={item.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-foreground">{item.name}</span>
                      <span className="text-muted-foreground">
                        {item.count} clicks ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full transition-all"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Browsers & OS */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Laptop className="h-4 w-4 text-amber-500" />
              <h3 className="font-bold text-foreground text-sm">Browsers & Platforms</h3>
            </div>

            <div className="space-y-3">
              {data?.summary.byBrowser.length === 0 ? (
                <p className="text-xs text-muted-foreground py-4 text-center">No browser data yet.</p>
              ) : (
                data?.summary.byBrowser.slice(0, 5).map((item) => (
                  <div key={item.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-foreground">{item.name}</span>
                      <span className="text-muted-foreground">
                        {item.count} ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-amber-500 rounded-full transition-all"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

