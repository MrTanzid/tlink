import { describe, it, expect } from "vitest";
import { checkRateLimit } from "@/lib/rate-limit/rate-limiter";

describe("Rate Limiting Mechanism", () => {
  it("allows requests below the limit", async () => {
    const id = "test-user-allow";
    const result1 = await checkRateLimit(id, "test-action", 5, 60);
    expect(result1.success).toBe(true);
    expect(result1.remaining).toBe(4);

    const result2 = await checkRateLimit(id, "test-action", 5, 60);
    expect(result2.success).toBe(true);
    expect(result2.remaining).toBe(3);
  });

  it("blocks requests once capacity is exceeded", async () => {
    const id = "test-user-block";
    const limit = 3;

    for (let i = 0; i < limit; i++) {
      const res = await checkRateLimit(id, "burst-action", limit, 60);
      expect(res.success).toBe(true);
    }

    // 4th request must be rejected
    const blockedRes = await checkRateLimit(id, "burst-action", limit, 60);
    expect(blockedRes.success).toBe(false);
    expect(blockedRes.remaining).toBe(0);
  });
});

