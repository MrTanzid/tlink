import { describe, it, expect } from "vitest";
import { performSafetyCheck } from "@/lib/urls/safety-checker";

describe("Link Safety & Threat Checker", () => {
  it("marks a clean standard URL as safe with Low Risk", async () => {
    const result = await performSafetyCheck("https://example.com/clean/page", { skipLivePing: true });
    expect(result.isSafe).toBe(true);
    expect(result.riskLevel).toBe("Low Risk");
    expect(result.hasSsl).toBe(true);
  });

  it("detects suspicious phishing patterns in destination URLs", async () => {
    const result = await performSafetyCheck("http://paypal-security-update.login-verify.example.com/account", { skipLivePing: true });
    expect(result.isSafe).toBe(false);
    expect(result.hasSsl).toBe(false);
    expect(result.threatFlags.some((f) => f.flag.includes("Phishing") || f.flag.includes("Unencrypted"))).toBe(true);
  });

  it("flags IP address literals in hostnames as suspicious", async () => {
    const result = await performSafetyCheck("http://192.168.1.1/admin/login", { skipLivePing: true });
    expect(result.threatFlags.some((f) => f.flag.includes("Bare IP"))).toBe(true);
    expect(result.isSafe).toBe(false);
  });

  it("identifies high-risk TLDs (.xyz, .top, .buzz, etc.)", async () => {
    const result = await performSafetyCheck("https://cheap-deals.buzz", { skipLivePing: true });
    expect(result.threatFlags.some((f) => f.flag.includes("High-Risk TLD"))).toBe(true);
  });

  it("flags unencrypted HTTP protocol", async () => {
    const result = await performSafetyCheck("http://example.com", { skipLivePing: true });
    expect(result.hasSsl).toBe(false);
    expect(result.threatFlags.some((f) => f.flag.includes("Unencrypted Protocol"))).toBe(true);
  });
});
