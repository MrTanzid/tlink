import { NextRequest, NextResponse } from "next/server";
import { getSessionUser, logAuditEvent } from "@/lib/auth/auth-utils";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const adminDb = createAdminClient();

    // Verify ownership
    const { data: link } = await adminDb
      .from("links")
      .select("id, owner_id")
      .eq("id", params.id)
      .eq("owner_id", session.user.id)
      .single();

    if (!link) {
      return NextResponse.json({ error: "Link not found or forbidden" }, { status: 404 });
    }

    const { data: history, error } = await adminDb
      .from("link_history")
      .select("*")
      .eq("link_id", params.id)
      .order("changed_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: "Failed to fetch history" }, { status: 500 });
    }

    return NextResponse.json({ history: history || [] });
  } catch (err) {
    console.error("History GET error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => null);
    const historyId = body?.historyId;

    if (!historyId) {
      return NextResponse.json({ error: "historyId is required." }, { status: 400 });
    }

    const adminDb = createAdminClient();

    // Verify ownership of the link
    const { data: currentLink } = await adminDb
      .from("links")
      .select("id, short_code, destination_url, title, owner_id")
      .eq("id", params.id)
      .eq("owner_id", session.user.id)
      .single();

    if (!currentLink) {
      return NextResponse.json({ error: "Link not found or unauthorized" }, { status: 404 });
    }

    // Fetch the target history record
    const { data: historyRecord } = await adminDb
      .from("link_history")
      .select("*")
      .eq("id", historyId)
      .eq("link_id", params.id)
      .single();

    if (!historyRecord) {
      return NextResponse.json({ error: "History snapshot not found." }, { status: 404 });
    }

    // 1. Save current state into history before restoring
    await adminDb.from("link_history").insert({
      link_id: currentLink.id,
      destination_url: currentLink.destination_url,
      title: currentLink.title,
      changed_at: new Date().toISOString(),
      changed_by: session.user.id,
    });

    // 2. Restore previous destination URL on link
    const { data: updatedLink, error: updateError } = await adminDb
      .from("links")
      .update({
        destination_url: historyRecord.destination_url,
        updated_at: new Date().toISOString(),
      })
      .eq("id", params.id)
      .select()
      .single();

    if (updateError || !updatedLink) {
      return NextResponse.json({ error: "Failed to restore version." }, { status: 500 });
    }

    await logAuditEvent({
      actorUserId: session.user.id,
      action: "LINK_VERSION_RESTORED",
      entityType: "link",
      entityId: params.id,
      metadata: {
        shortCode: currentLink.short_code,
        restoredDestinationUrl: historyRecord.destination_url,
      },
    });

    return NextResponse.json({
      message: `Restored previous destination URL: ${historyRecord.destination_url}`,
      link: updatedLink,
    });
  } catch (err) {
    console.error("History restore error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
