interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number; // Unix timestamp in seconds when the window resets
}

// In-memory sliding window bucket store for local development or fallback
interface BucketRecord {
  count: number;
  resetAt: number;
}

const memoryStore = new Map<string, BucketRecord>();

// Clean up expired buckets periodically
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, record] of Array.from(memoryStore.entries())) {
      if (record.resetAt <= now) {
        memoryStore.delete(key);
      }
    }
  }, 60_000);
}

/**
 * Perform rate-limiting with Upstash Redis or In-Memory fallback.
 *
 * @param identifier Unique identifier, e.g. IP address or user ID
 * @param action Namespace action, e.g. "guest-create-link", "login"
 * @param limit Max number of requests allowed in window
 * @param windowSeconds Window length in seconds
 */
export async function checkRateLimit(
  identifier: string,
  action: string,
  limit: number = 60,
  windowSeconds: number = 60
): Promise<RateLimitResult> {
  const key = `ratelimit:${action}:${identifier}`;
  const now = Date.now();
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  // Use Upstash Redis REST if configured
  if (upstashUrl && upstashToken) {
    try {
      const response = await fetch(`${upstashUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${upstashToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["TTL", key],
        ]),
        cache: "no-store",
      });

      if (response.ok) {
        const results = await response.json();
        const currentCount = results[0]?.result as number;
        let ttl = results[1]?.result as number;

        // If key was just created, set expiration
        if (ttl === -1 || currentCount === 1) {
          await fetch(`${upstashUrl}/expire/${key}/${windowSeconds}`, {
            headers: { Authorization: `Bearer ${upstashToken}` },
          });
          ttl = windowSeconds;
        }

        const remaining = Math.max(0, limit - currentCount);
        const reset = Math.floor(now / 1000) + (ttl > 0 ? ttl : windowSeconds);

        return {
          success: currentCount <= limit,
          limit,
          remaining,
          reset,
        };
      }
    } catch (err) {
      console.warn("Upstash Redis connection failed, falling back to memory store:", err);
    }
  }

  // In-memory sliding window fallback
  const record = memoryStore.get(key);
  if (!record || record.resetAt <= now) {
    const resetAt = now + windowSeconds * 1000;
    memoryStore.set(key, { count: 1, resetAt });
    return {
      success: true,
      limit,
      remaining: limit - 1,
      reset: Math.floor(resetAt / 1000),
    };
  }

  record.count += 1;
  const remaining = Math.max(0, limit - record.count);
  const reset = Math.floor(record.resetAt / 1000);

  return {
    success: record.count <= limit,
    limit,
    remaining,
    reset,
  };
}

/**
 * Extract client IP from headers (X-Forwarded-For, X-Real-IP, etc.)
 */
export function getClientIp(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  const realIp = headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }
  return "127.0.0.1";
}
