import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/auth/admin-guard";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export interface AdminUserListItem {
  id: string;
  email: string | null;
  displayName: string;
  avatarUrl: string | null;
  role: "admin" | "user";
  status: "active" | "suspended";
  emailConfirmed: boolean;
  createdAt: string;
  lastSignInAt: string | null;
  linkCount: number;
  totalClicks: number;
}

export async function GET(req: NextRequest) {
  try {
    const auth = await verifyAdminRequest();
    if (!auth.authorized) return auth.response;

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("q")?.trim().toLowerCase() || "";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "20", 10)));
    const offset = (page - 1) * limit;

    const adminDb = createAdminClient();

    // 1. Fetch Supabase Auth users, profiles, and link statistics in parallel
    const [authRes, profilesRes, linksRes] = await Promise.all([
      adminDb.auth.admin.listUsers({ page: 1, perPage: 1000 }),
      adminDb.from("profiles").select("*"),
      adminDb.from("links").select("id, owner_id, click_count"),
    ]);

    const authUsers = authRes.data?.users || [];
    const profiles = (profilesRes.data || []) as Array<{
      id: string;
      display_name: string | null;
      avatar_url: string | null;
      role: "admin" | "user";
      status: "active" | "suspended";
      created_at: string;
    }>;
    const links = (linksRes.data || []) as Array<{
      id: string;
      owner_id: string | null;
      click_count: number | null;
    }>;

    // Index profiles by user ID
    const profileMap = new Map<string, (typeof profiles)[0]>();
    for (const p of profiles) {
      profileMap.set(p.id, p);
    }

    // Compute link counts and click aggregates per user
    const linkStatsMap = new Map<string, { count: number; clicks: number }>();
    for (const l of links) {
      if (!l.owner_id) continue;
      const cur = linkStatsMap.get(l.owner_id) || { count: 0, clicks: 0 };
      cur.count += 1;
      cur.clicks += Number(l.click_count || 0);
      linkStatsMap.set(l.owner_id, cur);
    }

    // Merge auth users with profile information
    const userMap = new Map<string, AdminUserListItem>();

    for (const u of authUsers) {
      const prof = profileMap.get(u.id);
      const stats = linkStatsMap.get(u.id) || { count: 0, clicks: 0 };
      const fallbackName =
        (u.user_metadata?.full_name as string) ||
        (u.user_metadata?.name as string) ||
        (u.email ? u.email.split("@")[0] : "User");

      userMap.set(u.id, {
        id: u.id,
        email: u.email || null,
        displayName: prof?.display_name || fallbackName,
        avatarUrl: prof?.avatar_url || (u.user_metadata?.avatar_url as string) || null,
        role: (prof?.role === "admin" ? "admin" : "user") as "admin" | "user",
        status: (prof?.status === "suspended" ? "suspended" : "active") as "active" | "suspended",
        emailConfirmed: Boolean(u.email_confirmed_at),
        createdAt: u.created_at,
        lastSignInAt: u.last_sign_in_at || null,
        linkCount: stats.count,
        totalClicks: stats.clicks,
      });
    }

    // Handle any profile records that might not be in auth.users list
    for (const p of profiles) {
      if (!userMap.has(p.id)) {
        const stats = linkStatsMap.get(p.id) || { count: 0, clicks: 0 };
        userMap.set(p.id, {
          id: p.id,
          email: null,
          displayName: p.display_name || "User",
          avatarUrl: p.avatar_url || null,
          role: p.role || "user",
          status: p.status || "active",
          emailConfirmed: false,
          createdAt: p.created_at,
          lastSignInAt: null,
          linkCount: stats.count,
          totalClicks: stats.clicks,
        });
      }
    }

    let allUsers = Array.from(userMap.values());

    // Apply search filter across display name, email, and user ID
    if (search) {
      allUsers = allUsers.filter((u) => {
        const emailMatch = u.email ? u.email.toLowerCase().includes(search) : false;
        const nameMatch = u.displayName.toLowerCase().includes(search);
        const idMatch = u.id.toLowerCase().includes(search);
        return emailMatch || nameMatch || idMatch;
      });
    }

    // Order by registration timestamp descending (newest signups first)
    allUsers.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const total = allUsers.length;
    const paginated = allUsers.slice(offset, offset + limit);

    return NextResponse.json({
      users: paginated,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    console.error("Admin users GET error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
