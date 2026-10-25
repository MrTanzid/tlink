import { getSessionUser, logAuditEvent } from "./auth-utils";
import { NextResponse } from "next/server";
import { Profile } from "@/types/database";
import { isAuthorizedSuperAdmin } from "./admin-constants";

export type AdminVerificationResult =
  | { authorized: false; response: NextResponse; user?: undefined; profile?: undefined }
  | {
      authorized: true;
      user: { id: string; email?: string };
      profile: Profile | null;
      response?: undefined;
    };

export async function verifyAdminRequest(): Promise<AdminVerificationResult> {
  const session = await getSessionUser({ requireProfile: true });
  if (!session.user) {
    return {
      authorized: false,
      response: NextResponse.json({ error: "Authentication required." }, { status: 401 }),
    };
  }

  const isSuperAdmin = isAuthorizedSuperAdmin(session.user.email, session.user.id);

  if (!session.isAdmin || !isSuperAdmin) {
    // Log unauthorized administrator intrusion attempt
    await logAuditEvent({
      actorUserId: session.user.id,
      action: "UNAUTHORIZED_ADMIN_ACCESS_BLOCKED",
      entityType: "security_alert",
      entityId: session.user.id,
      metadata: { email: session.user.email },
    }).catch(() => null);

    return {
      authorized: false,
      response: NextResponse.json(
        { error: "Forbidden: Administrator privileges required." },
        { status: 403 }
      ),
    };
  }

  return {
    authorized: true,
    user: session.user,
    profile: session.profile,
  };
}
