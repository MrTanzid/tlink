export type UserRole = "user" | "admin";
export type AccountStatus = "active" | "suspended";
export type LinkStatus = "active" | "disabled" | "expired" | "suspended";
export type HealthStatus = "healthy" | "broken" | "degraded" | "unchecked";
export type ReportStatus = "pending" | "investigating" | "resolved" | "dismissed";

export interface Profile {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  status: AccountStatus;
  created_at: string;
  updated_at: string;
}

export interface Folder {
  id: string;
  owner_id: string;
  name: string;
  color: string;
  created_at: string;
}

export interface LinkVariant {
  id: string;
  link_id: string;
  destination_url: string;
  label: string;
  weight: number;
  click_count: number;
  created_at: string;
}

export interface LinkHistory {
  id: string;
  link_id: string;
  destination_url: string;
  title: string | null;
  changed_at: string;
  changed_by: string | null;
  version: number;
}

export interface LinkHealthCheck {
  id: string;
  link_id: string;
  status_code: number | null;
  response_time_ms: number | null;
  is_healthy: boolean;
  error_message: string | null;
  checked_at: string;
}

export interface Link {
  id: string;
  owner_id: string | null;
  folder_id: string | null;
  guest_token_hash: string | null;
  domain_id: string | null;
  short_code: string;
  destination_url: string;
  title: string | null;
  status: LinkStatus;
  expires_at: string | null;
  starts_at: string | null;
  max_clicks: number | null;
  password_hash: string | null;
  is_ab_test: boolean;
  is_monitored: boolean;
  last_health_status: HealthStatus;
  last_health_check_at: string | null;
  click_count: number;
  created_at: string;
  updated_at: string;
  last_clicked_at: string | null;
  tags?: Tag[];
  variants?: LinkVariant[];
  history?: LinkHistory[];
}

export interface ClickEvent {
  id: string;
  link_id: string;
  variant_id: string | null;
  clicked_at: string;
  country_code: string | null;
  city_name?: string | null;
  referrer_host: string | null;
  device_type: string | null;
  browser_family: string | null;
  os_family: string | null;
  is_bot: boolean;
}

export interface Tag {
  id: string;
  owner_id: string;
  name: string;
  color: string;
  created_at: string;
}

export interface LinkTag {
  link_id: string;
  tag_id: string;
}

export interface ApiKey {
  id: string;
  owner_id: string;
  name: string;
  key_prefix: string;
  last_used_at: string | null;
  revoked_at: string | null;
  created_at: string;
}

export interface AbuseReport {
  id: string;
  link_id: string | null;
  reported_url: string;
  reason: string;
  description: string | null;
  reporter_email: string | null;
  status: ReportStatus;
  reviewed_by: string | null;
  reviewed_at: string | null;
  resolution_notes: string | null;
  created_at: string;
}

export interface AuditEvent {
  id: string;
  actor_user_id: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface AnalyticsSummary {
  totalClicks: number;
  uniqueVisitors: number;
  todayClicks: number;
  last7DaysClicks: number;
  last30DaysClicks: number;
  avgDailyClicks: number;
  clicksOverTime: { date: string; clicks: number }[];
  byLocation?: { location: string; city: string; country: string; countryCode: string; flagEmoji?: string; count: number; percentage: number }[];
  byCity?: { name: string; country: string; countryCode: string; flagEmoji?: string; count: number; percentage: number }[];
  byCountry: { name: string; code?: string; flagEmoji?: string; count: number; percentage: number }[];
  byReferrer: { name: string; count: number; percentage: number }[];
  byDevice: { name: string; count: number; percentage: number }[];
  byBrowser: { name: string; count: number; percentage: number }[];
  byOS: { name: string; count: number; percentage: number }[];
  variants?: { id: string; label: string; destinationUrl: string; weight: number; clicks: number; percentage: number }[];
  smartInsights?: {
    type: "spike" | "drop" | "top_referrer" | "security" | "health" | "tip";
    title: string;
    description: string;
    severity?: "info" | "warning" | "success";
  }[];
}
