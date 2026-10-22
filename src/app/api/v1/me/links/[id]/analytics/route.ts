import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
import { getSessionUser } from "@/lib/auth/auth-utils";
import { createAdminClient } from "@/lib/supabase/admin";
import { generateSmartInsights } from "@/lib/analytics/insights";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const range = searchParams.get("range") || "7d"; // '24h' | '7d' | '30d' | '90d' | 'all'

    const adminDb = createAdminClient();

    // Verify ownership or admin
    const { data: link, error: linkError } = await adminDb
      .from("links")
      .select("id, short_code, title, destination_url, click_count, created_at, owner_id, is_ab_test, last_health_status")
      .eq("id", params.id)
      .single();

    if (linkError || !link) {
      return NextResponse.json({ error: "Link not found." }, { status: 404 });
    }

    if (link.owner_id !== session.user.id && !session.isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Determine cutoff date for range
    const now = new Date();
    let startDate: Date;

    if (range === "24h") {
      startDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    } else if (range === "30d") {
      startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    } else if (range === "90d") {
      startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
    } else if (range === "all") {
      startDate = new Date(link.created_at || now.getTime() - 365 * 24 * 60 * 60 * 1000);
    } else {
      // default 7d
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    }

    // Fetch click events within range
    const { data: events, error: eventsError } = await adminDb
      .from("click_events")
      .select("*")
      .eq("link_id", params.id)
      .gte("clicked_at", startDate.toISOString())
      .order("clicked_at", { ascending: true });

    if (eventsError) {
      console.error("Error fetching click events:", eventsError);
      return NextResponse.json({ error: "Failed to fetch analytics." }, { status: 500 });
    }

    const clickEvents = events || [];
    const totalClicks = clickEvents.length;

    // Filter out bots for unique visitor calculation
    const humanClicks = clickEvents.filter((e) => !e.is_bot);
    const uniqueSignatures = new Set(
      humanClicks.map(
        (e) =>
          `${e.country_code || "XX"}_${e.device_type || "d"}_${e.browser_family || "b"}_${e.os_family || "o"}_${e.clicked_at.slice(0, 10)}`
      )
    );
    const uniqueVisitors = Math.min(totalClicks, uniqueSignatures.size || (humanClicks.length > 0 ? 1 : 0));

    // Calculate Today, Last 7d, Last 30d
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    let todayClicks = 0;
    let last7DaysClicks = 0;
    let last30DaysClicks = 0;

    // Aggregations
    const dateMap = new Map<string, number>();
    const countryMap = new Map<string, number>();
    const referrerMap = new Map<string, number>();
    const deviceMap = new Map<string, number>();
    const browserMap = new Map<string, number>();
    const osMap = new Map<string, number>();

    // Pre-populate date map for the range to guarantee zero-fill
    const daysInRange = Math.max(1, Math.ceil((now.getTime() - startDate.getTime()) / (24 * 60 * 60 * 1000)));
    for (let i = 0; i < daysInRange; i++) {
      const d = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000);
      const dateKey = d.toISOString().slice(0, 10);
      dateMap.set(dateKey, 0);
    }
    dateMap.set(now.toISOString().slice(0, 10), 0);

    for (const evt of clickEvents) {
      const clickTime = new Date(evt.clicked_at);

      if (clickTime >= todayStart) todayClicks++;
      if (clickTime >= sevenDaysAgo) last7DaysClicks++;
      if (clickTime >= thirtyDaysAgo) last30DaysClicks++;

      // Time series
      const dateKey = evt.clicked_at.slice(0, 10);
      dateMap.set(dateKey, (dateMap.get(dateKey) || 0) + 1);

      // Country
      const country = evt.country_code ? evt.country_code.toUpperCase() : "Unknown";
      countryMap.set(country, (countryMap.get(country) || 0) + 1);

      // Referrer
      const ref = evt.referrer_host || "Direct / None";
      referrerMap.set(ref, (referrerMap.get(ref) || 0) + 1);

      // Device
      const device = evt.device_type || "Desktop";
      deviceMap.set(device, (deviceMap.get(device) || 0) + 1);

      // Browser
      const browser = evt.browser_family || "Other";
      browserMap.set(browser, (browserMap.get(browser) || 0) + 1);

      // OS
      const os = evt.os_family || "Other";
      osMap.set(os, (osMap.get(os) || 0) + 1);
    }

    const clicksOverTime = Array.from(dateMap.entries()).map(([date, clicks]) => ({
      date,
      clicks,
    }));

    const buildBreakdown = (map: Map<string, number>) => {
      const entries = Array.from(map.entries())
        .map(([name, count]) => ({
          name,
          count,
          percentage: totalClicks > 0 ? Math.round((count / totalClicks) * 100) : 0,
        }))
        .sort((a, b) => b.count - a.count);
      return entries.slice(0, 10); // top 10
    };

    const avgDailyClicks = daysInRange > 0 ? Number((totalClicks / daysInRange).toFixed(1)) : 0;

    const byCountry = buildBreakdown(countryMap);
    const byReferrer = buildBreakdown(referrerMap);
    const byDevice = buildBreakdown(deviceMap);
    const byBrowser = buildBreakdown(browserMap);
    const byOS = buildBreakdown(osMap);

    // Fetch A/B variants if applicable
    let variantsData: { id: string; label: string; destinationUrl: string; weight: number; clicks: number; percentage: number }[] = [];
    if (link.is_ab_test) {
      const { data: variants } = await adminDb
        .from("link_variants")
        .select("*")
        .eq("link_id", params.id);

      if (variants) {
        variantsData = variants.map((v) => ({
          id: v.id,
          label: v.label,
          destinationUrl: v.destination_url,
          weight: v.weight,
          clicks: Number(v.click_count || 0),
          percentage: totalClicks > 0 ? Math.round((Number(v.click_count || 0) / totalClicks) * 100) : 0,
        }));
      }
    }

    // Generate Smart Insights
    const smartInsights = generateSmartInsights({
      totalClicks,
      todayClicks,
      last7DaysClicks,
      last30DaysClicks,
      avgDailyClicks,
      byReferrer,
      byDevice,
      byCountry,
      lastHealthStatus: link.last_health_status,
    });

    return NextResponse.json({
      link: {
        id: link.id,
        shortCode: link.short_code,
        title: link.title,
        destinationUrl: link.destination_url,
        isAbTest: link.is_ab_test,
        lastHealthStatus: link.last_health_status,
      },
      summary: {
        totalClicks,
        uniqueVisitors,
        todayClicks,
        last7DaysClicks,
        last30DaysClicks,
        avgDailyClicks,
        clicksOverTime,
        byCountry,
        byReferrer,
        byDevice,
        byBrowser,
        byOS,
        variants: variantsData,
        smartInsights,
      },
    });
  } catch (err) {
    console.error("Analytics route error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
