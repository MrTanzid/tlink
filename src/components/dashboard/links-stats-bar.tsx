import { formatNumber } from "@/lib/utils";
import type { OverviewStats } from "./types";

interface LinksStatsBarProps {
  stats: OverviewStats | null;
}

export function LinksStatsBar({ stats }: LinksStatsBarProps) {
  const tiles = [
    {
      label: "Total Links",
      value: stats ? formatNumber(stats.totalLinks) : "-",
      sub: "Platform lifetime",
      accent: "text-foreground",
    },
    {
      label: "Total Clicks",
      value: stats ? formatNumber(stats.totalClicks) : "-",
      sub: "All-time redirects",
      accent: "text-palette-lime",
    },
    {
      label: "7-Day Clicks",
      value: stats ? formatNumber(stats.last7DaysClicks) : "-",
      sub: "Rolling velocity",
      accent: "text-emerald-400",
    },
    {
      label: "30-Day Clicks",
      value: stats ? formatNumber(stats.last30DaysClicks) : "-",
      sub: "Monthly volume",
      accent: "text-foreground",
    },
    {
      label: "Active Links",
      value: stats ? formatNumber(stats.activeLinks) : "-",
      sub: "Routing live",
      accent: "text-emerald-400",
    },
    {
      label: "Paused / Expired",
      value: stats ? formatNumber(stats.inactiveOrExpiredLinks) : "-",
      sub: "Offline or capped",
      accent: "text-muted-foreground",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px rounded-2xl border border-border bg-border overflow-hidden">
      {tiles.map((tile) => (
        <div key={tile.label} className="bg-surface-1 p-4 space-y-1.5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground block">
            {tile.label}
          </span>
          <p className={`text-2xl font-bold font-mono tabular-nums tracking-tight ${tile.accent}`}>
            {tile.value}
          </p>
          <span className="text-[11px] text-muted-foreground block">{tile.sub}</span>
        </div>
      ))}
    </div>
  );
}
