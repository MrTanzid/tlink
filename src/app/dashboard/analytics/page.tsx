"use client";

import * as React from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Globe2, MapPin } from "lucide-react";
import { formatNumber } from "@/lib/utils";

interface LocationItem {
  location: string;
  city: string;
  country: string;
  countryCode: string;
  flagEmoji?: string;
  count: number;
  percentage: number;
}

interface CityItem {
  name: string;
  country: string;
  countryCode: string;
  flagEmoji?: string;
  count: number;
  percentage: number;
}

interface CountryItem {
  name: string;
  code: string;
  flagEmoji?: string;
  count: number;
  percentage: number;
}

interface OverviewData {
  totalLinks: number;
  totalClicks: number;
  last7DaysClicks: number;
  last30DaysClicks: number;
  activeLinks: number;
  inactiveOrExpiredLinks: number;
  clicksOverTime: { date: string; clicks: number }[];
  topLocations?: LocationItem[];
  topCities?: CityItem[];
  topCountries?: CountryItem[];
}

let cachedOverview: OverviewData | null = null;

export default function OverallAnalyticsPage() {
  const [data, setData] = React.useState<OverviewData | null>(() => cachedOverview);
  const [loading, setLoading] = React.useState(!cachedOverview);
  const [geoTab, setGeoTab] = React.useState<"locations" | "cities" | "countries">("locations");

  React.useEffect(() => {
    fetch("/api/v1/me/analytics/overview")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        cachedOverview = json;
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
              {data ? formatNumber(data.totalLinks) : "-"}
            </p>
            <p className="text-[11px] text-muted-foreground">Across all campaigns</p>
          </Card>

          <Card className="p-5 space-y-1">
            <span className="text-xs font-semibold text-muted-foreground uppercase">
              Total Recorded Clicks
            </span>
            <p className="text-3xl font-extrabold text-primary">
              {data ? formatNumber(data.totalClicks) : "-"}
            </p>
            <p className="text-[11px] text-muted-foreground">Lifetime redirection events</p>
          </Card>

          <Card className="p-5 space-y-1">
            <span className="text-xs font-semibold text-muted-foreground uppercase">
              Last 7 Days
            </span>
            <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {data ? formatNumber(data.last7DaysClicks) : "-"}
            </p>
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">Recent engagement</p>
          </Card>

          <Card className="p-5 space-y-1">
            <span className="text-xs font-semibold text-muted-foreground uppercase">
              Active Redirections
            </span>
            <p className="text-3xl font-extrabold text-indigo-500">
              {data ? formatNumber(data.activeLinks) : "-"}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {data ? `${data.inactiveOrExpiredLinks} inactive / expired` : "-"}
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

        {/* Precision Geographic Intelligence (City + Country) */}
        <Card className="p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-center gap-2">
              <Globe2 className="h-4 w-4 text-primary" />
              <div>
                <h3 className="font-bold text-foreground text-sm">Top Global Geographic Footprint</h3>
                <p className="text-xs text-muted-foreground">Precision city and country telemetry across all your campaigns (last 30 days).</p>
              </div>
            </div>
            <div className="inline-flex items-center rounded-lg border border-border bg-muted/40 p-0.5 text-xs shrink-0">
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
                Cities Only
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
                Countries Only
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {geoTab === "locations" && (
              (!data?.topLocations || data.topLocations.length === 0) ? (
                <div className="col-span-2 text-center py-6 text-xs text-muted-foreground">
                  <MapPin className="h-6 w-6 mx-auto mb-2 text-muted-foreground/50" />
                  No geographic telemetry recorded yet. Clicks from visitors will automatically show exact cities and countries.
                </div>
              ) : (
                data.topLocations.map((item) => (
                  <div key={item.location} className="p-3 rounded-lg border border-border/60 bg-muted/20 space-y-2">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <div className="flex items-center gap-2 truncate max-w-[70%]">
                        <span className="text-sm shrink-0" aria-hidden="true">
                          {item.flagEmoji || "🌐"}
                        </span>
                        {item.countryCode && item.countryCode !== "XX" && (
                          <span className="shrink-0 px-1.5 py-0.5 text-[10px] font-bold rounded bg-muted text-foreground border border-border">
                            {item.countryCode}
                          </span>
                        )}
                        <span className="text-foreground truncate font-semibold">{item.location}</span>
                      </div>
                      <span className="text-muted-foreground shrink-0 text-xs">
                        {item.count} clicks ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden">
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
              (!data?.topCities || data.topCities.length === 0) ? (
                <div className="col-span-2 text-center py-6 text-xs text-muted-foreground">
                  <MapPin className="h-6 w-6 mx-auto mb-2 text-muted-foreground/50" />
                  No city telemetry recorded yet.
                </div>
              ) : (
                data.topCities.map((item) => (
                  <div key={`${item.name}-${item.countryCode}`} className="p-3 rounded-lg border border-border/60 bg-muted/20 space-y-2">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <div className="flex items-center gap-2 truncate max-w-[70%]">
                        <span className="text-sm shrink-0" aria-hidden="true">
                          {item.flagEmoji || "🌐"}
                        </span>
                        {item.countryCode && item.countryCode !== "XX" && (
                          <span className="shrink-0 px-1.5 py-0.5 text-[10px] font-bold rounded bg-muted text-foreground border border-border">
                            {item.countryCode}
                          </span>
                        )}
                        <span className="text-foreground truncate font-semibold">{item.name}</span>
                        <span className="text-[11px] text-muted-foreground">({item.country})</span>
                      </div>
                      <span className="text-muted-foreground shrink-0 text-xs">
                        {item.count} clicks ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-primary/20 overflow-hidden">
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
              (!data?.topCountries || data.topCountries.length === 0) ? (
                <div className="col-span-2 text-center py-6 text-xs text-muted-foreground">
                  <MapPin className="h-6 w-6 mx-auto mb-2 text-muted-foreground/50" />
                  No country telemetry recorded yet.
                </div>
              ) : (
                data.topCountries.map((item) => (
                  <div key={item.code || item.name} className="p-3 rounded-lg border border-border/60 bg-muted/20 space-y-2">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <div className="flex items-center gap-2 truncate max-w-[70%]">
                        <span className="text-sm shrink-0" aria-hidden="true">
                          {item.flagEmoji || "🌐"}
                        </span>
                        {item.code && item.code !== "XX" && (
                          <span className="shrink-0 px-1.5 py-0.5 text-[10px] font-bold rounded bg-muted text-foreground border border-border">
                            {item.code}
                          </span>
                        )}
                        <span className="text-foreground truncate font-semibold">{item.name}</span>
                      </div>
                      <span className="text-muted-foreground shrink-0 text-xs">
                        {item.count} clicks ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden">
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
        </Card>
      </div>
    </DashboardLayout>
  );
}
