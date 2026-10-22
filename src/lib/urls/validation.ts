import { getAppBaseUrl } from "../utils";

export interface UrlValidationResult {
  isValid: boolean;
  normalizedUrl?: string;
  error?: string;
}

// Private & reserved IP range patterns
const PRIVATE_IP_REGEX = /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[0-1])\.|169\.254\.|0\.0\.0\.0|::1)/i;
const LOCALHOST_REGEX = /^(localhost|.*\.local|.*\.internal|.*\.lan)$/i;

export function validateDestinationUrl(inputUrl: string): UrlValidationResult {
  if (!inputUrl || typeof inputUrl !== "string") {
    return { isValid: false, error: "Please enter a valid URL." };
  }

  const trimmed = inputUrl.trim();

  if (trimmed.length > 2048) {
    return { isValid: false, error: "URL exceeds the maximum length of 2048 characters." };
  }

  // Pre-check for dangerous protocols
  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith("javascript:") ||
    lower.startsWith("data:") ||
    lower.startsWith("file:") ||
    lower.startsWith("vbscript:")
  ) {
    return { isValid: false, error: "Only HTTP and HTTPS URLs are supported." };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    // If user forgot http:// or https://, check if prepending https:// makes it a valid URL
    if (!trimmed.startsWith("http://") && !trimmed.startsWith("https://")) {
      try {
        parsed = new URL(`https://${trimmed}`);
      } catch {
        return { isValid: false, error: "Enter a valid HTTP or HTTPS URL." };
      }
    } else {
      return { isValid: false, error: "Enter a valid HTTP or HTTPS URL." };
    }
  }

  // Only allow http and https protocols
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { isValid: false, error: "Only HTTP and HTTPS URLs are supported." };
  }

  const hostname = parsed.hostname.toLowerCase();

  // Check AWS / cloud metadata IP
  if (hostname === "169.254.169.254") {
    return {
      isValid: false,
      error: "Cloud metadata endpoints cannot be shortened.",
    };
  }

  // SSRF Protection: Check for loopback and private network targets
  if (LOCALHOST_REGEX.test(hostname) || PRIVATE_IP_REGEX.test(hostname)) {
    return {
      isValid: false,
      error: "URLs pointing to localhost or private network addresses are not allowed.",
    };
  }

  // Check against configured domain blocklist
  const blockedEnv = process.env.BLOCKED_DOMAINS || "";
  const blockedList = blockedEnv
    .split(",")
    .map((d) => d.trim().toLowerCase())
    .filter(Boolean);

  if (blockedList.some((blocked) => hostname === blocked || hostname.endsWith(`.${blocked}`))) {
    return {
      isValid: false,
      error: "This destination domain is blocked or restricted.",
    };
  }

  // Prevent self-referencing links to avoid recursive redirect loops
  try {
    const appUrl = new URL(getAppBaseUrl());
    if (parsed.hostname.toLowerCase() === appUrl.hostname.toLowerCase()) {
      return {
        isValid: false,
        error: "Cannot create a short link targeting this shortener domain.",
      };
    }
  } catch {
    // Ignore URL parse error for base URL
  }

  return {
    isValid: true,
    normalizedUrl: parsed.toString(),
  };
}
