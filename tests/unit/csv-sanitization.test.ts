import { describe, it, expect } from "vitest";
import { sanitizeCsvField, convertToCsv } from "@/lib/security/csv";

describe("CSV Formula Injection Protection (RFC 4180)", () => {
  it("prefixes cells starting with = with single quote", () => {
    const raw = "=CMD('calc')";
    const sanitized = sanitizeCsvField(raw);
    expect(sanitized).toBe("\"'=CMD('calc')\"");
  });

  it("prefixes cells starting with + with single quote", () => {
    const raw = "+123456";
    const sanitized = sanitizeCsvField(raw);
    expect(sanitized).toBe("\"'+123456\"");
  });

  it("prefixes cells starting with - with single quote", () => {
    const raw = "-5+5";
    const sanitized = sanitizeCsvField(raw);
    expect(sanitized).toBe("\"'-5+5\"");
  });

  it("prefixes cells starting with @ with single quote", () => {
    const raw = "@SUM(A1:A10)";
    const sanitized = sanitizeCsvField(raw);
    expect(sanitized).toBe("\"'@SUM(A1:A10)\"");
  });

  it("doubles existing double quotes according to RFC 4180", () => {
    const raw = 'Hello "World"';
    const sanitized = sanitizeCsvField(raw);
    expect(sanitized).toBe('"Hello ""World"""');
  });

  it("converts array of objects to safe CSV rows", () => {
    const data = [
      { title: "=DangerousFormula", clicks: 10 },
      { title: "Safe Title", clicks: 25 },
    ];
    const columns: { key: keyof (typeof data)[0]; header: string }[] = [
      { key: "title", header: "Link Title" },
      { key: "clicks", header: "Total Clicks" },
    ];

    const csv = convertToCsv(data, columns);
    expect(csv).toContain('"Link Title","Total Clicks"');
    expect(csv).toContain("\"'=DangerousFormula\",\"10\"");
    expect(csv).toContain('"Safe Title","25"');
  });
});

