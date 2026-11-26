import { assertSafeOutboundFetchTarget } from "./ssrf-server";

export interface RedirectHop {
  url: string;
  statusCode: number;
}

export interface SafetyCheckResult {
  url: string;
  finalUrl?: string;
  redirectChain?: RedirectHop[];
  isSafe: boolean;
  score: number; // 0 (pristine) to 100 (critical risk)
  riskLevel: "Low Risk" | "Moderate Risk" | "High Risk" | "Critical Threat";
  statusCode: number | null;
  responseTimeMs: number | null;
  hasSsl: boolean;
  threatFlags: { flag: string; description: string; severity: "info" | "warning" | "danger" }[];
  securityHeaders: {
    hsts: boolean;
    csp: boolean;
    xFrameOptions: boolean;
  };
  recommendation: string;
}

// Suspicious patterns typically used in phishing or credential harvesting
const PHISHING_PATTERNS = [
  /login[-_.]verify/i,
  /account[-_.]security/i,
  /update[-_.]billing/i,
  /wallet[-_.]connect/i,
  /crypto[-_.]airdrop/i,
  /paypal[-_.]resolution/i,
  /bank[-_.]authorization/i,
  /secure[-_.]banking/i,
  /claim[-_.]reward/i,
];

// High-risk TLDs often correlated with disposable spam domains
const HIGH_RISK_TLDS = new Set([
  "top",
  "xyz",
  "click",
  "buzz",
  "country",
  "stream",
  "gq",
  "cf",
  "tk",
  "ml",
]);

function inspectUrlHeuristics(
  parsedUrl: URL,
  flags: SafetyCheckResult["threatFlags"]
): number {
  let addedScore = 0;
  const hostname = parsedUrl.hostname.toLowerCase();

  if (parsedUrl.protocol !== "https:") {
    addedScore += 25;
    flags.push({
      flag: "Unencrypted Protocol (HTTP)",
      description: "Destination transmits unencrypted plaintext traffic. Vulnerable to interception.",
      severity: "warning",
    });
  }

  const tld = hostname.split(".").pop() || "";
  if (HIGH_RISK_TLDS.has(tld)) {
    addedScore += 20;
    flags.push({
      flag: `High-Risk TLD (.${tld})`,
      description: `Domain uses a top-level domain frequently associated with spam or disposable link farms.`,
      severity: "warning",
    });
  }

  for (const pattern of PHISHING_PATTERNS) {
    if (pattern.test(parsedUrl.pathname) || pattern.test(hostname)) {
      addedScore += 45;
      flags.push({
        flag: "Phishing Signature Detected",
        description: `Path or hostname contains deceptive credential harvesting keywords (${pattern.source}).`,
        severity: "danger",
      });
      break;
    }
  }

  if (/^(\d{1,3}\.){3}\d{1,3}$/.test(hostname)) {
    addedScore += 35;
    flags.push({
      flag: "Bare IP Destination",
      description: "Destination URL points directly to an IP address rather than a registered domain name.",
      severity: "warning",
    });
  }

  if (hostname.split(".").length > 4) {
    addedScore += 15;
    flags.push({
      flag: "Deep Subdomain Nesting",
      description: "Unusually high number of subdomains detected, commonly used in impersonation scams.",
      severity: "warning",
    });
  }

  return addedScore;
}

/**
 * Deep Link Safety, Redirect Expander & Threat Inspector (SSRF-protected at every hop)
 */
