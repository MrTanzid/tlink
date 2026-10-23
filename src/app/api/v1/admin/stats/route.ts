import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/auth/admin-guard";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export async function GET(_req: NextRequest) {
  try {
    const auth = await verifyAdminRequest();
    if (!auth.authorized) return auth.response;

    const adminDb = createAdminClient();
    const now = new Date();
    const past24h = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();

    // 1. Total users
    const { count: totalUsers } = await adminDb
      .from("profiles")
      .select("*", { count: "exact", head: true });

    // 2. Total links
    const { count: totalLinks } = await adminDb
      .from("links")
      .select("*", { count: "exact", head: true });

    // 3. Links created in last 24h
    const { count: linksLast24h } = await adminDb
      .from("links")
      .select("*", { count: "exact", head: true })
      .gte("created_at", past24h);

    // 4. Suspended links
    const { count: suspendedLinks } = await adminDb
      .from("links")
      .select("*", { count: "exact", head: true })
      .eq("status", "suspended");

    // 5. Total click events
    const { count: totalClicks } = await adminDb
      .from("click_events")
      .select("*", { count: "exact", head: true });

    // 6. Pending abuse reports
    const { count: pendingReports } = await adminDb
      .from("abuse_reports")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending");

    // 7. Recent audit / security events
    const { data: recentAuditEvents } = await adminDb
      .from("audit_events")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(6);

    return NextResponse.json({
      totalUsers: totalUsers || 0,
      totalLinks: totalLinks || 0,
      linksLast24h: linksLast24h || 0,
      suspendedLinks: suspendedLinks || 0,
      totalClicks: totalClicks || 0,
      pendingReports: pendingReports || 0,
      recentAuditEvents: recentAuditEvents || [],
    });
  } catch (err) {
    console.error("Admin stats error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
