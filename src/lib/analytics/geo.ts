/**
 * High-Precision Zero-Cost Geographic Intelligence Engine
 * 
 * Extracts city, region, and country from edge infrastructure headers (Vercel, Cloudflare, AWS CloudFront)
 * without requiring expensive third-party external IP APIs.
 */

// Global in-memory buffer for local dev & testing
declare global {
  // eslint-disable-next-line no-var
  var _tlink_geo_buffer: Map<string, Map<string, number>> | undefined;
}

const geoBuffer = globalThis._tlink_geo_buffer || new Map<string, Map<string, number>>();
globalThis._tlink_geo_buffer = geoBuffer;

export interface GeoLocationResult {
  countryCode: string | null;
  countryName: string;
  cityName: string | null;
  regionCode: string | null;
  locationLabel: string;
}

export interface LocationBreakdownItem {
  location: string;
  city: string;
  country: string;
  countryCode: string;
  count: number;
  percentage: number;
}

export interface CityBreakdownItem {
  name: string;
  country: string;
  countryCode: string;
  count: number;
  percentage: number;
}

export interface CountryBreakdownItem {
  name: string;
  code: string;
  count: number;
  percentage: number;
}

/**
 * Converts ISO 3166-1 alpha-2 country code into full human-readable country name.
 * Uses native Intl.DisplayNames (zero external npm bundle weight).
 */
export function getCountryName(countryCode?: string | null): string {
  if (!countryCode || countryCode === "XX" || countryCode.toUpperCase() === "UNKNOWN") {
    return "Unknown";
  }
  const cleanCode = countryCode.trim().toUpperCase();
  try {
    const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
    return regionNames.of(cleanCode) || cleanCode;
  } catch {
    return cleanCode;
  }
}

/**
 * Formats city and country into a clean, professional string (e.g., "New York, United States").
 */
export function formatLocation(cityName?: string | null, countryCode?: string | null): string {
  const cleanCity = cityName?.trim() || null;
  const cleanCountry = countryCode?.trim().toUpperCase() || null;
  const countryName = cleanCountry ? getCountryName(cleanCountry) : null;

  if (cleanCity && countryName && countryName !== "Unknown") {
    return `${cleanCity}, ${countryName}`;
  }
  if (cleanCity) {
    return cleanCity;
  }
  if (countryName && countryName !== "Unknown") {
    return countryName;
  }
  return "Undisclosed Location";
}

/**
 * Extracts and decodes edge geo headers from incoming HTTP requests.
 * Supports Vercel, Cloudflare, and local development test parameters.
 */
export function resolveGeoFromHeaders(
  headers: Headers,
  searchParams?: URLSearchParams
): GeoLocationResult {
  // 1. City extraction (Vercel provides percent-encoded x-vercel-ip-city)
  const rawCity =
    headers.get("x-vercel-ip-city") ||
    headers.get("cf-ipcity") ||
    headers.get("x-city") ||
    searchParams?.get("test_city") ||
    "";

  let cityName: string | null = null;
  if (rawCity) {
    try {
      cityName = decodeURIComponent(rawCity).trim();
      // Remove any trailing or anomalous control characters
      cityName = cityName.replace(/[\u0000-\u001F\u007F-\u009F]/g, "").trim();
      if (!cityName) cityName = null;
    } catch {
      cityName = rawCity.trim() || null;
    }
  }

  // 2. Country extraction (2-letter ISO)
  const rawCountry =
    headers.get("cf-ipcountry") ||
    headers.get("x-vercel-ip-country") ||
    headers.get("x-country-code") ||
    searchParams?.get("test_country") ||
    "";

  const countryCode = rawCountry ? rawCountry.trim().toUpperCase() : null;
  const countryName = getCountryName(countryCode);

  // 3. Region / State extraction (e.g., "NY", "CA", "ENG")
  const rawRegion =
    headers.get("x-vercel-ip-country-region") ||
    headers.get("cf-region-code") ||
    headers.get("x-region") ||
    null;
  const regionCode = rawRegion ? rawRegion.trim().toUpperCase() : null;

  // 4. Combined user-facing location label
  const locationLabel = formatLocation(cityName, countryCode);

  return {
    countryCode,
    countryName,
    cityName,
    regionCode,
    locationLabel,
  };
}

/**
 * Increment geo click counters in Upstash Redis and local memory buffer
 * for instantaneous real-time precision telemetry.
 */
export async function recordGeoClickToBuffer(
  linkId: string,
  cityName: string | null,
  countryCode: string | null
): Promise<void> {
  const city = cityName?.trim() || "Undisclosed City";
  const code = countryCode?.trim().toUpperCase() || "XX";
  const mapKey = `${city}::${code}`;

  // 1. In-memory buffer
  let linkMap = geoBuffer.get(linkId);
  if (!linkMap) {
    linkMap = new Map<string, number>();
    geoBuffer.set(linkId, linkMap);
  }
  linkMap.set(mapKey, (linkMap.get(mapKey) || 0) + 1);

  // 2. Upstash Redis buffer (if configured)
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (upstashUrl && upstashToken) {
    try {
      // Use HINCRBY on Redis hash: link-geo:<linkId>
      await fetch(`${upstashUrl}/hincrby/link-geo:${linkId}/${encodeURIComponent(mapKey)}/1`, {
        method: "POST",
        headers: { Authorization: `Bearer ${upstashToken}` },
      });
    } catch (e) {
      console.warn("Failed recording geo click to Redis:", e);
    }
  }
}

/**
 * Retrieves cached precision geo metrics from Redis and in-memory buffer.
 */
export async function getBufferedGeoClicks(
  linkId: string
): Promise<Map<string, number>> {
  const result = new Map<string, number>();

  // In-memory entries
  const localMap = geoBuffer.get(linkId);
  if (localMap) {
    for (const [k, v] of localMap.entries()) {
      result.set(k, v);
    }
  }

  // Upstash Redis entries
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (upstashUrl && upstashToken) {
    try {
      const res = await fetch(`${upstashUrl}/hgetall/link-geo:${linkId}`, {
        headers: { Authorization: `Bearer ${upstashToken}` },
      });
      if (res.ok) {
        const json = await res.json();
        if (json.result && Array.isArray(json.result)) {
          // Upstash returns [key1, val1, key2, val2, ...]
          for (let i = 0; i < json.result.length; i += 2) {
            const rawKey = decodeURIComponent(json.result[i]);
            const val = Number(json.result[i + 1]) || 0;
            result.set(rawKey, Math.max(result.get(rawKey) || 0, val));
          }
        } else if (json.result && typeof json.result === "object") {
          for (const [rawKey, val] of Object.entries(json.result)) {
            const k = decodeURIComponent(rawKey);
            const num = Number(val) || 0;
            result.set(k, Math.max(result.get(k) || 0, num));
          }
        }
      }
    } catch {
      // Redis fallback
    }
  }

  return result;
}

