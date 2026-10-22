"use client";

import * as React from "react";
import Link from "next/link";
import {
  Link2,
  Plus,
  Search,
  Filter,
  Download,
  Copy,
  Check,
  ExternalLink,
  BarChart3,
  QrCode,
  Edit2,
  Trash2,
  Power,
  Calendar,
  Lock,
  ArrowUpDown,
  Tag as TagIcon,
  AlertCircle,
  Clock,
  Layers,
  History,
  Activity,
  GitFork,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { QrGenerator } from "@/components/qr/qr-generator";
import { useToast } from "@/components/ui/toast";
import { formatNumber, formatDate, truncateUrl } from "@/lib/utils";

interface LinkItem {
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
  tags?: { id: string; name: string; color: string }[];
}

interface LinkHistoryItem {
  id: string;
  destination_url: string;
  title: string | null;
  changed_at: string;
}

interface OverviewStats {
  totalLinks: number;
  totalClicks: number;
  last7DaysClicks: number;
  last30DaysClicks: number;
  activeLinks: number;
  inactiveOrExpiredLinks: number;
}

export default function DashboardPage() {
  const [links, setLinks] = React.useState<LinkItem[]>([]);
  const [totalLinks, setTotalLinks] = React.useState(0);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);
  const [loading, setLoading] = React.useState(true);
  const [stats, setStats] = React.useState<OverviewStats | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [sortBy, setSortBy] = React.useState("created_desc");

  // Modals state
  const [createModalOpen, setCreateModalOpen] = React.useState(false);
  const [editModalOpen, setEditModalOpen] = React.useState(false);
  const [qrModalOpen, setQrModalOpen] = React.useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = React.useState(false);
  const [historyModalOpen, setHistoryModalOpen] = React.useState(false);

  const [activeLink, setActiveLink] = React.useState<LinkItem | null>(null);
  const [linkHistory, setLinkHistory] = React.useState<LinkHistoryItem[]>([]);
  const [loadingHistory, setLoadingHistory] = React.useState(false);
  const [restoringHistoryId, setRestoringHistoryId] = React.useState<string | null>(null);
  const [pingingCode, setPingingCode] = React.useState<string | null>(null);

  // Form states for creation
  const [newUrl, setNewUrl] = React.useState("");
  const [newTitle, setNewTitle] = React.useState("");
  const [newCustomSlug, setNewCustomSlug] = React.useState("");
  const [newExpiresAt, setNewExpiresAt] = React.useState("");
  const [newMaxClicks, setNewMaxClicks] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [newTags, setNewTags] = React.useState("");
  const [newIsAbTest, setNewIsAbTest] = React.useState(false);
  const [newVariantBUrl, setNewVariantBUrl] = React.useState("");
  const [newVariantBWeight, setNewVariantBWeight] = React.useState(50);
  const [creating, setCreating] = React.useState(false);
  const [createError, setCreateError] = React.useState<string | null>(null);

  // Form states for edit
  const [editTitle, setEditTitle] = React.useState("");
  const [editDestinationUrl, setEditDestinationUrl] = React.useState("");
  const [editStatus, setEditStatus] = React.useState<"active" | "disabled">("active");
  const [editExpiresAt, setEditExpiresAt] = React.useState("");
  const [editMaxClicks, setEditMaxClicks] = React.useState("");
  const [editTags, setEditTags] = React.useState("");
  const [editing, setEditing] = React.useState(false);
  const [editError, setEditError] = React.useState<string | null>(null);

  const [deleting, setDeleting] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const { toast } = useToast();

  // Load overview stats
  const fetchOverviewStats = React.useCallback(async () => {
    try {
      const res = await fetch("/api/v1/me/analytics/overview");
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error("Failed to load overview metrics:", err);
    }
  }, []);

  // Load links with search, pagination, and filters
  const fetchLinks = React.useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: "10",
        sort: sortBy,
        status: statusFilter,
      });
      if (searchQuery.trim()) {
        params.set("q", searchQuery.trim());
      }

      const res = await fetch(`/api/v1/me/links?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setLinks(data.links || []);
        setTotalLinks(data.total || 0);
        setTotalPages(data.totalPages || 1);
      }
    } catch (err) {
      console.error("Failed to load links:", err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, sortBy, statusFilter, searchQuery]);

  React.useEffect(() => {
    fetchOverviewStats();
  }, [fetchOverviewStats]);

  React.useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);

  // Handle Copy
  const handleCopyLink = async (link: LinkItem) => {
    await navigator.clipboard.writeText(link.shortUrl);
    setCopiedId(link.id);
    toast("Link copied to clipboard.", "success");
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Handle Create Link
  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError(null);

    if (!newUrl.trim()) {
      setCreateError("Destination URL is required.");
      return;
    }

    setCreating(true);

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const payload: Record<string, any> = {
        url: newUrl.trim(),
        title: newTitle.trim() || null,
        customSlug: newCustomSlug.trim() || null,
        expiresAt: newExpiresAt ? new Date(newExpiresAt).toISOString() : null,
        maxClicks: newMaxClicks ? parseInt(newMaxClicks, 10) : null,
        password: newPassword.trim() || null,
        tags: newTags
          ? newTags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          : undefined,
      };

      if (newIsAbTest && newVariantBUrl.trim()) {
        payload.isAbTest = true;
        payload.variants = [
          {
            destinationUrl: newVariantBUrl.trim(),
            weight: newVariantBWeight,
            label: "Variant B",
          },
        ];
      }

      const res = await fetch("/api/v1/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setCreateError(data.error || "Failed to create short link.");
        setCreating(false);
        return;
      }

      toast("Short link created successfully!", "success");
      setCreateModalOpen(false);

      // Reset form
      setNewUrl("");
      setNewTitle("");
      setNewCustomSlug("");
      setNewExpiresAt("");
      setNewMaxClicks("");
      setNewPassword("");
      setNewTags("");
      setNewIsAbTest(false);
      setNewVariantBUrl("");
      setNewVariantBWeight(50);

      fetchLinks();
      fetchOverviewStats();
    } catch {
      setCreateError("Network error while creating link.");
    } finally {
      setCreating(false);
    }
  };

  // Open History Modal
  const openHistoryModal = async (link: LinkItem) => {
    setActiveLink(link);
    setHistoryModalOpen(true);
    setLoadingHistory(true);
    try {
      const res = await fetch(`/api/v1/me/links/${link.id}/history`);
      if (res.ok) {
        const data = await res.json();
        setLinkHistory(data.history || []);
      } else {
        toast("Failed to load version history.", "error");
      }
    } catch {
      toast("Error loading history snapshot.", "error");
    } finally {
      setLoadingHistory(false);
    }
  };

  // Handle Restore History (1-Click Undo)
  const handleRestoreHistory = async (historyId: string) => {
    if (!activeLink) return;
    setRestoringHistoryId(historyId);
    try {
      const res = await fetch(`/api/v1/me/links/${activeLink.id}/history`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ historyId }),
      });
      const data = await res.json();
      if (res.ok) {
        toast(`Restored destination: ${truncateUrl(data.restoredTo, 35)}`, "success");
        setHistoryModalOpen(false);
        fetchLinks();
      } else {
        toast(data.error || "Failed to restore version.", "error");
      }
    } catch {
      toast("Network error restoring version.", "error");
    } finally {
      setRestoringHistoryId(null);
    }
  };

  // Handle on-demand Autopilot Health Ping
  const handlePingHealth = async (link: LinkItem) => {
    setPingingCode(link.shortCode);
    try {
      const res = await fetch(`/api/v1/links/${link.shortCode}/health`, {
        method: "POST",
      });
      const data = await res.json();
      if (res.ok) {
        toast(
          `Autopilot Ping: Status ${data.statusCode} (${data.responseTimeMs}ms) - ${data.status.toUpperCase()}`,
          data.isHealthy ? "success" : "warning"
        );
        // Optimistically update link status in list
        setLinks((prev) =>
          prev.map((l) =>
            l.id === link.id
              ? {
                  ...l,
                  lastHealthStatus: data.status,
                  lastHealthCheckAt: new Date().toISOString(),
                }
              : l
          )
        );
      } else {
        toast(data.error || "Autopilot check failed.", "error");
      }
    } catch {
      toast("Network failure during health ping.", "error");
    } finally {
      setPingingCode(null);
    }
  };

  // Open Edit Modal
  const openEditModal = (link: LinkItem) => {
    setActiveLink(link);
    setEditTitle(link.title || "");
    setEditDestinationUrl(link.destinationUrl);
    setEditStatus(link.status === "disabled" ? "disabled" : "active");
    setEditExpiresAt(link.expiresAt ? link.expiresAt.slice(0, 16) : "");
    setEditMaxClicks(link.maxClicks ? link.maxClicks.toString() : "");
    setEditTags((link.tags || []).map((t) => t.name).join(", "));
    setEditError(null);
    setEditModalOpen(true);
  };

  // Handle Edit Submit
  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeLink) return;
    setEditError(null);

    setEditing(true);

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const payload: Record<string, any> = {
        title: editTitle.trim() || null,
        destinationUrl: editDestinationUrl.trim(),
        status: editStatus,
        expiresAt: editExpiresAt ? new Date(editExpiresAt).toISOString() : null,
        maxClicks: editMaxClicks ? parseInt(editMaxClicks, 10) : null,
        tags: editTags
          ? editTags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          : [],
      };

      const res = await fetch(`/api/v1/me/links/${activeLink.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setEditError(data.error || "Failed to update link.");
        setEditing(false);
        return;
      }

      toast("Your link has been updated.", "success");
      setEditModalOpen(false);
      fetchLinks();
      fetchOverviewStats();
    } catch {
      setEditError("Network error while updating link.");
    } finally {
      setEditing(false);
    }
  };

  // Toggle active/disabled
  const handleToggleStatus = async (link: LinkItem) => {
    const nextStatus = link.status === "active" ? "disabled" : "active";
    try {
      const res = await fetch(`/api/v1/me/links/${link.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        toast(`Link ${nextStatus === "active" ? "reactivated" : "disabled"}.`, "success");
        fetchLinks();
        fetchOverviewStats();
      } else {
        toast("Failed to update status", "error");
      }
    } catch {
      toast("Network error", "error");
    }
  };

  // Delete Link
  const handleDeleteLink = async () => {
    if (!activeLink) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/v1/me/links/${activeLink.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        toast("Link deleted successfully.", "success");
        setDeleteModalOpen(false);
        fetchLinks();
        fetchOverviewStats();
      } else {
        toast("Failed to delete link.", "error");
      }
    } catch {
      toast("Network failure while deleting link.", "error");
    } finally {
      setDeleting(false);
    }
  };

  // Export CSV
  const handleExportCsv = () => {
    window.location.href = "/api/v1/me/links/export";
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Link Management
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Create, organize, and monitor all your shortened URLs and campaigns.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCsv}
              className="gap-1.5 text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </Button>

            <Button
              size="sm"
              onClick={() => setCreateModalOpen(true)}
              className="gap-1.5 text-xs font-semibold"
            >
              <Plus className="h-4 w-4" />
              <span>Create Link</span>
            </Button>
          </div>
        </div>

        {/* Overview Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Total Links
            </span>
            <p className="text-2xl font-extrabold text-foreground">
              {stats ? formatNumber(stats.totalLinks) : "—"}
            </p>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Total Clicks
            </span>
            <p className="text-2xl font-extrabold text-primary">
              {stats ? formatNumber(stats.totalClicks) : "—"}
            </p>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Clicks (7 Days)
            </span>
            <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {stats ? formatNumber(stats.last7DaysClicks) : "—"}
            </p>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Clicks (30 Days)
            </span>
            <p className="text-2xl font-extrabold text-foreground">
              {stats ? formatNumber(stats.last30DaysClicks) : "—"}
            </p>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Active Links
            </span>
            <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {stats ? formatNumber(stats.activeLinks) : "—"}
            </p>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase">
              Disabled / Expired
            </span>
            <p className="text-2xl font-extrabold text-muted-foreground">
              {stats ? formatNumber(stats.inactiveOrExpiredLinks) : "—"}
            </p>
          </Card>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              type="text"
              placeholder="Search by title, code, or URL..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-9 text-xs"
            />
          </div>

          <div className="flex items-center gap-2">
            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="h-10 px-3 rounded-lg border border-border bg-card text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="disabled">Disabled</option>
              <option value="expired">Expired</option>
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              className="h-10 px-3 rounded-lg border border-border bg-card text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="created_desc">Newest First</option>
              <option value="created_asc">Oldest First</option>
              <option value="clicks_desc">Most Clicks</option>
              <option value="clicks_asc">Least Clicks</option>
            </select>
          </div>
        </div>

        {/* Links Table */}
        <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
                <tr>
                  <th className="px-4 py-3.5">Link Details</th>
                  <th className="px-4 py-3.5">Short URL</th>
                  <th className="px-4 py-3.5">Clicks</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Created</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td className="px-4 py-4 space-y-2">
                        <div className="h-4 bg-muted rounded w-48" />
                        <div className="h-3 bg-muted rounded w-64" />
                      </td>
                      <td className="px-4 py-4">
                        <div className="h-4 bg-muted rounded w-28" />
                      </td>
                      <td className="px-4 py-4">
                        <div className="h-4 bg-muted rounded w-12" />
                      </td>
                      <td className="px-4 py-4">
                        <div className="h-5 bg-muted rounded w-16" />
                      </td>
                      <td className="px-4 py-4">
                        <div className="h-4 bg-muted rounded w-20" />
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="h-7 bg-muted rounded w-28 ml-auto" />
                      </td>
                    </tr>
                  ))
                ) : links.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-16 text-center space-y-3">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground mx-auto">
                        <Link2 className="h-6 w-6" />
                      </div>
                      <h3 className="text-base font-bold text-foreground">No links found</h3>
                      <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                        {searchQuery || statusFilter !== "all"
                          ? "Try adjusting your search query or status filter."
                          : "You haven't shortened any links yet. Create your first link above to get started!"}
                      </p>
                      {!searchQuery && statusFilter === "all" && (
                        <div className="pt-2">
                          <Button size="sm" onClick={() => setCreateModalOpen(true)}>
                            Create Your First Link
                          </Button>
                        </div>
                      )}
                    </td>
                  </tr>
                ) : (
                  links.map((link) => (
                    <tr key={link.id} className="hover:bg-muted/20 transition-colors">
                      {/* Title & Target */}
                      <td className="px-4 py-3.5 max-w-xs sm:max-w-sm">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground text-sm truncate">
                            {link.title || link.shortCode}
                          </span>
                          {link.isAbTest && (
                            <span
                              className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 inline-flex items-center gap-1 shrink-0"
                              title="A/B Traffic Splitting active"
                            >
                              <GitFork className="h-3 w-3" />
                              <span>A/B</span>
                            </span>
                          )}
                          {link.hasPassword && (
                            <span title="Password protected">
                              <Lock className="h-3 w-3 text-amber-500 shrink-0" />
                            </span>
                          )}
                          {link.expiresAt && (
                            <span title={`Expires: ${formatDate(link.expiresAt)}`}>
                              <Clock className="h-3 w-3 text-muted-foreground shrink-0" />
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-muted-foreground truncate mt-0.5" title={link.destinationUrl}>
                          {truncateUrl(link.destinationUrl, 44)}
                        </p>
                        {/* Tags */}
                        {link.tags && link.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            {link.tags.map((t) => (
                              <span
                                key={t.id}
                                className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-primary/10 text-primary border border-primary/20"
                              >
                                {t.name}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>

                      {/* Short URL with copy */}
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <a
                            href={link.shortUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-xs font-semibold text-primary hover:underline"
                          >
                            /{link.shortCode}
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopyLink(link)}
                            className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                            title="Copy link"
                          >
                            {copiedId === link.id ? (
                              <Check className="h-3.5 w-3.5 text-emerald-500" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </td>

                      {/* Total Clicks */}
                      <td className="px-4 py-3.5 whitespace-nowrap font-semibold text-foreground">
                        {formatNumber(link.clickCount)}
                      </td>

                      {/* Status & Autopilot Health */}
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <div className="flex flex-col gap-1 items-start">
                          <Badge
                            variant={
                              link.status === "active"
                                ? "success"
                                : link.status === "disabled"
                                ? "warning"
                                : "destructive"
                            }
                          >
                            {link.status}
                          </Badge>

                          {/* Autopilot health badge */}
                          <div className="inline-flex items-center gap-1 text-[10px]">
                            <span
                              className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border font-medium ${
                                link.lastHealthStatus === "healthy"
                                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                                  : link.lastHealthStatus === "broken"
                                  ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20"
                                  : link.lastHealthStatus === "degraded"
                                  ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                                  : "bg-muted text-muted-foreground border-border"
                              }`}
                              title={
                                link.lastHealthCheckAt
                                  ? `Last ping: ${formatDate(link.lastHealthCheckAt)}`
                                  : "Never pinged by Autopilot"
                              }
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  link.lastHealthStatus === "healthy"
                                    ? "bg-emerald-500 animate-pulse"
                                    : link.lastHealthStatus === "broken"
                                    ? "bg-rose-500"
                                    : link.lastHealthStatus === "degraded"
                                    ? "bg-amber-500"
                                    : "bg-muted-foreground"
                                }`}
                              />
                              <span className="capitalize">{link.lastHealthStatus || "Untested"}</span>
                            </span>

                            <button
                              type="button"
                              onClick={() => handlePingHealth(link)}
                              disabled={pingingCode === link.shortCode}
                              title="Ping Destination with Autopilot Lite"
                              className="p-1 rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-colors disabled:opacity-50"
                            >
                              <Activity
                                className={`h-3 w-3 ${
                                  pingingCode === link.shortCode ? "animate-spin text-primary" : ""
                                }`}
                              />
                            </button>
                          </div>
                        </div>
                      </td>

                      {/* Created date */}
                      <td className="px-4 py-3.5 whitespace-nowrap text-muted-foreground">
                        {formatDate(link.createdAt)}
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1">
                          <Link href={`/dashboard/links/${link.id}/analytics`}>
                            <Button
                              variant="ghost"
                              size="icon"
                              title="Smart Analytics & Insights"
                              className="h-8 w-8 text-primary"
                            >
                              <BarChart3 className="h-4 w-4" />
                            </Button>
                          </Link>

                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openHistoryModal(link)}
                            title="Undo & Version History"
                            className="h-8 w-8 text-amber-500 hover:text-amber-600"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setActiveLink(link);
                              setQrModalOpen(true);
                            }}
                            title="View QR Code"
                            className="h-8 w-8 text-indigo-500"
                          >
                            <QrCode className="h-4 w-4" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openEditModal(link)}
                            title="Edit Link"
                            className="h-8 w-8"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleToggleStatus(link)}
                            title={link.status === "active" ? "Disable Link" : "Reactivate Link"}
                            className="h-8 w-8 text-amber-500"
                          >
                            <Power className="h-3.5 w-3.5" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setActiveLink(link);
                              setDeleteModalOpen(true);
                            }}
                            title="Delete Link"
                            className="h-8 w-8 text-rose-500 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-card text-xs text-muted-foreground">
              <span>
                Showing page <span className="font-semibold text-foreground">{currentPage}</span> of{" "}
                <span className="font-semibold text-foreground">{totalPages}</span> ({totalLinks} links total)
              </span>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="h-8 px-2.5 text-xs"
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="h-8 px-2.5 text-xs"
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CREATE LINK MODAL */}
      <Modal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="Create New Short Link"
        description="Generate a trackable short URL with custom configuration."
      >
        <form onSubmit={handleCreateSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              Destination URL <span className="text-destructive">*</span>
            </label>
            <Input
              type="text"
              placeholder="https://example.com/target-page"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              Link Title (Optional)
            </label>
            <Input
              placeholder="e.g. Portfolio Website or Q4 Promo"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              Custom Alias / Slug (Optional)
            </label>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-mono bg-muted px-2.5 py-2 rounded-lg border border-border">
                tlink.app/
              </span>
              <Input
                placeholder="custom-slug"
                value={newCustomSlug}
                onChange={(e) => setNewCustomSlug(e.target.value)}
                className="font-mono text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Expiration Date (Optional)
              </label>
              <Input
                type="datetime-local"
                value={newExpiresAt}
                onChange={(e) => setNewExpiresAt(e.target.value)}
                className="text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Maximum Clicks (Optional)
              </label>
              <Input
                type="number"
                min={1}
                placeholder="e.g. 500"
                value={newMaxClicks}
                onChange={(e) => setNewMaxClicks(e.target.value)}
                className="text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Password Protection (Optional)
              </label>
              <Input
                type="password"
                placeholder="Lock with password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Tags (Comma-separated)
              </label>
              <Input
                placeholder="marketing, twitter, 2026"
                value={newTags}
                onChange={(e) => setNewTags(e.target.value)}
                className="text-xs"
              />
            </div>
          </div>

          {/* A/B Traffic Splitting */}
          <div className="rounded-xl border border-border p-3.5 bg-muted/20 space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <label className="text-xs font-bold text-foreground flex items-center gap-1.5 cursor-pointer">
                  <GitFork className="h-3.5 w-3.5 text-indigo-500" />
                  <span>A/B Traffic Splitting (Free)</span>
                </label>
                <p className="text-[11px] text-muted-foreground">
                  Split visitors 50/50 between two landing pages to test conversions without paid tools.
                </p>
              </div>
              <input
                type="checkbox"
                checked={newIsAbTest}
                onChange={(e) => setNewIsAbTest(e.target.checked)}
                className="h-4 w-4 rounded border-border text-primary focus:ring-primary cursor-pointer"
              />
            </div>

            {newIsAbTest && (
              <div className="pt-2 border-t border-border space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-foreground mb-1">
                    Variant B Destination URL <span className="text-destructive">*</span>
                  </label>
                  <Input
                    type="text"
                    placeholder="https://example.com/landing-page-b"
                    value={newVariantBUrl}
                    onChange={(e) => setNewVariantBUrl(e.target.value)}
                    required={newIsAbTest}
                    className="text-xs"
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Traffic Split: 50% Variant A / 50% Variant B</span>
                  <Badge variant="outline" className="text-[10px] text-indigo-500 border-indigo-500/20">
                    Even Split
                  </Badge>
                </div>
              </div>
            )}
          </div>

          {createError && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{createError}</span>
            </div>
          )}

          <div className="pt-2 flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setCreateModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={creating}>
              Create Link
            </Button>
          </div>
        </form>
      </Modal>

      {/* EDIT LINK MODAL */}
      <Modal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit Link Configuration"
        description="Update destination URL, title, tags, or expiration settings."
      >
        <form onSubmit={handleEditSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              Destination URL <span className="text-destructive">*</span>
            </label>
            <Input
              type="text"
              value={editDestinationUrl}
              onChange={(e) => setEditDestinationUrl(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              Link Title
            </label>
            <Input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Link Status
              </label>
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value as "active" | "disabled")}
                className="w-full h-10 px-3 rounded-lg border border-border bg-card text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="active">Active</option>
                <option value="disabled">Disabled</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Max Clicks
              </label>
              <Input
                type="number"
                min={1}
                placeholder="Optional limit"
                value={editMaxClicks}
                onChange={(e) => setEditMaxClicks(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              Expiration Date & Time
            </label>
            <Input
              type="datetime-local"
              value={editExpiresAt}
              onChange={(e) => setEditExpiresAt(e.target.value)}
              className="text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              Tags (Comma-separated)
            </label>
            <Input
              value={editTags}
              onChange={(e) => setEditTags(e.target.value)}
              placeholder="campaign, social, client"
            />
          </div>

          {editError && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{editError}</span>
            </div>
          )}

          <div className="pt-2 flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setEditModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={editing}>
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      {/* QR CODE MODAL */}
      <Modal
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        title="Custom QR Code"
        description="High-resolution vector SVG and PNG downloads with color customization."
        className="max-w-2xl"
      >
        {activeLink && <QrGenerator initialUrl={activeLink.shortUrl} />}
      </Modal>

      {/* DELETE CONFIRMATION MODAL */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Short Link?"
        description="Are you sure you want to permanently delete this link?"
      >
        <div className="space-y-4">
          <p className="text-xs text-muted-foreground leading-relaxed">
            This action cannot be undone. Visitors to{" "}
            <span className="font-mono font-semibold text-foreground">{activeLink?.shortUrl}</span> will
            no longer be redirected, and historical click analytics will be permanently erased.
          </p>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteLink}
              isLoading={deleting}
            >
              Delete Link
            </Button>
          </div>
        </div>
      </Modal>

      {/* VERSION HISTORY & UNDO MODAL */}
      <Modal
        isOpen={historyModalOpen}
        onClose={() => setHistoryModalOpen(false)}
        title="Link Version History & 1-Click Undo"
        description="Every destination update creates an automatic snapshot. Restore any earlier destination without paying for premium services."
        className="max-w-xl"
      >
        <div className="space-y-4">
          {activeLink && (
            <div className="p-3 rounded-lg bg-muted/40 border border-border text-xs space-y-1">
              <span className="font-semibold text-foreground">Current Active Destination:</span>
              <p className="font-mono text-primary text-[11px] break-all">{activeLink.destinationUrl}</p>
            </div>
          )}

          {loadingHistory ? (
            <div className="py-8 text-center text-xs text-muted-foreground animate-pulse">
              Loading version history snapshots...
            </div>
          ) : linkHistory.length === 0 ? (
            <div className="py-8 text-center space-y-2 border border-dashed border-border rounded-xl">
              <History className="h-6 w-6 text-muted-foreground mx-auto" />
              <p className="text-xs font-semibold text-foreground">No previous versions yet</p>
              <p className="text-[11px] text-muted-foreground max-w-xs mx-auto">
                This link is currently on its initial version. Whenever you edit the destination URL, previous snapshots will appear here with instant 1-click restore.
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {linkHistory.map((h, idx) => (
                <div
                  key={h.id}
                  className="p-3.5 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors flex items-start justify-between gap-3 text-xs"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px]">
                        Version #{linkHistory.length - idx}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground">
                        {formatDate(h.changed_at)}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-foreground truncate max-w-sm" title={h.destination_url}>
                      {h.destination_url}
                    </p>
                  </div>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleRestoreHistory(h.id)}
                    disabled={restoringHistoryId === h.id}
                    className="gap-1.5 shrink-0 text-xs h-8 font-medium"
                  >
                    <RotateCcw className={`h-3 w-3 ${restoringHistoryId === h.id ? "animate-spin" : ""}`} />
                    <span>{restoringHistoryId === h.id ? "Restoring..." : "Restore"}</span>
                  </Button>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-end pt-2">
            <Button variant="outline" onClick={() => setHistoryModalOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
