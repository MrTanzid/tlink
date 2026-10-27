import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/auth/admin-guard";
import { createAdminClient } from "@/lib/supabase/admin";
import { getAppBaseUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export interface AdminLinkItem {
  id: string;
  shortCode: string;
  shortUrl: string;
  destinationUrl: string;
  title: string | null;
  status: string;
  clickCount: number;
  createdAt: string;
  ownerId: string | null;
  ownerName: string;
  ownerEmail: string | null;
  isGuest: boolean;
}

export async function GET(req: NextRequest) {
  try {
    const auth = await verifyAdminRequest();
    if (!auth.authorized) return auth.response;

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("q")?.trim() || "";
    const status = searchParams.get("status") || "all";
    const ownerId = searchParams.get("ownerId")?.trim();
    const scope = searchParams.get("scope") || "all";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "25", 10)));
    const offset = (page - 1) * limit;

    const adminDb = createAdminClient();

    let query = adminDb.from("links").select("*", { count: "exact" });

    if (status !== "all") {
      query = query.eq("status", status);
    }

    if (ownerId) {
      query = query.eq("owner_id", ownerId);
    } else if (scope === "guests") {
      query = query.is("owner_id", null);
    } else if (scope === "users") {
      query = query.not("owner_id", "is", null);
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

    // Collect unique owner IDs to batch fetch owner details
    const ownerIds = Array.from(
      new Set((links || []).map((l) => l.owner_id).filter(Boolean) as string[])
    );

    const userMetadataMap = new Map<string, { name: string; email: string | null }>();

    if (ownerIds.length > 0) {
      const [authRes, profilesRes] = await Promise.all([
        adminDb.auth.admin.listUsers({ perPage: 1000 }),
        adminDb.from("profiles").select("id, display_name").in("id", ownerIds),
      ]);

      for (const u of authRes.data?.users || []) {
        if (ownerIds.includes(u.id)) {
          const fallbackName =
            (u.user_metadata?.full_name as string) ||
            (u.user_metadata?.name as string) ||
            (u.email ? u.email.split("@")[0] : "User");
          userMetadataMap.set(u.id, {
            name: fallbackName,
            email: u.email || null,
          });
        }
      }

      for (const p of profilesRes.data || []) {
        const cur = userMetadataMap.get(p.id);
        if (p.display_name) {
          userMetadataMap.set(p.id, {
            name: p.display_name,
            email: cur?.email || null,
          });
        }
      }
    }

    const baseUrl = getAppBaseUrl();
    const formatted: AdminLinkItem[] = (links || []).map((l) => {
      const isGuest = !l.owner_id;
      const ownerInfo = l.owner_id ? userMetadataMap.get(l.owner_id) : null;
      return {
        id: l.id,
        shortCode: l.short_code,
        shortUrl: `${baseUrl}/${l.short_code}`,
        destinationUrl: l.destination_url,
        title: l.title || null,
        status: l.status,
        clickCount: Number(l.click_count || 0),
        createdAt: l.created_at,
        ownerId: l.owner_id || null,
        ownerName: isGuest ? "Guest (Anonymous)" : ownerInfo?.name || "Registered User",
        ownerEmail: ownerInfo?.email || null,
        isGuest,
      };
    });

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
