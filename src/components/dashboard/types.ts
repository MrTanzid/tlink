export interface LinkTagItem {
  id: string;
  name: string;
  color: string;
}

export interface LinkItem {
  id: string;
  shortCode: string;
  shortUrl: string;
  destinationUrl: string;
  title: string | null;
  status: "active" | "disabled" | "expired" | "suspended";
  expiresAt: string | null;
  startsAt: string | null;
  maxClicks: number | null;
  hasPassword: boolean;
  clickCount: number;
  isAbTest?: boolean;
  lastHealthStatus?: "healthy" | "broken" | "degraded" | "untested";
  lastHealthCheckAt?: string | null;
  createdAt: string;
  tags?: LinkTagItem[];
}

export interface LinkHistoryItem {
  id: string;
  destination_url: string;
  title: string | null;
  changed_at: string;
}

export interface OverviewStats {
  totalLinks: number;
  totalClicks: number;
  last7DaysClicks: number;
  last30DaysClicks: number;
  activeLinks: number;
  inactiveOrExpiredLinks: number;
}
