import { NextRequest, NextResponse } from "next/server";
import { getSessionUser, logAuditEvent } from "@/lib/auth/auth-utils";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const adminDb = createAdminClient();
    const { data: key, error } = await adminDb
      .from("api_keys")
      .update({ revoked_at: new Date().toISOString() })
      .eq("id", params.id)
      .eq("owner_id", session.user.id)
      .select("id, name, key_prefix")
      .single();

    if (error || !key) {
      return NextResponse.json({ error: "Failed to revoke API key" }, { status: 500 });
    }

    await logAuditEvent({
      actorUserId: session.user.id,
      action: "API_KEY_REVOKED",
      entityType: "api_key",
      entityId: key.id,
      metadata: { name: key.name, keyPrefix: key.key_prefix },
    });

    return NextResponse.json({ success: true, message: "API key revoked." });
  } catch (err) {
    console.error("API key revocation error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
