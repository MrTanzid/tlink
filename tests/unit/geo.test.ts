import { describe, it, expect } from "vitest";
import {
  resolveGeoFromHeaders,
  getCountryName,
  formatLocation,
  recordGeoClickToBuffer,
  getBufferedGeoClicks,
} from "@/lib/analytics/geo";

describe("High-Precision Geographic Intelligence Engine", () => {
  it("resolves country code into human-readable country name", () => {
    expect(getCountryName("US")).toBe("United States");
    expect(getCountryName("GB")).toBe("United Kingdom");
    expect(getCountryName("JP")).toBe("Japan");
    expect(getCountryName("BD")).toBe("Bangladesh");
    expect(getCountryName("DE")).toBe("Germany");
    expect(getCountryName(null)).toBe("Unknown");
  });

  it("formats location string properly for city and country", () => {
    expect(formatLocation("New York", "US")).toBe("New York, United States");
    expect(formatLocation("Tokyo", "JP")).toBe("Tokyo, Japan");
    expect(formatLocation("London", "GB")).toBe("London, United Kingdom");
    expect(formatLocation("Dhaka", "BD")).toBe("Dhaka, Bangladesh");
    expect(formatLocation(null, "US")).toBe("United States");
    expect(formatLocation("Sydney", null)).toBe("Sydney");
    expect(formatLocation(null, null)).toBe("Undisclosed Location");
  });

  it("correctly extracts and decodes Vercel edge headers with percent-encoded cities", () => {
    const headers = new Headers({
      "x-vercel-ip-city": "New%20York",
      "x-vercel-ip-country": "US",
      "x-vercel-ip-country-region": "NY",
    });

    const geo = resolveGeoFromHeaders(headers);
    expect(geo.cityName).toBe("New York");
    expect(geo.countryCode).toBe("US");
    expect(geo.countryName).toBe("United States");
    expect(geo.locationLabel).toBe("New York, United States");
    expect(geo.regionCode).toBe("NY");
  });

  it("handles Cloudflare edge headers", () => {
    const headers = new Headers({
      "cf-ipcity": "Tokyo",
      "cf-ipcountry": "JP",
    });

    const geo = resolveGeoFromHeaders(headers);
    expect(geo.cityName).toBe("Tokyo");
    expect(geo.countryCode).toBe("JP");
    expect(geo.countryName).toBe("Japan");
    expect(geo.locationLabel).toBe("Tokyo, Japan");
  });

  it("handles international UTF-8 encoded cities (e.g. São Paulo)", () => {
    const headers = new Headers({
      "x-vercel-ip-city": "S%C3%A3o%20Paulo",
      "x-vercel-ip-country": "BR",
    });

    const geo = resolveGeoFromHeaders(headers);
    expect(geo.cityName).toBe("São Paulo");
    expect(geo.countryCode).toBe("BR");
    expect(geo.countryName).toBe("Brazil");
    expect(geo.locationLabel).toBe("São Paulo, Brazil");
  });

  it("supports dev test parameters when headers are absent", () => {
    const headers = new Headers();
    const searchParams = new URLSearchParams("test_city=Berlin&test_country=DE");

    const geo = resolveGeoFromHeaders(headers, searchParams);
    expect(geo.cityName).toBe("Berlin");
    expect(geo.countryCode).toBe("DE");
    expect(geo.countryName).toBe("Germany");
    expect(geo.locationLabel).toBe("Berlin, Germany");
  });

  it("records and buffers precision geo clicks in memory", async () => {
    const testLinkId = "test-link-geo-" + Date.now();
    await recordGeoClickToBuffer(testLinkId, "San Francisco", "US");
    await recordGeoClickToBuffer(testLinkId, "San Francisco", "US");
    await recordGeoClickToBuffer(testLinkId, "London", "GB");

    const buffered = await getBufferedGeoClicks(testLinkId);
    expect(buffered.get("San Francisco::US")).toBe(2);
    expect(buffered.get("London::GB")).toBe(1);
  });
});

