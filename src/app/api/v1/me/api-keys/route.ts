import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { getSessionUser, logAuditEvent } from "@/lib/auth/auth-utils";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const createApiKeySchema = z.object({
  name: z.string().min(1, "Key name is required").max(60),
});

export async function GET(_req: NextRequest) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const adminDb = createAdminClient();
    const { data: keys, error } = await adminDb
      .from("api_keys")
      .select("id, name, key_prefix, last_used_at, revoked_at, created_at")
      .eq("owner_id", session.user.id)
      .is("revoked_at", null)
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: "Failed to fetch API keys" }, { status: 500 });
    }

    return NextResponse.json({ apiKeys: keys || [] });
  } catch (err) {
    console.error("API keys GET error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => null);
    const parseResult = createApiKeySchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.errors[0]?.message || "Invalid key name." },
        { status: 400 }
      );
    }

    const { name } = parseResult.data;

    // Generate random 32-byte secret key with prefix
    const secretRandom = crypto.randomBytes(24).toString("base64url");
    const rawApiKey = `ttl_live_${secretRandom}`;
    const keyPrefix = rawApiKey.slice(0, 14); // e.g. ttl_live_Abc12
    const keyHash = crypto.createHash("sha256").update(rawApiKey).digest("hex");

    const adminDb = createAdminClient();
    const { data: newKey, error } = await adminDb
      .from("api_keys")
      .insert({
        owner_id: session.user.id,
        name: name.trim(),
        key_prefix: keyPrefix,
        key_hash: keyHash,
      })
      .select("id, name, key_prefix, created_at")
      .single();

    if (error || !newKey) {
      console.error("API key creation error:", error);
      return NextResponse.json({ error: "Failed to create API key." }, { status: 500 });
    }

    await logAuditEvent({
      actorUserId: session.user.id,
      action: "API_KEY_CREATED",
      entityType: "api_key",
      entityId: newKey.id,
      metadata: { name: newKey.name, keyPrefix },
    });

    // Return the secret key ONLY once upon creation
    return NextResponse.json(
      {
        apiKey: {
          id: newKey.id,
          name: newKey.name,
          keyPrefix: newKey.key_prefix,
          createdAt: newKey.created_at,
          secretKey: rawApiKey, // ONLY RETURNED ONCE!
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("API keys POST error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
