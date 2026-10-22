import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
import { getSessionUser } from "@/lib/auth/auth-utils";
import { createAdminClient } from "@/lib/supabase/admin";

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
        .select("clicked_at")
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
      });
    }

    const clicksOverTime = Array.from(clicksOverTimeMap.entries()).map(([date, clicks]) => ({
      date,
      clicks,
    }));

    return NextResponse.json({
      totalLinks,
      totalClicks,
      last7DaysClicks,
      last30DaysClicks,
      activeLinks,
      inactiveOrExpiredLinks,
      clicksOverTime,
    });
  } catch (err) {
    console.error("Error in overview analytics:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
