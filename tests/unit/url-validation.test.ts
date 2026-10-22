import { describe, it, expect } from "vitest";
import { validateDestinationUrl } from "@/lib/urls/validation";

describe("URL Validation & SSRF Prevention", () => {
  it("accepts valid HTTPS URLs", () => {
    const res = validateDestinationUrl("https://example.com/blog/article-1");
    expect(res.isValid).toBe(true);
    expect(res.normalizedUrl).toBe("https://example.com/blog/article-1");
  });

  it("accepts valid HTTP URLs", () => {
    const res = validateDestinationUrl("http://my-website.org");
    expect(res.isValid).toBe(true);
    expect(res.normalizedUrl).toBe("http://my-website.org/");
  });

  it("auto-prepends https to domain inputs without protocol", () => {
    const res = validateDestinationUrl("google.com/search?q=test");
    expect(res.isValid).toBe(true);
    expect(res.normalizedUrl).toBe("https://google.com/search?q=test");
  });

  it("rejects javascript: pseudo-protocols", () => {
    const res = validateDestinationUrl("javascript:alert(1)");
    expect(res.isValid).toBe(false);
    expect(res.error).toMatch(/Only HTTP and HTTPS URLs are supported/i);
  });

  it("rejects data: URLs", () => {
    const res = validateDestinationUrl("data:text/html;base64,PHNjcmlwdD4=");
    expect(res.isValid).toBe(false);
    expect(res.error).toMatch(/Only HTTP and HTTPS URLs are supported/i);
  });

  it("rejects file: protocol", () => {
    const res = validateDestinationUrl("file:///etc/passwd");
    expect(res.isValid).toBe(false);
    expect(res.error).toMatch(/Only HTTP and HTTPS URLs are supported/i);
  });

  it("blocks localhost and loopback SSRF targets", () => {
    const res1 = validateDestinationUrl("http://localhost:8080/admin");
    expect(res1.isValid).toBe(false);
    expect(res1.error).toMatch(/private network addresses/i);

    const res2 = validateDestinationUrl("http://127.0.0.1:3000/api");
    expect(res2.isValid).toBe(false);
    expect(res2.error).toMatch(/private network addresses/i);
  });

  it("blocks private RFC 1918 subnets (10.x, 192.168.x, 172.16.x)", () => {
    const res1 = validateDestinationUrl("http://10.0.0.1/internal");
    expect(res1.isValid).toBe(false);

    const res2 = validateDestinationUrl("http://192.168.1.1/router");
    expect(res2.isValid).toBe(false);

    const res3 = validateDestinationUrl("http://172.16.0.5/api");
    expect(res3.isValid).toBe(false);
  });

  it("blocks cloud metadata service (169.254.169.254)", () => {
    const res = validateDestinationUrl("http://169.254.169.254/latest/meta-data/");
    expect(res.isValid).toBe(false);
    expect(res.error).toMatch(/metadata/i);
  });

  it("rejects empty or whitespace inputs", () => {
    const res = validateDestinationUrl("   ");
    expect(res.isValid).toBe(false);
  });

  it("rejects excessively long URLs (> 2048 chars)", () => {
    const long = "https://example.com/" + "a".repeat(2050);
    const res = validateDestinationUrl(long);
    expect(res.isValid).toBe(false);
    expect(res.error).toMatch(/maximum length/i);
  });
});

