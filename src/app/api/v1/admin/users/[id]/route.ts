import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminRequest } from "@/lib/auth/admin-guard";
import { createAdminClient } from "@/lib/supabase/admin";
import { logAuditEvent } from "@/lib/auth/auth-utils";

const updateUserStatusSchema = z.object({
  status: z.enum(["active", "suspended"]),
  reason: z.string().optional(),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const auth = await verifyAdminRequest();
    if (!auth.authorized) return auth.response;

    // Prevent admin from accidentally suspending themselves
    if (params.id === auth.user.id) {
      return NextResponse.json(
        { error: "Cannot modify the status of your own administrator account." },
        { status: 400 }
      );
    }

    const body = await req.json().catch(() => null);
    const parseResult = updateUserStatusSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.errors[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const { status, reason } = parseResult.data;
    const adminDb = createAdminClient();

    const { data: updated, error } = await adminDb
      .from("profiles")
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", params.id)
      .select()
      .single();

    if (error || !updated) {
      return NextResponse.json({ error: "Failed to update user status." }, { status: 500 });
    }

    await logAuditEvent({
      actorUserId: auth.user.id,
      action: status === "suspended" ? "USER_SUSPENDED" : "USER_REINSTATED",
      entityType: "profile",
      entityId: params.id,
      metadata: { reason },
    });

    return NextResponse.json({
      message: `User status updated to ${status}.`,
      user: updated,
    });
  } catch (err) {
    console.error("Admin user status error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

