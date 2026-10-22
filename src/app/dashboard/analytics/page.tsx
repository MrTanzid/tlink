"use client";

import * as React from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { BarChart3, TrendingUp, Users, MousePointerClick, Calendar } from "lucide-react";
import { formatNumber } from "@/lib/utils";

interface OverviewData {
  totalLinks: number;
  totalClicks: number;
  last7DaysClicks: number;
  last30DaysClicks: number;
  activeLinks: number;
  inactiveOrExpiredLinks: number;
  clicksOverTime: { date: string; clicks: number }[];
}

export default function OverallAnalyticsPage() {
  const [data, setData] = React.useState<OverviewData | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch("/api/v1/me/analytics/overview")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Account Analytics Overview
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Aggregated traffic metrics and redirection performance across all your active links.
          </p>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-5 space-y-1">
            <span className="text-xs font-semibold text-muted-foreground uppercase">
              Total Links Created
            </span>
            <p className="text-3xl font-extrabold text-foreground">
              {data ? formatNumber(data.totalLinks) : "—"}
            </p>
            <p className="text-[11px] text-muted-foreground">Across all campaigns</p>
          </Card>

          <Card className="p-5 space-y-1">
            <span className="text-xs font-semibold text-muted-foreground uppercase">
              Total Recorded Clicks
            </span>
            <p className="text-3xl font-extrabold text-primary">
              {data ? formatNumber(data.totalClicks) : "—"}
            </p>
            <p className="text-[11px] text-muted-foreground">Lifetime redirection events</p>
          </Card>

          <Card className="p-5 space-y-1">
            <span className="text-xs font-semibold text-muted-foreground uppercase">
              Last 7 Days
            </span>
            <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {data ? formatNumber(data.last7DaysClicks) : "—"}
            </p>
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">Recent engagement</p>
          </Card>

          <Card className="p-5 space-y-1">
            <span className="text-xs font-semibold text-muted-foreground uppercase">
              Active Redirections
            </span>
            <p className="text-3xl font-extrabold text-indigo-500">
              {data ? formatNumber(data.activeLinks) : "—"}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {data ? `${data.inactiveOrExpiredLinks} inactive / expired` : "—"}
            </p>
          </Card>
        </div>

        {/* 7-day Trend Area Chart */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-foreground">Overall 7-Day Traffic Velocity</h3>
              <p className="text-xs text-muted-foreground">Combined daily click totals.</p>
            </div>
          </div>

          <div className="h-72 w-full">
            {loading ? (
              <div className="h-full flex items-center justify-center text-xs text-muted-foreground animate-pulse">
                Loading account metrics...
              </div>
            ) : !data || data.clicksOverTime.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-muted-foreground">
                No clicks recorded in the last 7 days.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={data.clicksOverTime}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorOverviewClicks" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.2} />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} tickLine={false} />
                  <YAxis tick={{ fontSize: 11 }} tickLine={false} allowDecimals={false} />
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
                    fill="url(#colorOverviewClicks)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}

