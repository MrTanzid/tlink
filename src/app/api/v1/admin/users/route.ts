import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
import { verifyAdminRequest } from "@/lib/auth/admin-guard";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(req: NextRequest) {
  try {
    const auth = await verifyAdminRequest();
    if (!auth.authorized) return auth.response;

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("q")?.trim() || "";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "15", 10)));
    const offset = (page - 1) * limit;

    const adminDb = createAdminClient();

    let query = adminDb.from("profiles").select("*", { count: "exact" });

    if (search) {
      query = query.ilike("display_name", `%${search}%`);
    }

    query = query.order("created_at", { ascending: false }).range(offset, offset + limit - 1);

    const { data: profiles, count, error } = await query;

    if (error) {
      return NextResponse.json({ error: "Failed to load users" }, { status: 500 });
    }

    return NextResponse.json({
      users: profiles || [],
      total: count || 0,
      page,
      limit,
      totalPages: Math.ceil((count || 0) / limit),
    });
  } catch (err) {
    console.error("Admin users GET error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
