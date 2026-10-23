import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/auth-utils";
import { createAdminClient } from "@/lib/supabase/admin";
import { getAppBaseUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("q")?.trim() || "";
    const status = searchParams.get("status") || "all";
    const tag = searchParams.get("tag")?.trim() || "";
    const sort = searchParams.get("sort") || "created_desc";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "10", 10)));
    const offset = (page - 1) * limit;

    const adminDb = createAdminClient();

    // Base query for user's links
    let query = adminDb
      .from("links")
      .select("*, link_tags(tag_id, tags(id, name, color))", { count: "exact" })
      .eq("owner_id", session.user.id);

    // Filter by status
    if (status !== "all") {
      query = query.eq("status", status);
    }

    // Filter by search text
    if (search) {
      query = query.or(`title.ilike.%${search}%,short_code.ilike.%${search}%,destination_url.ilike.%${search}%`);
    }

    // Sort order
    if (sort === "created_asc") {
      query = query.order("created_at", { ascending: true });
    } else if (sort === "clicks_desc") {
      query = query.order("click_count", { ascending: false });
    } else if (sort === "clicks_asc") {
      query = query.order("click_count", { ascending: true });
    } else {
      query = query.order("created_at", { ascending: false });
    }

    // Paginate
    query = query.range(offset, offset + limit - 1);

    // Execute paginated links and lightweight stats summary concurrently
    const [linksRes, allLinksRes] = await Promise.all([
      query,
      adminDb
        .from("links")
        .select("id, status, click_count, expires_at")
        .eq("owner_id", session.user.id),
    ]);

    if (linksRes.error) {
      console.error("Error fetching user links:", linksRes.error);
      return NextResponse.json({ error: "Failed to fetch links" }, { status: 500 });
    }

    const links = linksRes.data || [];
    const count = linksRes.count || 0;
    const allLinks = allLinksRes.data || [];

    const now = new Date();
    let totalClicks = 0;
    let activeLinks = 0;
    let inactiveOrExpiredLinks = 0;

    allLinks.forEach((l) => {
      totalClicks += Number(l.click_count || 0);
      const isExpired = l.expires_at && new Date(l.expires_at) < now;
      if (l.status === "active" && !isExpired) {
        activeLinks++;
      } else {
        inactiveOrExpiredLinks++;
      }
    });

    const linkIds = allLinks.map((l) => l.id);
    let last7DaysClicks = 0;
    let last30DaysClicks = 0;

    if (linkIds.length > 0) {
      const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

      const { data: recentEvents } = await adminDb
        .from("click_events")
        .select("clicked_at")
        .in("link_id", linkIds)
        .gte("clicked_at", thirtyDaysAgo.toISOString());

      (recentEvents || []).forEach((e) => {
        last30DaysClicks++;
        if (new Date(e.clicked_at) >= sevenDaysAgo) {
          last7DaysClicks++;
        }
      });
    }

    const baseUrl = getAppBaseUrl();

    // Format links response
    const formatted = (links || []).map((link) => {
      const tags = (link.link_tags || [])
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((lt: any) => lt.tags)
        .filter(Boolean);

      return {
        id: link.id,
        shortCode: link.short_code,
        shortUrl: `${baseUrl}/${link.short_code}`,
        destinationUrl: link.destination_url,
        title: link.title || link.short_code,
        status: link.status,
        expiresAt: link.expires_at,
        startsAt: link.starts_at,
        maxClicks: link.max_clicks,
        hasPassword: !!link.password_hash,
        clickCount: link.click_count || 0,
        isAbTest: !!link.is_ab_test,
        lastHealthStatus: link.last_health_status || "untested",
        lastHealthCheckAt: link.last_health_check_at,
        createdAt: link.created_at,
        updatedAt: link.updated_at,
        lastClickedAt: link.last_clicked_at,
        tags,
      };
    });

    // Optional tag filtering in-memory if requested
    const filtered = tag
      ? formatted.filter((l) => l.tags.some((t: { name: string }) => t.name.toLowerCase() === tag.toLowerCase()))
      : formatted;

    return NextResponse.json({
      links: filtered,
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
      stats: {
        totalLinks: allLinks.length,
        totalClicks,
        last7DaysClicks,
        last30DaysClicks,
        activeLinks,
        inactiveOrExpiredLinks,
      },
    });
  } catch (err) {
    console.error("Unexpected error in /api/v1/me/links:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
