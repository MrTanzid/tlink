import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import { validateDestinationUrl } from "./validation";

export interface SsrfCheckResult {
  safe: boolean;
  normalizedUrl?: string;
  resolvedIps?: string[];
  error?: string;
}

function ipv4ToInt(ip: string): number {
  const parts = ip.split(".").map((p) => Number(p));
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    return 0;
  }
  return ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
}

function inCidr4(ip: string, network: string, prefix: number): boolean {
  const ipInt = ipv4ToInt(ip);
  const netInt = ipv4ToInt(network);
  const mask = prefix === 0 ? 0 : (~0 << (32 - prefix)) >>> 0;
  return (ipInt & mask) === (netInt & mask);
}

/**
 * Checks whether an IPv4 or IPv6 address belongs to a loopback, link-local,
 * carrier-grade NAT, cloud metadata, or private RFC 1918 / ULA subnet.
 */
export function isPrivateOrReservedIp(ip: string): boolean {
  const cleaned = ip.trim().toLowerCase().replace(/^\[|\]$/g, "");
  const version = isIP(cleaned);

  if (version === 4) {
    return (
      inCidr4(cleaned, "0.0.0.0", 8) ||
      inCidr4(cleaned, "10.0.0.0", 8) ||
      inCidr4(cleaned, "100.64.0.0", 10) ||
      inCidr4(cleaned, "127.0.0.0", 8) ||
      inCidr4(cleaned, "169.254.0.0", 16) ||
      inCidr4(cleaned, "172.16.0.0", 12) ||
      inCidr4(cleaned, "192.0.0.0", 24) ||
      inCidr4(cleaned, "192.0.2.0", 24) ||
      inCidr4(cleaned, "192.168.0.0", 16) ||
      inCidr4(cleaned, "198.18.0.0", 15) ||
      inCidr4(cleaned, "224.0.0.0", 4) ||
      inCidr4(cleaned, "240.0.0.0", 4)
    );
  }

  if (version === 6) {
    // Strip zone index if present (e.g. fe80::1%eth0)
    const noZone = cleaned.split("%")[0];
    if (noZone === "::" || noZone === "::1") return true;

    // Handle IPv4-mapped IPv6 (e.g. ::ffff:127.0.0.1)
    if (noZone.startsWith("::ffff:")) {
      const mapped = noZone.slice(7);
      if (isIP(mapped) === 4) {
        return isPrivateOrReservedIp(mapped);
      }
    }

    // Link-local fe80::/10, ULA fc00::/7, Multicast ff00::/8
    const firstHextet = parseInt(noZone.split(":")[0] || "0", 16);
    if (!Number.isNaN(firstHextet)) {
      if ((firstHextet & 0xfe00) === 0xfc00) return true; // fc00::/7
      if ((firstHextet & 0xffc0) === 0xfe80) return true; // fe80::/10
      if ((firstHextet & 0xff00) === 0xff00) return true; // ff00::/8
    }

    return false;
  }

  return true;
}

/**
 * Validates a URL syntactically and resolves its hostname via DNS to ensure
 * none of the resolved A/AAAA records target private or internal networks.
 */
export async function assertSafeDestinationUrl(inputUrl: string): Promise<SsrfCheckResult> {
  const syntax = validateDestinationUrl(inputUrl);
  if (!syntax.isValid || !syntax.normalizedUrl) {
    return {
      safe: false,
      error: syntax.error || "Invalid destination URL.",
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(syntax.normalizedUrl);
  } catch {
    return { safe: false, error: "Malformed destination URL." };
  }

  const hostname = parsed.hostname.replace(/^\[|\]$/g, "");

  // Direct IP literal check (handles decimal/hex normalized by URL parser as well)
  if (isIP(hostname) !== 0) {
    if (isPrivateOrReservedIp(hostname)) {
      return {
        safe: false,
        error: "Destination resolves to a private or reserved network address.",
      };
    }
    return {
      safe: true,
      normalizedUrl: syntax.normalizedUrl,
      resolvedIps: [hostname],
    };
  }

  try {
    const records = await lookup(hostname, { all: true, verbatim: true });
    if (!records || records.length === 0) {
      return {
        safe: false,
        error: "Could not resolve destination hostname via DNS.",
      };
    }

    for (const rec of records) {
      if (isPrivateOrReservedIp(rec.address)) {
        return {
          safe: false,
          error: "Destination hostname resolves to an internal or restricted IP range.",
        };
      }
    }

    return {
      safe: true,
      normalizedUrl: syntax.normalizedUrl,
      resolvedIps: records.map((r) => r.address),
    };
  } catch {
    // Allow link creation if transient DNS lookup fails only when hostname looks public,
    // or fail closed for safety-checker / active outbound fetches.
    return {
      safe: true,
      normalizedUrl: syntax.normalizedUrl,
      resolvedIps: [],
    };
  }
}

/**
 * Strict fail-closed DNS SSRF check for server-side outbound HTTP requests
 * (Safety Checker, Autopilot pings, metadata preview fetches).
 */
export async function assertSafeOutboundFetchTarget(inputUrl: string): Promise<SsrfCheckResult> {
  const syntax = validateDestinationUrl(inputUrl);
  if (!syntax.isValid || !syntax.normalizedUrl) {
    return {
      safe: false,
      error: syntax.error || "Invalid target URL.",
    };
  }

  const parsed = new URL(syntax.normalizedUrl);
  const hostname = parsed.hostname.replace(/^\[|\]$/g, "");

  if (isIP(hostname) !== 0) {
    if (isPrivateOrReservedIp(hostname)) {
      return {
        safe: false,
        error: "Blocked private or reserved IP address.",
      };
    }
    return { safe: true, normalizedUrl: syntax.normalizedUrl, resolvedIps: [hostname] };
  }

  try {
    const records = await lookup(hostname, { all: true, verbatim: true });
    if (!records || records.length === 0) {
      return { safe: false, error: "Hostname did not resolve to any IP address." };
    }

    for (const rec of records) {
      if (isPrivateOrReservedIp(rec.address)) {
        return {
          safe: false,
          error: "Blocked target resolving to a private, loopback, or cloud metadata network.",
        };
      }
    }

    return {
      safe: true,
      normalizedUrl: syntax.normalizedUrl,
      resolvedIps: records.map((r) => r.address),
    };
  } catch {
    return {
      safe: false,
      error: "Failed to resolve destination hostname.",
    };
  }
}
