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
  CopyPlus,
  RotateCw,
  ChevronDown,
  Sparkles,
  TrendingUp,
  MousePointerClick,
  CalendarDays,
  ShieldCheck,
  Globe,
  SlidersHorizontal,
  Smartphone,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { QrGenerator } from "@/components/qr/qr-generator";
import { useToast } from "@/components/ui/toast";
import { formatNumber, truncateUrl } from "@/lib/utils";
import { LinksStatsBar } from "@/components/dashboard/links-stats-bar";
import { LinksTable } from "@/components/dashboard/links-table";
import { LinkHistoryModal } from "@/components/dashboard/link-history-modal";
import type {
  LinkItem,
  LinkHistoryItem,
  OverviewStats,
} from "@/components/dashboard/types";

// Persistent in-memory cache for instant zero-latency loading
interface DashboardMemoryCache {
  links: LinkItem[];
  total: number;
  totalPages: number;
  stats: OverviewStats | null;
  timestamp: number;
}

let memoryCache: DashboardMemoryCache | null = null;

export default function DashboardPage() {
  const [links, setLinks] = React.useState<LinkItem[]>(() => memoryCache?.links || []);
  const [totalLinks, setTotalLinks] = React.useState<number>(() => memoryCache?.total || 0);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState<number>(() => memoryCache?.totalPages || 1);
  const [loading, setLoading] = React.useState<boolean>(() => !memoryCache);
  const [stats, setStats] = React.useState<OverviewStats | null>(() => memoryCache?.stats || null);

  // Filters
  const [searchQuery, setSearchQuery] = React.useState("");
  const [debouncedQuery, setDebouncedQuery] = React.useState("");

  // Debounce search query by 250ms for low-end device CPU efficiency
  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 250);
    return () => clearTimeout(handler);
  }, [searchQuery]);
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [sortBy, setSortBy] = React.useState("created_desc");
  const [quickFilter, setQuickFilter] = React.useState<"all" | "active" | "ab" | "locked" | "issues">("all");
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [batchPinging, setBatchPinging] = React.useState(false);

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
  const [createModalTab, setCreateModalTab] = React.useState<"core" | "targeting" | "social" | "webhook">("core");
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
  const [newIosUrl, setNewIosUrl] = React.useState("");
  const [newAndroidUrl, setNewAndroidUrl] = React.useState("");
  const [newGeoCountry, setNewGeoCountry] = React.useState("");
  const [newGeoUrl, setNewGeoUrl] = React.useState("");
  const [newOgTitle, setNewOgTitle] = React.useState("");
  const [newOgDescription, setNewOgDescription] = React.useState("");
  const [newOgImage, setNewOgImage] = React.useState("");
  const [newWebhookUrl, setNewWebhookUrl] = React.useState("");
  const [creating, setCreating] = React.useState(false);
  const [createError, setCreateError] = React.useState<string | null>(null);

  // Form states for edit
  const [editModalTab, setEditModalTab] = React.useState<"core" | "targeting" | "social" | "webhook">("core");
  const [editTitle, setEditTitle] = React.useState("");
  const [editDestinationUrl, setEditDestinationUrl] = React.useState("");
  const [editStatus, setEditStatus] = React.useState<"active" | "disabled">("active");
  const [editExpiresAt, setEditExpiresAt] = React.useState("");
  const [editMaxClicks, setEditMaxClicks] = React.useState("");
  const [editTags, setEditTags] = React.useState("");
  const [editIosUrl, setEditIosUrl] = React.useState("");
  const [editAndroidUrl, setEditAndroidUrl] = React.useState("");
  const [editGeoCountry, setEditGeoCountry] = React.useState("");
  const [editGeoUrl, setEditGeoUrl] = React.useState("");
  const [editOgTitle, setEditOgTitle] = React.useState("");
  const [editOgDescription, setEditOgDescription] = React.useState("");
  const [editOgImage, setEditOgImage] = React.useState("");
  const [editWebhookUrl, setEditWebhookUrl] = React.useState("");
  const [editing, setEditing] = React.useState(false);
  const [editError, setEditError] = React.useState<string | null>(null);
  const [testingWebhook, setTestingWebhook] = React.useState(false);

  const [deleting, setDeleting] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const { toast } = useToast();

  // Load links and unified stats summary with search, pagination, and filters
  const fetchLinks = React.useCallback(async (showSkeleton = false) => {
    if (showSkeleton || !memoryCache) {
      setLoading(true);
    }
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: "10",
        sort: sortBy,
        status: statusFilter,
      });
      if (debouncedQuery.trim()) {
        params.set("q", debouncedQuery.trim());
      }

      const res = await fetch(`/api/v1/me/links?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setLinks(data.links || []);
        setTotalLinks(data.total || 0);
        setTotalPages(data.totalPages || 1);
        if (data.stats) {
          setStats(data.stats);
        }
        memoryCache = {
          links: data.links || [],
          total: data.total || 0,
          totalPages: data.totalPages || 1,
          stats: data.stats || null,
          timestamp: Date.now(),
        };
      }
    } catch (err) {
      console.error("Failed to load links:", err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, sortBy, statusFilter, debouncedQuery]);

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
        iosUrl: newIosUrl.trim() || null,
        androidUrl: newAndroidUrl.trim() || null,
        geoTargets: newGeoCountry.trim() && newGeoUrl.trim() ? { [newGeoCountry.trim().toUpperCase()]: newGeoUrl.trim() } : null,
        ogTitle: newOgTitle.trim() || null,
        ogDescription: newOgDescription.trim() || null,
        ogImage: newOgImage.trim() || null,
        webhookUrl: newWebhookUrl.trim() || null,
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
      setNewIosUrl("");
      setNewAndroidUrl("");
      setNewGeoCountry("");
      setNewGeoUrl("");
      setNewOgTitle("");
      setNewOgDescription("");
      setNewOgImage("");
      setNewWebhookUrl("");
      setCreateModalTab("core");

      fetchLinks();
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

  // Open Edit Modal & load advanced metadata
  const openEditModal = async (link: LinkItem) => {
    setActiveLink(link);
    setEditTitle(link.title || "");
    setEditDestinationUrl(link.destinationUrl);
    setEditStatus(link.status === "disabled" ? "disabled" : "active");
    setEditExpiresAt(link.expiresAt ? link.expiresAt.slice(0, 16) : "");
    setEditMaxClicks(link.maxClicks ? link.maxClicks.toString() : "");
    setEditTags((link.tags || []).map((t) => t.name).join(", "));
    setEditIosUrl("");
    setEditAndroidUrl("");
    setEditGeoCountry("");
    setEditGeoUrl("");
    setEditOgTitle("");
    setEditOgDescription("");
    setEditOgImage("");
    setEditWebhookUrl("");
    setEditModalTab("core");
    setEditError(null);
    setEditModalOpen(true);

    // Fetch existing advanced meta
    try {
      const res = await fetch(`/api/v1/me/links/${link.id}`);
      if (res.ok) {
        const data = await res.json();
        if (data.iosUrl) setEditIosUrl(data.iosUrl);
        if (data.androidUrl) setEditAndroidUrl(data.androidUrl);
        if (data.ogTitle) setEditOgTitle(data.ogTitle);
        if (data.ogDescription) setEditOgDescription(data.ogDescription);
        if (data.ogImage) setEditOgImage(data.ogImage);
        if (data.webhookUrl) setEditWebhookUrl(data.webhookUrl);
        if (data.geoTargets) {
          const firstCountry = Object.keys(data.geoTargets)[0];
          if (firstCountry) {
            setEditGeoCountry(firstCountry);
            setEditGeoUrl(data.geoTargets[firstCountry] || "");
          }
        }
      }
    } catch (err) {
      console.warn("Could not load advanced meta for edit:", err);
    }
  };

  // Test Webhook Dispatch
  const handleTestWebhook = async (webhookUrlToTest: string) => {
    if (!webhookUrlToTest.trim()) {
      toast("Please enter a webhook URL first.", "warning");
      return;
    }
    setTestingWebhook(true);
    try {
      const samplePayload = {
        event: "webhook.test",
        message: "TLink test alert! Your webhook is configured properly.",
        timestamp: new Date().toISOString(),
      };
      await fetch(webhookUrlToTest, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(samplePayload),
        mode: "no-cors",
      });
      toast("Test ping dispatched to webhook!", "success");
    } catch {
      toast("Webhook dispatch failed. Check the URL.", "error");
    } finally {
      setTestingWebhook(false);
    }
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
        iosUrl: editIosUrl.trim() || null,
        androidUrl: editAndroidUrl.trim() || null,
        geoTargets: editGeoCountry.trim() && editGeoUrl.trim() ? { [editGeoCountry.trim().toUpperCase()]: editGeoUrl.trim() } : null,
        ogTitle: editOgTitle.trim() || null,
        ogDescription: editOgDescription.trim() || null,
        ogImage: editOgImage.trim() || null,
        webhookUrl: editWebhookUrl.trim() || null,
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
              } else {
        toast("Failed to delete link.", "error");
      }
    } catch {
      toast("Network failure while deleting link.", "error");
    } finally {
      setDeleting(false);
    }
  };

  // Duplicate Link Settings (1-Click Clone)
  const handleDuplicateLink = (link: LinkItem) => {
    setNewUrl(link.destinationUrl);
    setNewTitle(link.title ? `${link.title} (Copy)` : `${link.shortCode}-copy`);
    setNewCustomSlug(`${link.shortCode}-copy`);
    setNewExpiresAt(link.expiresAt ? link.expiresAt.slice(0, 16) : "");
    setNewMaxClicks(link.maxClicks ? link.maxClicks.toString() : "");
    setNewTags((link.tags || []).map((t) => t.name).join(", "));
    setNewIsAbTest(Boolean(link.isAbTest));
    setCreateModalOpen(true);
    toast("Link cloned into creator. Choose an alias slug and save.", "info");
  };

  // On-demand Manual Metrics Refresh
  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    try {
      memoryCache = null;
      await fetchLinks(true);
      toast("Metrics and link statuses synchronized.", "info");
    } finally {
      setTimeout(() => setIsRefreshing(false), 500);
    }
  };

  // Autopilot Batch Health Scan for all visible links
  const handleBatchHealthScan = async () => {
    if (links.length === 0 || batchPinging) return;
    setBatchPinging(true);
    toast(`Autopilot Lite: Pinging ${links.length} destination endpoints...`, "info");
    try {
      await Promise.allSettled(
        links.map((link) =>
          fetch(`/api/v1/links/${link.shortCode}/health`, { method: "POST" })
        )
      );
      await fetchLinks();
      toast("Autopilot batch scan complete.", "success");
    } catch {
      toast("Failed to complete batch scan.", "error");
    } finally {
      setBatchPinging(false);
    }
  };

  // Quick filtered links
  const displayedLinks = React.useMemo(() => {
    if (quickFilter === "all") return links;
    if (quickFilter === "active") return links.filter((l) => l.status === "active");
    if (quickFilter === "ab") return links.filter((l) => l.isAbTest);
    if (quickFilter === "locked") return links.filter((l) => l.hasPassword);
    if (quickFilter === "issues")
      return links.filter(
        (l) => l.lastHealthStatus === "broken" || l.lastHealthStatus === "degraded"
      );
    return links;
  }, [links, quickFilter]);

  // Export CSV
  const handleExportCsv = () => {
    window.location.href = "/api/v1/me/links/export";
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 sm:space-y-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                Link Management
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-mono tabular-nums font-medium bg-surface-2 text-muted-foreground border border-border">
                {stats ? stats.totalLinks : links.length} total
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Create, split-test, monitor autopilot health, and restore versions with zero API limits.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleManualRefresh}
              disabled={isRefreshing}
              title="Sync metrics and statuses"
              className="gap-1.5 text-xs h-9 px-3"
            >
              <RotateCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-palette-lime" : ""}`} aria-hidden="true" />
              <span className="hidden sm:inline">Refresh</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleBatchHealthScan}
              disabled={batchPinging || links.length === 0}
              title="Ping all destinations with Autopilot Lite"
              className="gap-1.5 text-xs h-9 px-3"
            >
              <Activity className={`h-3.5 w-3.5 ${batchPinging ? "animate-spin text-emerald-400" : "text-emerald-400"}`} aria-hidden="true" />
              <span className="hidden sm:inline">Autopilot Scan</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleExportCsv}
              className="gap-1.5 text-xs h-9 px-3"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export CSV</span>
            </Button>

            <Button
              type="button"
              size="sm"
              onClick={() => setCreateModalOpen(true)}
              className="gap-1.5 text-xs h-9 px-4 font-semibold flex-1 sm:flex-initial justify-center"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Create Link</span>
            </Button>
          </div>
        </div>

        <LinksStatsBar stats={stats} />

        {/* Quick Filter Tabs & Search Bar */}
        <div className="space-y-3">
          {/* Quick Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none" role="group" aria-label="Quick link filters">
            <button
              type="button"
              aria-pressed={quickFilter === "all"}
              onClick={() => setQuickFilter("all")}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors tabular-nums ${
                quickFilter === "all"
                  ? "bg-surface-3 text-foreground font-semibold border border-border"
                  : "bg-surface-1 text-muted-foreground hover:bg-surface-2 hover:text-foreground border border-border/60"
              }`}
            >
              All Links ({links.length})
            </button>
            <button
              type="button"
              aria-pressed={quickFilter === "active"}
              onClick={() => setQuickFilter("active")}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
                quickFilter === "active"
                  ? "bg-surface-3 text-emerald-400 font-semibold border border-emerald-500/30"
                  : "bg-surface-1 text-muted-foreground hover:bg-surface-2 hover:text-foreground border border-border/60"
              }`}
            >
              Active Only
            </button>
            <button
              type="button"
              aria-pressed={quickFilter === "ab"}
              onClick={() => setQuickFilter("ab")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
                quickFilter === "ab"
                  ? "bg-surface-3 text-palette-lime font-semibold border border-palette-lime/30"
                  : "bg-surface-1 text-muted-foreground hover:bg-surface-2 hover:text-foreground border border-border/60"
              }`}
            >
              <GitFork className="h-3 w-3" aria-hidden="true" />
              <span>A/B Splits</span>
            </button>
            <button
              type="button"
              aria-pressed={quickFilter === "locked"}
              onClick={() => setQuickFilter("locked")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
                quickFilter === "locked"
                  ? "bg-surface-3 text-amber-400 font-semibold border border-amber-500/30"
                  : "bg-surface-1 text-muted-foreground hover:bg-surface-2 hover:text-foreground border border-border/60"
              }`}
            >
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>Password Protected</span>
            </button>
            <button
              type="button"
              aria-pressed={quickFilter === "issues"}
              onClick={() => setQuickFilter("issues")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
                quickFilter === "issues"
                  ? "bg-surface-3 text-rose-400 font-semibold border border-rose-500/35"
                  : "bg-surface-1 text-muted-foreground hover:bg-surface-2 hover:text-foreground border border-border/60"
              }`}
            >
              <AlertTriangle className="h-3 w-3 text-rose-400" aria-hidden="true" />
              <span>Autopilot Alerts</span>
            </button>
          </div>

          {/* Search & Select Controls */}
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <label htmlFor="dashboard-link-search" className="sr-only">
                Search links by title, code, or URL
              </label>
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" aria-hidden="true" />
              <Input
                id="dashboard-link-search"
                type="search"
                placeholder="Search by title, code, or URL..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-9 text-base sm:text-xs h-10 bg-surface-1 border-border"
              />
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <select
                  aria-label="Filter links by status"
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="h-10 pl-3.5 pr-8 appearance-none rounded-xl border border-border bg-surface-1 text-xs text-foreground cursor-pointer hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="disabled">Disabled</option>
                  <option value="expired">Expired</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" aria-hidden="true" />
              </div>

              <div className="relative">
                <select
                  aria-label="Sort links"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="h-10 pl-3.5 pr-8 appearance-none rounded-xl border border-border bg-surface-1 text-xs text-foreground cursor-pointer hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
                >
                  <option value="created_desc">Newest First</option>
                  <option value="created_asc">Oldest First</option>
                  <option value="clicks_desc">Most Clicks</option>
                  <option value="clicks_asc">Least Clicks</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        <LinksTable
          loading={loading}
          displayedLinks={displayedLinks}
          copiedId={copiedId}
          pingingCode={pingingCode}
          searchQuery={searchQuery}
          statusFilter={statusFilter}
          quickFilter={quickFilter}
          currentPage={currentPage}
          totalPages={totalPages}
          totalLinks={totalLinks}
          onResetQuickFilter={() => setQuickFilter("all")}
          onOpenCreateModal={() => setCreateModalOpen(true)}
          onCopyLink={handleCopyLink}
          onPingHealth={handlePingHealth}
          onOpenQrModal={(link) => {
            setActiveLink(link);
            setQrModalOpen(true);
          }}
          onDuplicateLink={handleDuplicateLink}
          onOpenHistoryModal={openHistoryModal}
          onOpenEditModal={openEditModal}
          onToggleStatus={handleToggleStatus}
          onOpenDeleteModal={(link) => {
            setActiveLink(link);
            setDeleteModalOpen(true);
          }}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* CREATE LINK MODAL */}
      {createModalOpen && (
      <Modal
        isOpen={true}
        onClose={() => setCreateModalOpen(false)}
        title="Create New Short Link"
        description="Generate a high-performance short URL with cutting-edge edge intelligence."
        className="max-w-2xl"
      >
        <form onSubmit={handleCreateSubmit} className="space-y-4">
          {/* Modal Tab Switcher */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-surface-2 border border-border text-xs">
            <button
              type="button"
              onClick={() => setCreateModalTab("core")}
              className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-colors ${
                createModalTab === "core" ? "bg-card text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Core Setup
            </button>
            <button
              type="button"
              onClick={() => setCreateModalTab("targeting")}
              className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-colors ${
                createModalTab === "targeting" ? "bg-card text-palette-lime font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              OS & Geo Routing
            </button>
            <button
              type="button"
              onClick={() => setCreateModalTab("social")}
              className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-colors ${
                createModalTab === "social" ? "bg-card text-sky-400 font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Social Previews
            </button>
            <button
              type="button"
              onClick={() => setCreateModalTab("webhook")}
              className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-colors ${
                createModalTab === "webhook" ? "bg-card text-amber-400 font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Webhooks
            </button>
          </div>

          {/* TAB 1: Core Setup */}
          {createModalTab === "core" && (
            <div className="space-y-4">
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
                    tlink.bond/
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
                  <label htmlFor="create-link-password" className="block text-xs font-semibold text-foreground mb-1">
                    Password Protection (Optional)
                  </label>
                  <Input
                    id="create-link-password"
                    name="password"
                    type="password"
                    placeholder="Lock with password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    autoComplete="new-password"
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
                      <span>50/50 A/B Traffic Splitting (Free)</span>
                    </label>
                    <p className="text-[11px] text-muted-foreground">
                      Split visitors 50/50 between two landing pages to test conversions without paid tools.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={newIsAbTest}
                    onChange={(e) => setNewIsAbTest(e.target.checked)}
                    className="h-4 w-4 rounded border-border text-primary focus:ring-primary cursor-pointer accent-palette-lime"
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
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: OS & Geo Dynamic Routing */}
          {createModalTab === "targeting" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-border p-3.5 bg-surface-2/30 space-y-3">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-palette-lime" />
                  <h4 className="text-xs font-bold text-foreground">Device & OS Dynamic Routing</h4>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  Route visitors based on their operating system. Non-matching devices fall back to the main URL.
                </p>

                <div className="space-y-2.5 pt-1">
                  <div>
                    <label className="block text-[11px] font-semibold text-foreground mb-1">
                      Apple iOS Target URL (iPhone / iPad)
                    </label>
                    <Input
                      placeholder="https://apps.apple.com/app/id123456"
                      value={newIosUrl}
                      onChange={(e) => setNewIosUrl(e.target.value)}
                      className="text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-foreground mb-1">
                      Android Target URL (Google Play / APK)
                    </label>
                    <Input
                      placeholder="https://play.google.com/store/apps/details?id=com.app"
                      value={newAndroidUrl}
                      onChange={(e) => setNewAndroidUrl(e.target.value)}
                      className="text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Geo-Targeting */}
              <div className="rounded-xl border border-border p-3.5 bg-surface-2/30 space-y-3">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-sky-400" />
                  <h4 className="text-xs font-bold text-foreground">Header-Based Geo Targeting</h4>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  Inspects incoming edge country headers (Cloudflare & Vercel) and routes visitors from matching countries to regional stores.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-1">
                  <div className="sm:col-span-1">
                    <label className="block text-[11px] font-semibold text-foreground mb-1">
                      ISO Country
                    </label>
                    <Input
                      placeholder="US, GB, CA..."
                      maxLength={3}
                      value={newGeoCountry}
                      onChange={(e) => setNewGeoCountry(e.target.value.toUpperCase())}
                      className="text-xs uppercase font-mono"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-semibold text-foreground mb-1">
                      Regional Destination URL
                    </label>
                    <Input
                      placeholder="https://example.com/en-us"
                      value={newGeoUrl}
                      onChange={(e) => setNewGeoUrl(e.target.value)}
                      className="text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Social Previews (OpenGraph Customizer) */}
          {createModalTab === "social" && (
            <div className="space-y-4">
              <p className="text-xs text-muted-foreground">
                Customize the preview card shown when your short link is pasted on Twitter/X, Discord, LinkedIn, or WhatsApp.
              </p>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    Social Card Title
                  </label>
                  <Input
                    placeholder="e.g. Exclusive 50% Off Flash Sale"
                    value={newOgTitle}
                    onChange={(e) => setNewOgTitle(e.target.value)}
                    className="text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    Social Card Description
                  </label>
                  <Input
                    placeholder="Brief summary displayed under the card title"
                    value={newOgDescription}
                    onChange={(e) => setNewOgDescription(e.target.value)}
                    className="text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    Preview Banner Image URL (1200x630 recommended)
                  </label>
                  <Input
                    placeholder="https://images.unsplash.com/... or your CDN banner"
                    value={newOgImage}
                    onChange={(e) => setNewOgImage(e.target.value)}
                    className="text-xs"
                  />
                </div>

                {/* Live Card Mockup */}
                <div className="pt-2">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-2">
                    Live Social Card Simulation
                  </span>
                  <div className="rounded-2xl border border-border bg-surface-2 overflow-hidden shadow-xs">
                    {newOgImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={newOgImage}
                        alt="Preview"
                        className="w-full h-36 object-cover bg-surface-3"
                      />
                    ) : (
                      <div className="w-full h-28 bg-surface-3 flex items-center justify-center text-muted-foreground text-xs font-mono">
                        No image URL provided
                      </div>
                    )}
                    <div className="p-3.5 space-y-1">
                      <p className="text-xs font-bold text-foreground truncate">
                        {newOgTitle || newTitle || "Your Link Title Here"}
                      </p>
                      <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                        {newOgDescription || "This is how your link description will render when shared on Discord, Twitter/X, and social apps."}
                      </p>
                      <p className="text-[10px] font-mono text-zinc-500 pt-1">
                        tlink.bond/{newCustomSlug || "short-code"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Webhook Alerts */}
          {createModalTab === "webhook" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-border p-3.5 bg-surface-2/30 space-y-3">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-amber-400" />
                  <h4 className="text-xs font-bold text-foreground">Click Spike & Outage Webhook</h4>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Provide an outbound webhook URL (compatible with Discord, Slack, Telegram, or Zapier). TLink will send an asynchronous JSON payload whenever clicks occur or when Link Autopilot detects an outage.
                </p>

                <div className="space-y-2 pt-1">
                  <label className="block text-xs font-semibold text-foreground">
                    Webhook Destination URL
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="https://discord.com/api/webhooks/... or Slack webhook"
                      value={newWebhookUrl}
                      onChange={(e) => setNewWebhookUrl(e.target.value)}
                      className="text-xs font-mono flex-1"
                    />
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => handleTestWebhook(newWebhookUrl)}
                      disabled={testingWebhook || !newWebhookUrl}
                      className="text-xs"
                    >
                      {testingWebhook ? "Sending..." : "Test Ping"}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {createError && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{createError}</span>
            </div>
          )}

          <div className="pt-2 flex justify-end gap-2 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={() => setCreateModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={creating} className="bg-palette-lime text-black hover:brightness-105 font-semibold">
              Create Link
            </Button>
          </div>
        </form>
      </Modal>
      )}

      {/* EDIT LINK MODAL */}
      {editModalOpen && activeLink && (
      <Modal
        isOpen={true}
        onClose={() => setEditModalOpen(false)}
        title="Edit Link Configuration"
        description="Update routing targets, metadata, tags, and intelligent redirects."
        className="max-w-2xl"
      >
        <form onSubmit={handleEditSubmit} className="space-y-4">
          {/* Modal Tab Switcher */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-surface-2 border border-border text-xs">
            <button
              type="button"
              onClick={() => setEditModalTab("core")}
              className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-colors ${
                editModalTab === "core" ? "bg-card text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Core Setup
            </button>
            <button
              type="button"
              onClick={() => setEditModalTab("targeting")}
              className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-colors ${
                editModalTab === "targeting" ? "bg-card text-palette-lime font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              OS & Geo Routing
            </button>
            <button
              type="button"
              onClick={() => setEditModalTab("social")}
              className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-colors ${
                editModalTab === "social" ? "bg-card text-sky-400 font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Social Previews
            </button>
            <button
              type="button"
              onClick={() => setEditModalTab("webhook")}
              className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-colors ${
                editModalTab === "webhook" ? "bg-card text-amber-400 font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Webhooks
            </button>
          </div>

          {/* TAB 1: Core Setup */}
          {editModalTab === "core" && (
            <div className="space-y-4">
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
            </div>
          )}

          {/* TAB 2: OS & Geo Dynamic Routing */}
          {editModalTab === "targeting" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-border p-3.5 bg-surface-2/30 space-y-3">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-palette-lime" />
                  <h4 className="text-xs font-bold text-foreground">Device & OS Dynamic Routing</h4>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  Route visitors based on their operating system. Non-matching devices fall back to the main destination URL.
                </p>

                <div className="space-y-2.5 pt-1">
                  <div>
                    <label className="block text-[11px] font-semibold text-foreground mb-1">
                      Apple iOS Target URL (iPhone / iPad)
                    </label>
                    <Input
                      placeholder="https://apps.apple.com/app/id123456"
                      value={editIosUrl}
                      onChange={(e) => setEditIosUrl(e.target.value)}
                      className="text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-foreground mb-1">
                      Android Target URL (Google Play / APK)
                    </label>
                    <Input
                      placeholder="https://play.google.com/store/apps/details?id=com.app"
                      value={editAndroidUrl}
                      onChange={(e) => setEditAndroidUrl(e.target.value)}
                      className="text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Geo-Targeting */}
              <div className="rounded-xl border border-border p-3.5 bg-surface-2/30 space-y-3">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-sky-400" />
                  <h4 className="text-xs font-bold text-foreground">Header-Based Geo Targeting</h4>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  Inspects incoming edge country headers and routes visitors from matching countries to regional stores.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-1">
                  <div className="sm:col-span-1">
                    <label className="block text-[11px] font-semibold text-foreground mb-1">
                      ISO Country
                    </label>
                    <Input
                      placeholder="US, GB, CA..."
                      maxLength={3}
                      value={editGeoCountry}
                      onChange={(e) => setEditGeoCountry(e.target.value.toUpperCase())}
                      className="text-xs uppercase font-mono"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-semibold text-foreground mb-1">
                      Regional Destination URL
                    </label>
                    <Input
                      placeholder="https://example.com/en-us"
                      value={editGeoUrl}
                      onChange={(e) => setEditGeoUrl(e.target.value)}
                      className="text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Social Previews (OpenGraph Customizer) */}
          {editModalTab === "social" && (
            <div className="space-y-4">
              <p className="text-xs text-muted-foreground">
                Customize the preview card shown when this short link is pasted on Twitter/X, Discord, LinkedIn, or WhatsApp.
              </p>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    Social Card Title
                  </label>
                  <Input
                    placeholder="e.g. Exclusive 50% Off Flash Sale"
                    value={editOgTitle}
                    onChange={(e) => setEditOgTitle(e.target.value)}
                    className="text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    Social Card Description
                  </label>
                  <Input
                    placeholder="Brief summary displayed under the card title"
                    value={editOgDescription}
                    onChange={(e) => setEditOgDescription(e.target.value)}
                    className="text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    Preview Banner Image URL (1200x630 recommended)
                  </label>
                  <Input
                    placeholder="https://images.unsplash.com/... or your CDN banner"
                    value={editOgImage}
                    onChange={(e) => setEditOgImage(e.target.value)}
                    className="text-xs"
                  />
                </div>

                {/* Live Card Mockup */}
                <div className="pt-2">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-2">
                    Live Social Card Simulation
                  </span>
                  <div className="rounded-2xl border border-border bg-surface-2 overflow-hidden shadow-xs">
                    {editOgImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={editOgImage}
                        alt="Preview"
                        className="w-full h-36 object-cover bg-surface-3"
                      />
                    ) : (
                      <div className="w-full h-28 bg-surface-3 flex items-center justify-center text-muted-foreground text-xs font-mono">
                        No image URL provided
                      </div>
                    )}
                    <div className="p-3.5 space-y-1">
                      <p className="text-xs font-bold text-foreground truncate">
                        {editOgTitle || editTitle || "Your Link Title Here"}
                      </p>
                      <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                        {editOgDescription || "This is how your link description will render when shared on Discord, Twitter/X, and social apps."}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Webhook Alerts */}
          {editModalTab === "webhook" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-border p-3.5 bg-surface-2/30 space-y-3">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-amber-400" />
                  <h4 className="text-xs font-bold text-foreground">Click Spike & Outage Webhook</h4>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Provide an outbound webhook URL (compatible with Discord, Slack, Telegram, or Zapier). TLink will send an asynchronous JSON payload whenever clicks occur or when Link Autopilot detects an outage.
                </p>

                <div className="space-y-2 pt-1">
                  <label className="block text-xs font-semibold text-foreground">
                    Webhook Destination URL
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="https://discord.com/api/webhooks/... or Slack webhook"
                      value={editWebhookUrl}
                      onChange={(e) => setEditWebhookUrl(e.target.value)}
                      className="text-xs font-mono flex-1"
                    />
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => handleTestWebhook(editWebhookUrl)}
                      disabled={testingWebhook || !editWebhookUrl}
                      className="text-xs"
                    >
                      {testingWebhook ? "Sending..." : "Test Ping"}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editError && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{editError}</span>
            </div>
          )}

          <div className="pt-2 flex justify-end gap-2 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={() => setEditModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={editing} className="bg-palette-lime text-black hover:brightness-105 font-semibold">
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>
      )}

      {/* QR CODE MODAL */}
      {qrModalOpen && activeLink && (
      <Modal
        isOpen={true}
        onClose={() => setQrModalOpen(false)}
        title="Custom QR Code"
        description="High-resolution vector SVG and PNG downloads with color customization."
        className="max-w-2xl"
      >
        <QrGenerator initialUrl={activeLink.shortUrl} />
      </Modal>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteModalOpen && activeLink && (
      <Modal
        isOpen={true}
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
      )}

      {/* VERSION HISTORY & UNDO MODAL */}
      <LinkHistoryModal
        isOpen={historyModalOpen}
        onClose={() => setHistoryModalOpen(false)}
        activeLink={activeLink}
        loadingHistory={loadingHistory}
        linkHistory={linkHistory}
        restoringHistoryId={restoringHistoryId}
        onRestoreHistory={handleRestoreHistory}
      />
    </DashboardLayout>
  );
}
