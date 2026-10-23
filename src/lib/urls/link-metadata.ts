import { createAdminClient } from "@/lib/supabase/admin";

export interface LinkAdvancedMeta {
  iosUrl?: string | null;
  androidUrl?: string | null;
  geoTargets?: Record<string, string> | null;
  ogTitle?: string | null;
  ogDescription?: string | null;
  ogImage?: string | null;
  webhookUrl?: string | null;
}

// Global process-wide memory store for dev
declare global {
  // eslint-disable-next-line no-var
  var _tlink_meta: Map<string, LinkAdvancedMeta> | undefined;
}

const metaStore = globalThis._tlink_meta || new Map<string, LinkAdvancedMeta>();
globalThis._tlink_meta = metaStore;

/**
 * Save advanced metadata (OS routing, Geo-targets, OpenGraph, Webhooks)
 */
export async function saveLinkAdvancedMeta(
  linkId: string,
  shortCode: string,
  meta: LinkAdvancedMeta
) {
  const codeKey = shortCode.trim().toLowerCase();
  metaStore.set(codeKey, meta);

  // Upstash Redis storage if configured
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (upstashUrl && upstashToken) {
    try {
      await fetch(`${upstashUrl}/set/link-meta:${codeKey}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${upstashToken}` },
        body: JSON.stringify(meta),
      });
    } catch (e) {
      console.warn("Failed caching meta in Upstash Redis:", e);
    }
  }

  // Attempt database table persistence (if migration 002 is applied)
  const adminDb = createAdminClient();
  const updatePayload: Record<string, unknown> = {};
  if (meta.iosUrl !== undefined) updatePayload.ios_url = meta.iosUrl || null;
  if (meta.androidUrl !== undefined) updatePayload.android_url = meta.androidUrl || null;
  if (meta.geoTargets !== undefined) updatePayload.geo_targets = meta.geoTargets || {};
  if (meta.ogTitle !== undefined) updatePayload.og_title = meta.ogTitle || null;
  if (meta.ogDescription !== undefined) updatePayload.og_description = meta.ogDescription || null;
  if (meta.ogImage !== undefined) updatePayload.og_image = meta.ogImage || null;
  if (meta.webhookUrl !== undefined) updatePayload.webhook_url = meta.webhookUrl || null;

  try {
    await adminDb.from("links").update(updatePayload).eq("id", linkId);
  } catch {
    // Column might not exist yet if migration 002 is pending
  }
}

/**
 * Fetch advanced metadata for a link
 */
export async function getLinkAdvancedMeta(
  linkId: string,
  shortCode: string
): Promise<LinkAdvancedMeta> {
  const codeKey = shortCode.trim().toLowerCase();

  // 1. Process memory cache
  const inMemory = metaStore.get(codeKey);
  if (inMemory && (inMemory.iosUrl || inMemory.ogTitle || inMemory.webhookUrl || inMemory.geoTargets)) {
    return inMemory;
  }

  // 2. Upstash Redis cache
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (upstashUrl && upstashToken) {
    try {
      const res = await fetch(`${upstashUrl}/get/link-meta:${codeKey}`, {
        headers: { Authorization: `Bearer ${upstashToken}` },
      });
      if (res.ok) {
        const json = await res.json();
        if (json.result) {
          const parsed = typeof json.result === "string" ? JSON.parse(json.result) : json.result;
          metaStore.set(codeKey, parsed);
          return parsed;
        }
      }
    } catch {
      // Redis fallback
    }
  }

  // 3. Database query
  try {
    const adminDb = createAdminClient();
    const { data, error } = await adminDb
      .from("links")
      .select("ios_url, android_url, geo_targets, og_title, og_description, og_image, webhook_url")
      .eq("id", linkId)
      .single();

    if (!error && data) {
      const meta = {
        iosUrl: data.ios_url || null,
        androidUrl: data.android_url || null,
        geoTargets: data.geo_targets || null,
        ogTitle: data.og_title || null,
        ogDescription: data.og_description || null,
        ogImage: data.og_image || null,
        webhookUrl: data.webhook_url || null,
      };
      metaStore.set(codeKey, meta);
      return meta;
    }
  } catch {
    // Database query failed
  }

  return inMemory || {};
}

