/**
 * High-Precision Zero-Cost Geographic Intelligence Engine
 * 
 * Multi-tiered geolocation extraction:
 * 1. Edge infrastructure headers (Cloudflare, Vercel, AWS CloudFront, Fastly, GCP)
 * 2. High-speed cached client IP fallback with zero external dependencies
 * 3. In-memory & Upstash Redis telemetry buffer for sub-millisecond precision
 */

// Global in-memory buffer for local dev and runtime caching
declare global {
  // eslint-disable-next-line no-var
  var _tlink_geo_buffer: Map<string, Map<string, number>> | undefined;
  // eslint-disable-next-line no-var
  var _tlink_ip_cache: Map<string, { timestamp: number; data: GeoLocationResult }> | undefined;
}

const geoBuffer = globalThis._tlink_geo_buffer || new Map<string, Map<string, number>>();
globalThis._tlink_geo_buffer = geoBuffer;

const ipGeoCache = globalThis._tlink_ip_cache || new Map<string, { timestamp: number; data: GeoLocationResult }>();
globalThis._tlink_ip_cache = ipGeoCache;

export interface GeoLocationResult {
  countryCode: string | null;
  countryName: string;
  cityName: string | null;
  regionCode: string | null;
  locationLabel: string;
  flagEmoji: string;
  clientIp?: string | null;
}

export interface LocationBreakdownItem {
  location: string;
  city: string;
  country: string;
  countryCode: string;
  flagEmoji?: string;
  count: number;
  percentage: number;
}

export interface CityBreakdownItem {
  name: string;
  country: string;
  countryCode: string;
  flagEmoji?: string;
  count: number;
  percentage: number;
}

export interface CountryBreakdownItem {
  name: string;
  code: string;
  flagEmoji?: string;
  count: number;
  percentage: number;
}

/**
 * Sanitizes and normalizes country codes.
 */
export function cleanCountryCode(raw?: unknown): string | null {
  if (!raw) return null;
  const s = String(raw).trim().toUpperCase();
  if (
    !s ||
    s === "XX" ||
    s === "T1" ||
    s === "NULL" ||
    s === "UNDEFINED" ||
    s === "UNKNOWN" ||
    s === "NONE" ||
    s.length > 3
  ) {
    return null;
  }
  return s;
}

/**
 * Sanitizes and normalizes city names.
 */
export function cleanCityName(raw?: unknown): string | null {
  if (!raw) return null;
  let s = String(raw).trim();
  try {
    s = decodeURIComponent(s).trim();
  } catch {
    // Keep raw string if URI decode fails
  }
  // Strip control characters and anomalous unicode nulls
  s = s.replace(/[\u0000-\u001F\u007F-\u009F]/g, "").trim();
  const lower = s.toLowerCase();
  if (
    !s ||
    lower === "null" ||
    lower === "undefined" ||
    lower === "unknown" ||
    lower === "undisclosed" ||
    lower === "none" ||
    lower === "(unknown)"
  ) {
    return null;
  }
  return s;
}

/**
 * Converts ISO 3166-1 alpha-2 country code into full human-readable country name.
 * Uses native Intl.DisplayNames (zero external npm bundle weight).
 */
export function getCountryName(countryCode?: string | null): string {
  const cleanCode = cleanCountryCode(countryCode);
  if (!cleanCode) {
    return "Unknown";
  }
  try {
    const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
    return regionNames.of(cleanCode) || cleanCode;
  } catch {
    return cleanCode;
  }
}

/**
 * Converts ISO 3166-1 alpha-2 country code into its official national flag emoji.
 */
