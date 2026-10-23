export interface SafetyCheckResult {
  url: string;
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

/**
 * Deep Link Safety & Threat Inspector
 */
export async function performSafetyCheck(
  targetUrl: string,
  options?: { skipLivePing?: boolean }
): Promise<SafetyCheckResult> {
  const flags: { flag: string; description: string; severity: "info" | "warning" | "danger" }[] = [];
  let score = 5; // base score for unknown domains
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
      threatFlags: [{ flag: "Malformed URL", description: "URL could not be parsed according to standard RFC conventions.", severity: "danger" }],
      securityHeaders: { hsts: false, csp: false, xFrameOptions: false },
      recommendation: "Do not visit. The link format is severely malformed.",
    };
  }

  const hostname = parsedUrl.hostname.toLowerCase();
  const hasSsl = parsedUrl.protocol === "https:";

  // 1. SSL Protocol verification
  if (!hasSsl) {
    score += 25;
    flags.push({
      flag: "Unencrypted Protocol (HTTP)",
      description: "Destination transmits unencrypted plaintext traffic. Vulnerable to interception.",
      severity: "warning",
    });
  }

  // 2. TLD Inspection
  const tld = hostname.split(".").pop() || "";
  if (HIGH_RISK_TLDS.has(tld)) {
    score += 20;
    flags.push({
      flag: `High-Risk TLD (.${tld})`,
      description: `Domain uses a top-level domain frequently associated with spam or disposable link farms.`,
      severity: "warning",
    });
  }

  // 3. Phishing pattern heuristics
  for (const pattern of PHISHING_PATTERNS) {
    if (pattern.test(parsedUrl.pathname) || pattern.test(hostname)) {
      score += 45;
      flags.push({
        flag: "Phishing Signature Detected",
        description: `Path or hostname contains deceptive credential harvesting keywords (${pattern.source}).`,
        severity: "danger",
      });
      break;
    }
  }

  // 4. IP-as-hostname check
  if (/^(\d{1,3}\.){3}\d{1,3}$/.test(hostname)) {
    score += 35;
    flags.push({
      flag: "Bare IP Destination",
      description: "Destination URL points directly to an IP address rather than a registered domain name.",
      severity: "warning",
    });
  }

  // 5. Excessive URL length or subdomains
  if (hostname.split(".").length > 4) {
    score += 15;
    flags.push({
      flag: "Deep Subdomain Nesting",
      description: "Unusually high number of subdomains detected, commonly used in impersonation scams.",
      severity: "warning",
    });
  }

  // 6. Live Connectivity, Latency, and Header Inspection
  let statusCode: number | null = null;
  let responseTimeMs: number | null = null;
  let hsts = false;
  let csp = false;
  let xFrameOptions = false;

  if (!options?.skipLivePing) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4000); // 4s timeout
      const startTime = Date.now();

      const response = await fetch(parsedUrl.toString(), {
        method: "HEAD",
        signal: controller.signal,
        redirect: "follow",
        headers: {
          "User-Agent": "TLink-SafetyBot/1.0 (+https://tlink.bond/safety-checker)",
        },
      });

      clearTimeout(timeout);
      responseTimeMs = Date.now() - startTime;
      statusCode = response.status;

      // Check modern security headers
      hsts = response.headers.has("strict-transport-security");
      csp = response.headers.has("content-security-policy");
      xFrameOptions = response.headers.has("x-frame-options");

      if (hsts) {
        score = Math.max(0, score - 10);
        flags.push({
          flag: "HSTS Header Enforced",
          description: "Strict-Transport-Security header is active, enforcing HTTPS.",
          severity: "info",
        });
      }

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
    } catch {
      flags.push({
        flag: "Connection Failed or Timeout",
        description: "Could not reach target destination server within 4 seconds.",
        severity: "warning",
      });
    }
  }

  // Normalize final score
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

  return {
    url: parsedUrl.toString(),
    isSafe: score < 45,
    score,
    riskLevel,
    statusCode,
    responseTimeMs,
    hasSsl,
    threatFlags: flags,
    securityHeaders: { hsts, csp, xFrameOptions },
    recommendation,
  };
}
