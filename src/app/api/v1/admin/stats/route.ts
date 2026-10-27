import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/auth/admin-guard";
import { createAdminClient } from "@/lib/supabase/admin";
import { getAppBaseUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET(_req: NextRequest) {
  try {
    const auth = await verifyAdminRequest();
    if (!auth.authorized) return auth.response;

    const adminDb = createAdminClient();
    const now = new Date();
    const past24h = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();

    const [
      authUsersRes,
      profilesCountRes,
      linksCountRes,
      links24hRes,
      suspendedLinksRes,
      clicksCountRes,
      pendingReportsRes,
      auditRes,
      recentLinksRes,
    ] = await Promise.all([
      adminDb.auth.admin.listUsers({ page: 1, perPage: 1000 }),
      adminDb.from("profiles").select("*", { count: "exact", head: true }),
      adminDb.from("links").select("*", { count: "exact", head: true }),
      adminDb.from("links").select("*", { count: "exact", head: true }).gte("created_at", past24h),
      adminDb.from("links").select("*", { count: "exact", head: true }).eq("status", "suspended"),
      adminDb.from("click_events").select("*", { count: "exact", head: true }),
      adminDb.from("abuse_reports").select("*", { count: "exact", head: true }).eq("status", "pending"),
      adminDb.from("audit_events").select("*").order("created_at", { ascending: false }).limit(6),
      adminDb.from("links").select("id, short_code, destination_url, click_count, status, created_at, owner_id").order("created_at", { ascending: false }).limit(6),
    ]);

    const authUsers = authUsersRes.data?.users || [];
    const totalUsers = Math.max(authUsers.length, profilesCountRes.count || 0);

    const baseUrl = getAppBaseUrl();
    const recentLinks = (recentLinksRes.data || []).map((l) => {
      const ownerUser = authUsers.find((u) => u.id === l.owner_id);
      return {
        id: l.id,
        shortCode: l.short_code,
        shortUrl: `${baseUrl}/${l.short_code}`,
        destinationUrl: l.destination_url,
        clickCount: Number(l.click_count || 0),
        status: l.status,
        createdAt: l.created_at,
        ownerId: l.owner_id,
        ownerName: ownerUser?.user_metadata?.full_name || ownerUser?.email?.split("@")[0] || (l.owner_id ? "Registered User" : "Guest"),
        ownerEmail: ownerUser?.email || null,
      };
    });

    const recentUsers = authUsers
      .slice()
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 5)
      .map((u) => ({
        id: u.id,
        email: u.email || "No email",
        displayName: u.user_metadata?.full_name || u.email?.split("@")[0] || "User",
        createdAt: u.created_at,
        emailConfirmed: Boolean(u.email_confirmed_at),
      }));

    return NextResponse.json({
      totalUsers,
      totalLinks: linksCountRes.count || 0,
      linksLast24h: links24hRes.count || 0,
      suspendedLinks: suspendedLinksRes.count || 0,
      totalClicks: clicksCountRes.count || 0,
      pendingReports: pendingReportsRes.count || 0,
      recentAuditEvents: auditRes.data || [],
      recentLinks,
      recentUsers,
    });
  } catch (err) {
    console.error("Admin stats error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