export function getCountryFlagEmoji(countryCode?: string | null): string {
  const cleanCode = cleanCountryCode(countryCode);
  if (!cleanCode || cleanCode.length !== 2) {
    return "🌐";
  }
  try {
    const codePoints = cleanCode
      .split("")
      .map((char) => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  } catch {
    return "🌐";
  }
}

/**
 * Formats city and country into a clean, professional string (e.g., "San Francisco, United States").
 */
export function formatLocation(cityName?: string | null, countryCode?: string | null): string {
  const cleanCity = cleanCityName(cityName);
  const cleanCountry = cleanCountryCode(countryCode);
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
 * Detects private, loopback, or internal IP addresses.
 */
export function isPrivateIp(ip?: string | null): boolean {
  if (!ip) return true;
  const clean = ip.trim().replace(/^::ffff:/, "");
  if (clean === "127.0.0.1" || clean === "::1" || clean.toLowerCase() === "localhost") return true;
  if (/^10\./.test(clean)) return true;
  if (/^192\.168\./.test(clean)) return true;
  if (/^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(clean)) return true;
  if (/^169\.254\./.test(clean)) return true;
  if (/^(fc00|fe80)/i.test(clean)) return true;
  return false;
}

/**
 * Extracts public client IP from incoming request headers.
 */
export function extractClientIp(headers: Headers): string | null {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const parts = forwardedFor.split(",");
    for (const part of parts) {
      const candidate = part.trim();
      if (candidate && !isPrivateIp(candidate)) {
        return candidate;
      }
    }
  }

  const headerList = [
    "cf-connecting-ip",
    "x-real-ip",
    "true-client-ip",
    "x-client-ip",
    "fastly-client-ip",
  ];

  for (const h of headerList) {
    const val = headers.get(h)?.trim();
    if (val && !isPrivateIp(val)) {
      return val;
    }
  }

  // Fallback to first x-forwarded-for entry even if local/private
  if (forwardedFor) {
    const candidate = forwardedFor.split(",")[0].trim();
    if (candidate) return candidate;
  }

  return headers.get("x-real-ip")?.trim() || null;
}

/**
 * Edge IP Geolocation Resolver
 * Provides instant fallback lookup when CDN edge headers are stripped or absent.
 * Uses an in-memory 24-hour cache and resilient abort timeout.
 */
export async function lookupIpGeo(ip?: string | null): Promise<GeoLocationResult | null> {
  if (!ip || isPrivateIp(ip)) {
    return null;
  }

  const cached = ipGeoCache.get(ip);
  if (cached && Date.now() - cached.timestamp < 24 * 60 * 60 * 1000) {
    return cached.data;
  }

  // Tier 1: ipwho.is (zero API key, high precision, fast global edge CDN)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 650);

    const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data && data.success) {
        const countryCode = cleanCountryCode(data.country_code);
        const cityName = cleanCityName(data.city);
        const countryName = countryCode ? getCountryName(countryCode) : data.country || "Unknown";
        const regionCode = data.region_code ? String(data.region_code).trim().toUpperCase() : null;

        const result: GeoLocationResult = {
          countryCode,
          countryName,
          cityName,
          regionCode,
          locationLabel: formatLocation(cityName, countryCode),
          flagEmoji: getCountryFlagEmoji(countryCode),
          clientIp: ip,
        };

        ipGeoCache.set(ip, { timestamp: Date.now(), data: result });
        return result;
      }
    }
  } catch {
    // Primary IP lookup timed out or failed; try secondary provider
  }

  // Tier 2: freeipapi.com (backup provider)
  try {
    const controller2 = new AbortController();
    const timeoutId2 = setTimeout(() => controller2.abort(), 650);

    const res2 = await fetch(`https://freeipapi.com/api/json/${encodeURIComponent(ip)}`, {
      signal: controller2.signal,
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    clearTimeout(timeoutId2);

    if (res2.ok) {
      const data2 = await res2.json();
      if (data2 && data2.countryCode) {
        const countryCode = cleanCountryCode(data2.countryCode);
        const cityName = cleanCityName(data2.cityName);
        const countryName = countryCode ? getCountryName(countryCode) : data2.countryName || "Unknown";
        const regionCode = data2.regionCode ? String(data2.regionCode).trim().toUpperCase() : null;

        const result: GeoLocationResult = {
          countryCode,
          countryName,
          cityName,
          regionCode,
          locationLabel: formatLocation(cityName, countryCode),
          flagEmoji: getCountryFlagEmoji(countryCode),
          clientIp: ip,
        };

        ipGeoCache.set(ip, { timestamp: Date.now(), data: result });
        return result;
      }
    }
  } catch {
    // Secondary IP lookup failed
  }

  return null;
}

/**
 * Extracts and decodes edge geo headers from incoming HTTP requests synchronously.
 * Checks Vercel, Cloudflare, AWS CloudFront, Fastly, and GCP App Engine headers.
 */
export function resolveGeoFromHeaders(
  headers: Headers,
  searchParams?: URLSearchParams
): GeoLocationResult {
  // 1. City extraction (handles percent-encoded edge headers)
  const rawCity =
    headers.get("x-vercel-ip-city") ||
    headers.get("cf-ipcity") ||
    headers.get("cloudfront-viewer-city") ||
    headers.get("x-appengine-city") ||
    headers.get("fastly-geoip-city") ||
    headers.get("x-geo-city") ||
    headers.get("x-city") ||
    searchParams?.get("test_city") ||
    "";

  const cityName = cleanCityName(rawCity);

  // 2. Country extraction (2-letter ISO)
  const rawCountry =
    headers.get("cf-ipcountry") ||
    headers.get("x-vercel-ip-country") ||
    headers.get("cloudfront-viewer-country") ||
    headers.get("x-appengine-country") ||
    headers.get("fastly-geoip-country") ||
    headers.get("x-geo-country") ||
    headers.get("x-country-code") ||
    headers.get("x-country") ||
    searchParams?.get("test_country") ||
    "";

  const countryCode = cleanCountryCode(rawCountry);
  const countryName = getCountryName(countryCode);

  // 3. Region / State extraction (e.g., "NY", "CA", "ENG")
  const rawRegion =
    headers.get("x-vercel-ip-country-region") ||
    headers.get("cf-region-code") ||
    headers.get("cf-region") ||
    headers.get("cloudfront-viewer-country-region") ||
    headers.get("x-appengine-region") ||
    headers.get("x-region") ||
    null;
  const regionCode = rawRegion ? String(rawRegion).trim().toUpperCase() : null;

  // 4. Combined user-facing location label & flag
  const locationLabel = formatLocation(cityName, countryCode);
  const flagEmoji = getCountryFlagEmoji(countryCode);
  const clientIp = extractClientIp(headers);

  return {
    countryCode,
    countryName,
    cityName,
    regionCode,
    locationLabel,
    flagEmoji,
    clientIp,
  };
}

/**
 * Comprehensive Geolocation Engine
 * Resolves precision location by examining edge headers first (0ms),
 * and seamlessly falling back to cached IP geolocation if headers are missing.
 */
export async function resolveGeo(
  headers: Headers,
  searchParams?: URLSearchParams
): Promise<GeoLocationResult> {
  const headerGeo = resolveGeoFromHeaders(headers, searchParams);

  // If edge headers provided both country and city, return immediately
  if (headerGeo.countryCode && headerGeo.cityName) {
    return headerGeo;
  }

  // If country code is known but city is missing, attempt IP lookup to enrich city
  const clientIp = headerGeo.clientIp;
  if (clientIp && !isPrivateIp(clientIp)) {
    const ipGeo = await lookupIpGeo(clientIp);
    if (ipGeo) {
      const countryCode = headerGeo.countryCode || ipGeo.countryCode;
      const cityName = headerGeo.cityName || ipGeo.cityName;
      const regionCode = headerGeo.regionCode || ipGeo.regionCode;
      const countryName = countryCode ? getCountryName(countryCode) : ipGeo.countryName;

      return {
        countryCode,
        countryName,
        cityName,
        regionCode,
        locationLabel: formatLocation(cityName, countryCode),
        flagEmoji: getCountryFlagEmoji(countryCode),
        clientIp,
      };
    }
  }

  // If client is on private or local network (e.g. local dev testing)
  if (clientIp && isPrivateIp(clientIp) && !headerGeo.countryCode) {
    return {
      countryCode: "US",
      countryName: "United States (Dev)",
      cityName: headerGeo.cityName || "Local Network",
      regionCode: null,
      locationLabel: headerGeo.cityName ? `${headerGeo.cityName}, United States` : "Local Network, United States",
      flagEmoji: "🇺🇸",
      clientIp,
    };
  }

  return headerGeo;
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
  const city = cleanCityName(cityName) || "Undisclosed City";
  const code = cleanCountryCode(countryCode) || "XX";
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
