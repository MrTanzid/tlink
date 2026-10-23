export interface SmartInsight {
  type: "spike" | "drop" | "top_referrer" | "security" | "health" | "tip";
  title: string;
  description: string;
  severity: "info" | "warning" | "success";
}

export function generateSmartInsights(params: {
  totalClicks: number;
  todayClicks: number;
  last7DaysClicks: number;
  last30DaysClicks: number;
  avgDailyClicks: number;
  byReferrer: { name: string; count: number; percentage: number }[];
  byDevice: { name: string; count: number; percentage: number }[];
  byCountry: { name: string; count: number; percentage: number }[];
  byCity?: { name: string; country: string; count: number; percentage: number }[];
  lastHealthStatus?: string;
}): SmartInsight[] {
  const insights: SmartInsight[] = [];
  const {
    totalClicks,
    todayClicks,
    last7DaysClicks,
    avgDailyClicks,
    byReferrer,
    byDevice,
    byCountry,
    byCity,
    lastHealthStatus,
  } = params;

  // 1. Broken destination alert
  if (lastHealthStatus === "broken") {
    insights.push({
      type: "health",
      title: "Broken Link Detected by Autopilot",
      description: "Our health monitor detected that the destination URL returned an error or is unreachable. Consider updating the destination to prevent lost visitors.",
      severity: "warning",
    });
  }

  // 2. Traffic Spike / Viral surge
  if (todayClicks >= 10 && avgDailyClicks > 0 && todayClicks > avgDailyClicks * 1.8) {
    insights.push({
      type: "spike",
      title: "Viral Traffic Spike Detected",
      description: `Today's traffic (${todayClicks} clicks) is pacing ${Math.round((todayClicks / avgDailyClicks) * 100)}% above your average daily volume! Your campaign is gaining momentum.`,
      severity: "success",
    });
  }

  // 3. Traffic Drop
  if (totalClicks > 30 && last7DaysClicks > 10 && todayClicks === 0) {
    insights.push({
      type: "drop",
      title: "Engagement Drop Alert",
      description: "Traffic has leveled off in the last 24 hours. Consider re-promoting your link on social or email channels to reignite engagement.",
      severity: "info",
    });
  }

  // 4. Dominant Referrer
  if (byReferrer.length > 0) {
    const top = byReferrer[0];
    if (top.percentage >= 40 && top.name !== "Direct / None") {
      insights.push({
        type: "top_referrer",
        title: `Primary Traffic Driver: ${top.name}`,
        description: `${top.name} represents ${top.percentage}% of all your recorded visitors. Focusing promotional efforts on this channel will maximize ROI.`,
        severity: "info",
      });
    }
  }

  // 5. Mobile Dominance
  const mobileDevice = byDevice.find((d) => d.name.toLowerCase() === "mobile");
  if (mobileDevice && mobileDevice.percentage >= 65) {
    insights.push({
      type: "tip",
      title: "Mobile-Heavy Audience",
      description: `${mobileDevice.percentage}% of your visitors are viewing from smartphones. Verify that your destination landing page has optimized mobile load times and readable touch targets.`,
      severity: "info",
    });
  }

  // 6. Geographic Concentration
  if (byCountry.length > 0) {
    const topCountry = byCountry[0];
    if (topCountry.percentage >= 50 && topCountry.name !== "Unknown") {
      insights.push({
        type: "tip",
        title: `High Engagement in ${topCountry.name}`,
        description: `Over half (${topCountry.percentage}%) of your clicks originate from ${topCountry.name}. Schedule posts to align with their peak timezone hours.`,
        severity: "info",
      });
    }
  }

  // 7. Metro / City Hotspot Concentration
  if (byCity && byCity.length > 0) {
    const topCity = byCity[0];
    if (topCity.percentage >= 35 && topCity.name && !topCity.name.toLowerCase().includes("undisclosed")) {
      insights.push({
        type: "tip",
        title: `Metro Hotspot: ${topCity.name}`,
        description: `${topCity.percentage}% of your visitors are concentrated in ${topCity.name}, ${topCity.country}. Tailoring localized campaigns or time-sensitive releases for this city can drive higher conversions.`,
        severity: "info",
      });
    }
  }

  // Fallback tip if sparse data
  if (insights.length === 0) {
    insights.push({
      type: "tip",
      title: "Campaign Ready",
      description: "Share your short link across multiple social platforms, newsletters, or printed QR codes to start receiving automated traffic insights.",
      severity: "info",
    });
  }

  return insights;
}
