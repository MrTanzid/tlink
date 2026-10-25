/**
 * Platform Administrator Access Control Configuration
 * Strict multi-layer security perimeter:
 * Only the designated platform owner/administrator is allowed to access the admin panel.
 */

export const PRIMARY_ADMIN_EMAIL = "mrtanzid.dev@gmail.com";
export const PRIMARY_ADMIN_USER_ID = "147e474c-abb6-4cd4-bab1-9964a7d4ffd0";

/**
 * Returns the list of authorized admin emails normalized to lowercase.
 */
export function getAllowedAdminEmails(): string[] {
  const envList =
    process.env.ADMIN_ALLOWED_EMAILS ||
    process.env.NEXT_PUBLIC_ADMIN_EMAIL;

  const base = [PRIMARY_ADMIN_EMAIL.toLowerCase()];

  if (!envList) {
    return base;
  }

  const configured = envList
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  for (const email of configured) {
    if (!base.includes(email)) {
      base.push(email);
    }
  }

  return base;
}

/**
 * Verifies if an email or user ID belongs strictly to the authorized administrator.
 */
export function isAuthorizedSuperAdmin(
  email?: string | null,
  userId?: string | null
): boolean {
  if (userId && userId === PRIMARY_ADMIN_USER_ID) {
    return true;
  }

  if (!email || typeof email !== "string") {
    return false;
  }

  const normalized = email.trim().toLowerCase();
  const allowed = getAllowedAdminEmails();
  return allowed.includes(normalized);
}

