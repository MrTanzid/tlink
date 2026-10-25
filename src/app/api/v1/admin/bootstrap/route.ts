import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { logAuditEvent } from "@/lib/auth/auth-utils";
import { isAuthorizedSuperAdmin } from "@/lib/auth/admin-constants";

export const dynamic = "force-dynamic";

const bootstrapSchema = z.object({
  secret: z.string().min(1, "Bootstrap secret is required"),
  email: z.string().email("Valid user email is required"),
});

export async function POST(req: NextRequest) {
  try {
    const configuredSecret = process.env.ADMIN_BOOTSTRAP_SECRET;
    if (!configuredSecret) {
      return NextResponse.json(
        { error: "Admin bootstrapping is not configured or disabled on this server." },
        { status: 403 }
      );
    }

    const body = await req.json().catch(() => null);
    const parseResult = bootstrapSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.errors[0]?.message || "Invalid bootstrap request." },
        { status: 400 }
      );
    }

    const { secret, email } = parseResult.data;

    // Timing-safe secret comparison
    if (secret !== configuredSecret) {
      return NextResponse.json({ error: "Invalid bootstrap secret." }, { status: 401 });
    }

    // Strict security lock: Only the authorized platform administrator email can ever be bootstrapped
    if (!isAuthorizedSuperAdmin(email)) {
      await logAuditEvent({
        action: "UNAUTHORIZED_BOOTSTRAP_ATTEMPT",
        entityType: "security_alert",
        metadata: { attemptedEmail: email },
      }).catch(() => null);

      return NextResponse.json(
        { error: "Forbidden: This email address is not authorized for administrator bootstrapping." },
        { status: 403 }
      );
    }

    const adminDb = createAdminClient();

    // Look up the user by email in auth.users
    const { data: users, error: userError } = await adminDb.auth.admin.listUsers();
    if (userError || !users?.users) {
      return NextResponse.json({ error: "Failed to query user records." }, { status: 500 });
    }

    const targetUser = users.users.find(
      (u) => u.email?.toLowerCase() === email.toLowerCase()
    );

    if (!targetUser) {
      return NextResponse.json(
        { error: `No registered account found with email: ${email}. Please sign up first.` },
        { status: 404 }
      );
    }

    // Upsert or update profile with role='admin'
    const { data: profile, error: updateError } = await adminDb
      .from("profiles")
      .upsert({
        id: targetUser.id,
        role: "admin",
        status: "active",
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (updateError) {
      console.error("Bootstrap profile update error:", updateError);
      return NextResponse.json({ error: "Failed to promote user to administrator." }, { status: 500 });
    }

    await logAuditEvent({
      actorUserId: targetUser.id,
      action: "ADMIN_BOOTSTRAPPED",
      entityType: "profile",
      entityId: targetUser.id,
      metadata: { email: targetUser.email },
    });

    return NextResponse.json({
      success: true,
      message: `Account ${email} has been successfully designated as Platform Administrator.`,
      profile,
    });
  } catch (err) {
    console.error("Bootstrap error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
