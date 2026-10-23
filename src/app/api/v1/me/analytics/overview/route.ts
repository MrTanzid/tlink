import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/auth-utils";
import { createAdminClient } from "@/lib/supabase/admin";
import { getCountryName, formatLocation } from "@/lib/analytics/geo";

export const dynamic = "force-dynamic";

export async function GET(_req: NextRequest) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const adminDb = createAdminClient();

    // 1. Fetch user's links
    const { data: links, error: linksError } = await adminDb
      .from("links")
      .select("id, status, click_count, expires_at, created_at")
      .eq("owner_id", session.user.id);

    if (linksError) {
      console.error("Error fetching overview links:", linksError);
      return NextResponse.json({ error: "Failed to load overview" }, { status: 500 });
    }

    const userLinks = links || [];
    const totalLinks = userLinks.length;
    const now = new Date();

    let activeLinks = 0;
    let inactiveOrExpiredLinks = 0;
    let totalClicks = 0;

    userLinks.forEach((l) => {
      totalClicks += Number(l.click_count || 0);
      const isExpired = l.expires_at && new Date(l.expires_at) < now;
      if (l.status === "active" && !isExpired) {
        activeLinks++;
      } else {
        inactiveOrExpiredLinks++;
      }
    });

    const linkIds = userLinks.map((l) => l.id);

    let last7DaysClicks = 0;
    let last30DaysClicks = 0;
    const clicksOverTimeMap = new Map<string, number>();
    const locationMap = new Map<string, { location: string; city: string; country: string; countryCode: string; count: number }>();
    const cityMap = new Map<string, { name: string; country: string; countryCode: string; count: number }>();

    // Generate past 7 days keys
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      clicksOverTimeMap.set(d.toISOString().slice(0, 10), 0);
    }

    if (linkIds.length > 0) {
      const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

      const { data: events } = await adminDb
        .from("click_events")
        .select("clicked_at, country_code, city_name")
        .in("link_id", linkIds)
        .gte("clicked_at", thirtyDaysAgo.toISOString());

      (events || []).forEach((e) => {
        const time = new Date(e.clicked_at);
        last30DaysClicks++;
        if (time >= sevenDaysAgo) {
          last7DaysClicks++;
          const dateKey = e.clicked_at.slice(0, 10);
          if (clicksOverTimeMap.has(dateKey)) {
            clicksOverTimeMap.set(dateKey, (clicksOverTimeMap.get(dateKey) || 0) + 1);
          }
        }

        // Precision location aggregation
        const rawCity = e.city_name ? String(e.city_name).trim() : null;
        const rawCountry = e.country_code ? String(e.country_code).trim().toUpperCase() : null;
        const countryTitle = rawCountry ? getCountryName(rawCountry) : "Unknown";
        const locLabel = formatLocation(rawCity, rawCountry);

        const existingLoc = locationMap.get(locLabel);
        if (existingLoc) {
          existingLoc.count++;
        } else {
          locationMap.set(locLabel, {
            location: locLabel,
            city: rawCity || (countryTitle !== "Unknown" ? `Undisclosed (${countryTitle})` : "Undisclosed"),
            country: countryTitle,
            countryCode: rawCountry || "XX",
            count: 1,
          });
        }

        if (rawCity) {
          const cKey = `${rawCity}::${rawCountry || "XX"}`;
          const existingCity = cityMap.get(cKey);
          if (existingCity) {
            existingCity.count++;
          } else {
            cityMap.set(cKey, {
              name: rawCity,
              country: countryTitle,
              countryCode: rawCountry || "XX",
              count: 1,
            });
          }
        }
      });
    }

    const clicksOverTime = Array.from(clicksOverTimeMap.entries()).map(([date, clicks]) => ({
      date,
      clicks,
    }));

    const totalForGeo = Math.max(last30DaysClicks, 1);

    const topLocations = Array.from(locationMap.values())
      .map((item) => ({
        location: item.location,
        city: item.city,
        country: item.country,
        countryCode: item.countryCode,
        count: item.count,
        percentage: Math.round((item.count / totalForGeo) * 100),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    const topCities = Array.from(cityMap.values())
      .map((item) => ({
        name: item.name,
        country: item.country,
        countryCode: item.countryCode,
        count: item.count,
        percentage: Math.round((item.count / totalForGeo) * 100),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    return NextResponse.json({
      totalLinks,
      totalClicks,
      last7DaysClicks,
      last30DaysClicks,
      activeLinks,
      inactiveOrExpiredLinks,
      clicksOverTime,
      topLocations,
      topCities,
    });
  } catch (err) {
    console.error("Error in overview analytics:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
