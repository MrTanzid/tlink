import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/auth-utils";
import { createAdminClient } from "@/lib/supabase/admin";
import { checkLinkHealth } from "@/lib/urls/autopilot";

export const dynamic = "force-dynamic";

export async function POST(
  _req: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const adminDb = createAdminClient();
    const { data: link, error } = await adminDb
      .from("links")
      .select("id, short_code, destination_url, owner_id")
      .eq("short_code", params.code)
      .single();

    if (error || !link) {
      return NextResponse.json({ error: "Link not found" }, { status: 404 });
    }

    if (link.owner_id !== session.user.id && !session.isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const health = await checkLinkHealth(link.id, link.destination_url);
    return NextResponse.json(health);
  } catch (err) {
    console.error("Health check error:", err);
    return NextResponse.json({ error: "Failed to perform health check." }, { status: 500 });
  }
}
