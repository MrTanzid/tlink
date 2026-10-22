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
import { formatNumber, formatDate } from "@/lib/utils";

interface AnalyticsData {
  link: {
    id: string;
    shortCode: string;
    title: string | null;
    destinationUrl: string;
  };
  summary: {
    totalClicks: number;
    uniqueVisitors: number;
    todayClicks: number;
    last7DaysClicks: number;
    last30DaysClicks: number;
    avgDailyClicks: number;
    clicksOverTime: { date: string; clicks: number }[];
    byCountry: { name: string; count: number; percentage: number }[];
    byReferrer: { name: string; count: number; percentage: number }[];
    byDevice: { name: string; count: number; percentage: number }[];
    byBrowser: { name: string; count: number; percentage: number }[];
    byOS: { name: string; count: number; percentage: number }[];
  };
}

export default function LinkAnalyticsPage() {
  const params = useParams();
  const linkId = params.id as string;

  const [timeRange, setTimeRange] = React.useState<"24h" | "7d" | "30d" | "90d" | "all">("7d");
  const [data, setData] = React.useState<AnalyticsData | null>(null);
  const [loading, setLoading] = React.useState(true);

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
          <div className="space-y-1">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-medium transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Links</span>
            </Link>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                {data?.link.title || (data ? `/${data.link.shortCode}` : "Link Analytics")}
              </h1>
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

        {/* Metric Overview Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Total Clicks
            </span>
            <p className="text-2xl font-extrabold text-foreground">
              {data ? formatNumber(data.summary.totalClicks) : "—"}
            </p>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Unique Visitors
            </span>
            <p className="text-2xl font-extrabold text-primary">
              {data ? formatNumber(data.summary.uniqueVisitors) : "—"}
            </p>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Clicks Today
            </span>
            <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {data ? formatNumber(data.summary.todayClicks) : "—"}
            </p>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Last 7 Days
            </span>
            <p className="text-2xl font-extrabold text-foreground">
              {data ? formatNumber(data.summary.last7DaysClicks) : "—"}
            </p>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Last 30 Days
            </span>
            <p className="text-2xl font-extrabold text-foreground">
              {data ? formatNumber(data.summary.last30DaysClicks) : "—"}
            </p>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Daily Average
            </span>
            <p className="text-2xl font-extrabold text-indigo-500">
              {data ? data.summary.avgDailyClicks : "—"}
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
          {/* Countries */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Globe2 className="h-4 w-4 text-primary" />
              <h3 className="font-bold text-foreground text-sm">Top Geographic Locations</h3>
            </div>

            <div className="space-y-3">
              {data?.summary.byCountry.length === 0 ? (
                <p className="text-xs text-muted-foreground py-4 text-center">No location data yet.</p>
              ) : (
                data?.summary.byCountry.map((item) => (
                  <div key={item.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-foreground">{item.name}</span>
                      <span className="text-muted-foreground">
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
              )}
            </div>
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
