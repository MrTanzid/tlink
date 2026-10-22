import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminRequest } from "@/lib/auth/admin-guard";
import { createAdminClient } from "@/lib/supabase/admin";
import { logAuditEvent } from "@/lib/auth/auth-utils";

const moderateLinkSchema = z.object({
  status: z.enum(["active", "disabled", "suspended"]),
  reason: z.string().min(1, "Moderation reason is required"),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const auth = await verifyAdminRequest();
    if (!auth.authorized) return auth.response;

    const body = await req.json().catch(() => null);
    const parseResult = moderateLinkSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.errors[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const { status, reason } = parseResult.data;
    const adminDb = createAdminClient();

    const { data: link, error: fetchError } = await adminDb
      .from("links")
      .select("id, short_code, status, destination_url")
      .eq("id", params.id)
      .single();

    if (fetchError || !link) {
      return NextResponse.json({ error: "Link not found." }, { status: 404 });
    }

    const { data: updated, error: updateError } = await adminDb
      .from("links")
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", params.id)
      .select()
      .single();

    if (updateError || !updated) {
      return NextResponse.json({ error: "Failed to update link status." }, { status: 500 });
    }

    // Record audit event
    await logAuditEvent({
      actorUserId: auth.user.id,
      action: status === "suspended" ? "LINK_SUSPENDED" : "LINK_REACTIVATED",
      entityType: "link",
      entityId: params.id,
      metadata: {
        shortCode: link.short_code,
        destinationUrl: link.destination_url,
        previousStatus: link.status,
        newStatus: status,
        moderationReason: reason,
      },
    });

    return NextResponse.json({
      message: `Link ${link.short_code} status set to ${status}.`,
      link: updated,
    });
  } catch (err) {
    console.error("Link moderation error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

