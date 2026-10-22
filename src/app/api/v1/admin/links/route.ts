import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
import { verifyAdminRequest } from "@/lib/auth/admin-guard";
import { createAdminClient } from "@/lib/supabase/admin";
import { getAppBaseUrl } from "@/lib/utils";

export async function GET(req: NextRequest) {
  try {
    const auth = await verifyAdminRequest();
    if (!auth.authorized) return auth.response;

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("q")?.trim() || "";
    const status = searchParams.get("status") || "all";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "15", 10)));
    const offset = (page - 1) * limit;

    const adminDb = createAdminClient();

    let query = adminDb
      .from("links")
      .select("*, profiles:owner_id(display_name, id)", { count: "exact" });

    if (status !== "all") {
      query = query.eq("status", status);
    }

    if (search) {
      query = query.or(
        `title.ilike.%${search}%,short_code.ilike.%${search}%,destination_url.ilike.%${search}%`
      );
    }

    query = query.order("created_at", { ascending: false }).range(offset, offset + limit - 1);

    const { data: links, count, error } = await query;

    if (error) {
      console.error("Admin links query error:", error);
      return NextResponse.json({ error: "Failed to load links" }, { status: 500 });
    }

    const baseUrl = getAppBaseUrl();
    const formatted = (links || []).map((l) => ({
      id: l.id,
      shortCode: l.short_code,
      shortUrl: `${baseUrl}/${l.short_code}`,
      destinationUrl: l.destination_url,
      title: l.title,
      status: l.status,
      clickCount: l.click_count || 0,
      createdAt: l.created_at,
      ownerId: l.owner_id,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ownerName: (l.profiles as any)?.display_name || (l.owner_id ? "Registered User" : "Guest"),
    }));

    return NextResponse.json({
      links: formatted,
      total: count || 0,
      page,
      limit,
      totalPages: Math.ceil((count || 0) / limit),
    });
  } catch (err) {
    console.error("Admin links error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
