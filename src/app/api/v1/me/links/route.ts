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

    const { data: links, count, error } = await query;

    if (error) {
      console.error("Error fetching user links:", error);
      return NextResponse.json({ error: "Failed to fetch links" }, { status: 500 });
    }

    const baseUrl = getAppBaseUrl();

    // Format links response
    const formatted = (links || []).map((link) => {
      // Extract associated tags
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

    const totalCount = count || 0;

    return NextResponse.json({
      links: filtered,
      total: totalCount,
      page,
      limit,
      totalPages: Math.ceil(totalCount / limit),
    });
  } catch (err) {
    console.error("Unexpected error in /api/v1/me/links:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
