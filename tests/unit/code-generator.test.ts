import { describe, it, expect } from "vitest";
import {
  generateShortCode,
  validateCustomSlug,
  isReservedSlug,
} from "@/lib/urls/code-generator";

describe("Short Code Generation & Slug Validation", () => {
  it("generates 7-character URL-safe random codes", () => {
    const code = generateShortCode(7);
    expect(code).toHaveLength(7);
    expect(code).toMatch(/^[a-zA-Z0-9]+$/);
  });

  it("produces unique random codes across successive invocations", () => {
    const set = new Set<string>();
    for (let i = 0; i < 50; i++) {
      set.add(generateShortCode(7));
    }
    expect(set.size).toBe(50);
  });

  it("identifies reserved system routes", () => {
    expect(isReservedSlug("admin")).toBe(true);
    expect(isReservedSlug("dashboard")).toBe(true);
    expect(isReservedSlug("api")).toBe(true);
    expect(isReservedSlug("login")).toBe(true);
    expect(isReservedSlug("ADMIN")).toBe(true);
    expect(isReservedSlug("portfolio")).toBe(false);
  });

  it("validates legitimate custom slugs", () => {
    const res = validateCustomSlug("my-custom-slug_2026");
    expect(res.isValid).toBe(true);
    expect(res.normalizedSlug).toBe("my-custom-slug_2026");
  });

  it("rejects custom slugs that are too short (< 3 chars)", () => {
    const res = validateCustomSlug("ab");
    expect(res.isValid).toBe(false);
    expect(res.error).toMatch(/at least 3 characters/i);
  });

  it("rejects custom slugs that are too long (> 64 chars)", () => {
    const res = validateCustomSlug("a".repeat(65));
    expect(res.isValid).toBe(false);
    expect(res.error).toMatch(/64 characters/i);
  });

  it("rejects disallowed characters like spaces, slashes, and symbols", () => {
    const res1 = validateCustomSlug("my slug");
    expect(res1.isValid).toBe(false);

    const res2 = validateCustomSlug("link/sub");
    expect(res2.isValid).toBe(false);

    const res3 = validateCustomSlug("link@promo");
    expect(res3.isValid).toBe(false);
  });

  it("rejects reserved system route words as custom slugs", () => {
    const res = validateCustomSlug("dashboard");
    expect(res.isValid).toBe(false);
    expect(res.error).toMatch(/reserved/i);
  });
});

