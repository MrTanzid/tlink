import { createAdminClient } from "../supabase/admin";

export interface AutopilotPingResult {
  linkId: string;
  destinationUrl: string;
  statusCode: number | null;
  responseTimeMs: number | null;
  isHealthy: boolean;
  errorMessage: string | null;
}

/**
 * Perform health inspection on a link's destination URL
 */
export async function checkLinkHealth(linkId: string, destinationUrl: string): Promise<AutopilotPingResult> {
  const adminDb = createAdminClient();
  let statusCode: number | null = null;
  let responseTimeMs: number | null = null;
  let isHealthy = false;
  let errorMessage: string | null = null;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000); // 7s timeout
    const start = Date.now();

    const res = await fetch(destinationUrl, {
      method: "HEAD",
      signal: controller.signal,
      headers: {
        "User-Agent": "TTechLink-Autopilot/1.0 (+https://tlink.app/autopilot)",
      },
    });

    clearTimeout(timeout);
    responseTimeMs = Date.now() - start;
    statusCode = res.status;

    // Healthy if HTTP 2xx or 3xx
    isHealthy = statusCode >= 200 && statusCode < 400;

    if (!isHealthy) {
      if (statusCode === 404 || statusCode === 410) {
        errorMessage = `Page Not Found (HTTP ${statusCode})`;
      } else if (statusCode >= 500) {
        errorMessage = `Destination Server Outage (HTTP ${statusCode})`;
      } else {
        errorMessage = `HTTP Error ${statusCode}`;
      }
    }
  } catch (err: unknown) {
    isHealthy = false;
    errorMessage = err instanceof Error ? err.message : "Connection failed or timed out";
  }

  const healthStatus = isHealthy ? "healthy" : "broken";

  // Persist health check event
  await adminDb.from("link_health_checks").insert({
    link_id: linkId,
    status_code: statusCode,
    response_time_ms: responseTimeMs,
    is_healthy: isHealthy,
    error_message: errorMessage,
  });

  // Update link state
  await adminDb
    .from("links")
    .update({
      last_health_status: healthStatus,
      last_health_check_at: new Date().toISOString(),
    })
    .eq("id", linkId);

  return {
    linkId,
    destinationUrl,
    statusCode,
    responseTimeMs,
    isHealthy,
    errorMessage,
  };
}
