import crypto from "crypto";

const CODE_CHARSET = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const DEFAULT_CODE_LENGTH = 7;

export const RESERVED_SLUGS = new Set([
  "admin",
  "api",
  "dashboard",
  "login",
  "signup",
  "sign-in",
  "sign-up",
  "register",
  "logout",
  "auth",
  "reset-password",
  "forgot-password",
  "url-shortener",
  "qr-code-generator",
  "bulk-url-shortener",
  "utm-builder",
  "features",
  "about",
  "contact",
  "help",
  "faq",
  "privacy",
  "terms",
  "report-abuse",
  "expired",
  "disabled",
  "suspended",
  "settings",
  "profile",
  "analytics",
  "pricing",
  "docs",
  "documentation",
  "favicon.ico",
  "robots.txt",
  "sitemap.xml",
  "ads.txt",
  "BingSiteAuth.xml",
  "indexnow",
  "yandex_76b3bfe36cccf0fe.html",
  "manifest.json",
  "assets",
  "static",
  "_next",
  "public",
  "webhook",
  "verify",
  "preview",
  // Internationalization / localized language prefixes
  "en",
  "es",
  "ja",
  "fr",
  "de",
  "pt",
  "ko",
  "it",
]);

/**
 * Generate a cryptographically secure random short code.
 */
export function generateShortCode(length: number = DEFAULT_CODE_LENGTH): string {
  const bytes = crypto.randomBytes(length);
  let result = "";
  const charsetLength = CODE_CHARSET.length;

  for (let i = 0; i < length; i++) {
    result += CODE_CHARSET[bytes[i] % charsetLength];
  }

  // If by extreme coincidence the generated code matches a reserved word, regenerate
  if (isReservedSlug(result)) {
    return generateShortCode(length);
  }

  return result;
}

/**
 * Check if a slug is a reserved system or routing word.
 */
export function isReservedSlug(slug: string): boolean {
  if (!slug) return false;
  return RESERVED_SLUGS.has(slug.toLowerCase().trim());
}

export interface SlugValidationResult {
  isValid: boolean;
  error?: string;
  normalizedSlug?: string;
}

/**
 * Validate user-provided custom alias/slug.
 */
export function validateCustomSlug(slug: string): SlugValidationResult {
  if (!slug || typeof slug !== "string") {
    return { isValid: false, error: "Custom alias cannot be empty." };
  }

  const trimmed = slug.trim();

  if (trimmed.length < 3) {
    return { isValid: false, error: "Custom alias must be at least 3 characters long." };
  }

  if (trimmed.length > 64) {
    return { isValid: false, error: "Custom alias must be 64 characters or fewer." };
  }

  // Only allow alphanumeric characters, hyphens, and underscores
  const validPattern = /^[a-zA-Z0-9-_]+$/;
  if (!validPattern.test(trimmed)) {
    return {
      isValid: false,
      error: "Custom alias can only contain letters, numbers, hyphens (-), and underscores (_).",
    };
  }

  if (isReservedSlug(trimmed)) {
    return {
      isValid: false,
      error: `'${trimmed}' is a reserved system path. Please choose another alias.`,
    };
  }

  return {
    isValid: true,
    normalizedSlug: trimmed,
  };
}

