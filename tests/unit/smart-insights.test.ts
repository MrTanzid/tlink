import { describe, it, expect } from "vitest";
import { generateSmartInsights } from "@/lib/analytics/insights";

describe("Smart Analytics Insights Engine", () => {
  it("detects viral traffic surge when today's clicks exceed 1.8x the daily average", () => {
    const insights = generateSmartInsights({
      totalClicks: 500,
      todayClicks: 60,
      last7DaysClicks: 140, // daily avg = 20
      last30DaysClicks: 500,
      avgDailyClicks: 20,
      byReferrer: [],
      byDevice: [],
      byCountry: [],
    });

    const spike = insights.find((i) => i.type === "spike");
    expect(spike).toBeDefined();
    expect(spike?.title).toContain("Viral Traffic Spike");
    expect(spike?.severity).toBe("success");
  });

  it("detects sudden drop warning when 7-day traffic exists but today has 0 clicks", () => {
    const insights = generateSmartInsights({
      totalClicks: 100,
      todayClicks: 0,
      last7DaysClicks: 35,
      last30DaysClicks: 100,
      avgDailyClicks: 5,
      byReferrer: [],
      byDevice: [],
      byCountry: [],
    });

    const drop = insights.find((i) => i.type === "drop");
    expect(drop).toBeDefined();
    expect(drop?.title).toContain("Engagement Drop Alert");
  });

  it("identifies mobile audience dominance when mobile clicks exceed 65%", () => {
    const insights = generateSmartInsights({
      totalClicks: 200,
      todayClicks: 20,
      last7DaysClicks: 100,
      last30DaysClicks: 200,
      avgDailyClicks: 10,
      byReferrer: [],
      byDevice: [
        { name: "Mobile", count: 160, percentage: 80 },
        { name: "Desktop", count: 40, percentage: 20 },
      ],
      byCountry: [],
    });

    const mobileInsight = insights.find((i) => i.title.includes("Mobile"));
    expect(mobileInsight).toBeDefined();
    expect(mobileInsight?.description).toContain("80%");
  });

  it("highlights top referral channel when a single source delivers over 40% of traffic", () => {
    const insights = generateSmartInsights({
      totalClicks: 100,
      todayClicks: 10,
      last7DaysClicks: 50,
      last30DaysClicks: 100,
      avgDailyClicks: 5,
      byReferrer: [
        { name: "x.com", count: 65, percentage: 65 },
        { name: "Direct / None", count: 35, percentage: 35 },
      ],
      byDevice: [],
      byCountry: [],
    });

    const refInsight = insights.find((i) => i.type === "top_referrer");
    expect(refInsight).toBeDefined();
    expect(refInsight?.title).toContain("x.com");
    expect(refInsight?.description).toContain("65%");
  });

  it("raises health warning when lastHealthStatus is broken", () => {
    const insights = generateSmartInsights({
      totalClicks: 100,
      todayClicks: 10,
      last7DaysClicks: 50,
      last30DaysClicks: 100,
      avgDailyClicks: 5,
      byReferrer: [],
      byDevice: [],
      byCountry: [],
      lastHealthStatus: "broken",
    });

    const healthWarning = insights.find((i) => i.type === "health");
    expect(healthWarning).toBeDefined();
    expect(healthWarning?.title).toContain("Broken Link Detected");
    expect(healthWarning?.severity).toBe("warning");
  });
});
