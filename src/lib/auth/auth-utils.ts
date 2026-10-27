import { createServerSupabaseClient } from "../supabase/server";
import { createAdminClient } from "../supabase/admin";
import { Profile } from "@/types/database";
import { isAuthorizedSuperAdmin } from "./admin-constants";

export interface CurrentUserSession {
  user: {
    id: string;
    email?: string;
  } | null;
  profile: Profile | null;
  isAdmin: boolean;
}

/**
 * Get the currently authenticated user and verified profile on server.
 */
export async function getSessionUser(options?: { requireProfile?: boolean }): Promise<CurrentUserSession> {
  try {
    const supabase = createServerSupabaseClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return { user: null, profile: null, isAdmin: false };
    }

    if (!options?.requireProfile) {
      return {
        user: {
          id: user.id,
          email: user.email,
        },
        profile: null,
        isAdmin: false,
      };
    }

    // Fetch verified profile from database
    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    const isSuperAdmin = isAuthorizedSuperAdmin(user.email, user.id);
    let profileData = profile as Profile | null;

    // Guarantee that authorized superadmin profile is automatically synchronized as active admin
    if (isSuperAdmin && (!profileData || profileData.role !== "admin" || profileData.status !== "active")) {
      try {
        const adminClient = createAdminClient();
        const { data: synced } = await adminClient
          .from("profiles")
          .upsert({
            id: user.id,
            display_name: profileData?.display_name || user.email?.split("@")[0] || "Administrator",
            role: "admin",
            status: "active",
            updated_at: new Date().toISOString(),
          })
          .select()
          .single();
        if (synced) {
          profileData = synced as Profile;
        }
      } catch (err) {
        console.error("Auto-sync super admin profile error:", err);
      }
    }

    const isAdmin = Boolean(
      isSuperAdmin ||
      (profileData?.role === "admin" && profileData?.status === "active")
    );

    return {
      user: {
        id: user.id,
        email: user.email,
      },
      profile: profileData,
      isAdmin,
    };
  } catch (err) {
    console.error("Error retrieving user session:", err);
    return { user: null, profile: null, isAdmin: false };
  }
}

/**
 * Log an administrative or security audit event.
 */
export async function logAuditEvent(params: {
  actorUserId?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  metadata?: Record<string, unknown>;
}) {
  try {
    const adminClient = createAdminClient();
    await adminClient.from("audit_events").insert({
      actor_user_id: params.actorUserId || null,
      action: params.action,
      entity_type: params.entityType,
      entity_id: params.entityId || null,
      metadata: params.metadata || {},
    });
  } catch (err) {
    console.error("Failed to log audit event:", err);
  }
}