export async function performSafetyCheck(
  targetUrl: string,
  options?: { skipLivePing?: boolean }
): Promise<SafetyCheckResult> {
  const flags: SafetyCheckResult["threatFlags"] = [];
  let score = 5;
  let parsedUrl: URL;

  try {
    parsedUrl = new URL(targetUrl.startsWith("http") ? targetUrl : `https://${targetUrl}`);
  } catch {
    return {
      url: targetUrl,
      isSafe: false,
      score: 100,
      riskLevel: "Critical Threat",
      statusCode: null,
      responseTimeMs: null,
      hasSsl: false,
      threatFlags: [
        {
          flag: "Malformed URL",
          description: "URL could not be parsed according to standard RFC conventions.",
          severity: "danger",
        },
      ],
      securityHeaders: { hsts: false, csp: false, xFrameOptions: false },
      recommendation: "Do not visit. The link format is severely malformed.",
    };
  }

  const ssrfInitial = await assertSafeOutboundFetchTarget(parsedUrl.toString());
  if (!ssrfInitial.safe) {
    return {
      url: parsedUrl.toString(),
      isSafe: false,
      score: 100,
      riskLevel: "Critical Threat",
      statusCode: null,
      responseTimeMs: null,
      hasSsl: parsedUrl.protocol === "https:",
      threatFlags: [
        {
          flag: "Blocked Private / Internal Target",
          description: ssrfInitial.error || "Target resolves to a restricted internal IP range.",
          severity: "danger",
        },
      ],
      securityHeaders: { hsts: false, csp: false, xFrameOptions: false },
      recommendation: "Blocked for safety. Internal, loopback, and cloud metadata destinations cannot be inspected.",
    };
  }

  score += inspectUrlHeuristics(parsedUrl, flags);

  let statusCode: number | null = null;
  let responseTimeMs: number | null = null;
  let hsts = false;
  let csp = false;
  let xFrameOptions = false;
  let currentUrl = parsedUrl.toString();
  const redirectChain: RedirectHop[] = [];
  const maxHops = 6;

  if (!options?.skipLivePing) {
    const startTime = Date.now();
    try {
      for (let hop = 0; hop <= maxHops; hop++) {
        const hopSafety = await assertSafeOutboundFetchTarget(currentUrl);
        if (!hopSafety.safe) {
          score += 50;
          flags.push({
            flag: "Redirected to Restricted Network",
            description: hopSafety.error || "A redirect hop pointed to a private or loopback IP address.",
            severity: "danger",
          });
          break;
        }

        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 4000);

        const response = await fetch(currentUrl, {
          method: "HEAD",
          signal: controller.signal,
          redirect: "manual",
          headers: {
            "User-Agent": "TLink-SafetyBot/1.0 (+https://tlink.bond/safety-checker)",
          },
        });

        clearTimeout(timeout);
        statusCode = response.status;

        if (statusCode >= 300 && statusCode < 400) {
          const location = response.headers.get("location");
          redirectChain.push({ url: currentUrl, statusCode });
          if (!location) break;

          const nextUrl = new URL(location, currentUrl).toString();
          if (hop === maxHops) {
            score += 20;
            flags.push({
              flag: "Excessive Redirect Chain",
              description: `Exceeded ${maxHops} redirect hops. Deep chains can obscure final destinations.`,
              severity: "warning",
            });
            break;
          }
          currentUrl = nextUrl;
          continue;
        }

        redirectChain.push({ url: currentUrl, statusCode });
        hsts = response.headers.has("strict-transport-security");
        csp = response.headers.has("content-security-policy");
        xFrameOptions = response.headers.has("x-frame-options");
        break;
      }

      responseTimeMs = Date.now() - startTime;

      const finalParsed = new URL(currentUrl);
      if (currentUrl !== parsedUrl.toString()) {
        // Run heuristics on the final expanded destination as well
        const existingFlags = new Set(flags.map((f) => f.flag));
        const finalFlags: SafetyCheckResult["threatFlags"] = [];
        score += inspectUrlHeuristics(finalParsed, finalFlags);
        for (const ff of finalFlags) {
          if (!existingFlags.has(ff.flag)) flags.push(ff);
        }
      }

      if (hsts) {
        score = Math.max(0, score - 10);
        flags.push({
          flag: "HSTS Header Enforced",
          description: "Strict-Transport-Security header is active, enforcing HTTPS.",
          severity: "info",
        });
      }

      if (statusCode !== null) {
        if (statusCode >= 400 && statusCode < 500) {
          flags.push({
            flag: `Client Error HTTP ${statusCode}`,
            description: "Destination returned a 4xx client error (e.g. Page Not Found or Access Denied).",
            severity: "warning",
          });
        } else if (statusCode >= 500) {
          flags.push({
            flag: `Server Outage HTTP ${statusCode}`,
            description: "Destination server is experiencing internal errors or service outages.",
            severity: "warning",
          });
        }
      }
    } catch {
      responseTimeMs = Date.now() - startTime;
      flags.push({
        flag: "Connection Failed or Timeout",
        description: "Could not reach target destination server within 4 seconds.",
        severity: "warning",
      });
    }
  }

  score = Math.min(100, Math.max(0, score));

  let riskLevel: SafetyCheckResult["riskLevel"] = "Low Risk";
  let recommendation = "This link appears healthy and standard.";

  if (score >= 70) {
    riskLevel = "Critical Threat";
    recommendation = "High danger detected. Exercise extreme caution; do not enter credentials or download files.";
  } else if (score >= 45) {
    riskLevel = "High Risk";
    recommendation = "Multiple suspicious flags detected. Verify the authentic source before proceeding.";
  } else if (score >= 25) {
    riskLevel = "Moderate Risk";
    recommendation = "Minor concerns detected (such as missing SSL or unencrypted traffic).";
  }

  const finalParsedSafe = (() => {
    try {
      return new URL(currentUrl);
    } catch {
      return parsedUrl;
    }
  })();

  return {
    url: parsedUrl.toString(),
    finalUrl: currentUrl,
    redirectChain,
    isSafe: score < 45,
    score,
    riskLevel,
    statusCode,
    responseTimeMs,
    hasSsl: finalParsedSafe.protocol === "https:",
    threatFlags: flags,
    securityHeaders: { hsts, csp, xFrameOptions },
    recommendation,
  };
}
