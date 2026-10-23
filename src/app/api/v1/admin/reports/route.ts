import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/auth/admin-guard";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const auth = await verifyAdminRequest();
    if (!auth.authorized) return auth.response;

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status") || "all";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "15", 10)));
    const offset = (page - 1) * limit;

    const adminDb = createAdminClient();

    let query = adminDb
      .from("abuse_reports")
      .select("*, links(id, short_code, destination_url, status)", { count: "exact" });

    if (status !== "all") {
      query = query.eq("status", status);
    }

    query = query.order("created_at", { ascending: false }).range(offset, offset + limit - 1);

    const { data: reports, count, error } = await query;

    if (error) {
      console.error("Admin reports query error:", error);
      return NextResponse.json({ error: "Failed to load abuse reports" }, { status: 500 });
    }

    return NextResponse.json({
      reports: reports || [],
      total: count || 0,
      page,
      limit,
      totalPages: Math.ceil((count || 0) / limit),
    });
  } catch (err) {
    console.error("Admin reports error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
