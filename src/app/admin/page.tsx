"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Users,
  Link2,
  BarChart3,
  AlertTriangle,
  Search,
  Power,
  CheckCircle2,
  XCircle,
  FileText,
  Clock,
  ArrowLeft,
  LifeBuoy,
  RefreshCw,
  ExternalLink,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { formatNumber, formatDate, formatDateTime, truncateUrl } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { isAuthorizedSuperAdmin } from "@/lib/auth/admin-constants";

interface AdminStats {
  totalUsers: number;
  totalLinks: number;
  linksLast24h: number;
  suspendedLinks: number;
  totalClicks: number;
  pendingReports: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  recentAuditEvents: any[];
}

export default function AdminPage() {
  const router = useRouter();
  const supabase = React.useMemo(() => createClient(), []);
  const [tab, setTab] = React.useState<"overview" | "links" | "reports" | "users" | "audit">("overview");
  const [stats, setStats] = React.useState<AdminStats | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [authorized, setAuthorized] = React.useState(false);

  // Lists state
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [linksList, setLinksList] = React.useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [reportsList, setReportsList] = React.useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [usersList, setUsersList] = React.useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [auditList, setAuditList] = React.useState<any[]>([]);

  // Search
  const [searchQuery, setSearchQuery] = React.useState("");

  // Moderation modal
  const [modModalOpen, setModModalOpen] = React.useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedLink, setSelectedLink] = React.useState<any>(null);
  const [modReason, setModReason] = React.useState("");
  const [modStatus, setModStatus] = React.useState<"suspended" | "active">("suspended");
  const [modSubmitting, setModSubmitting] = React.useState(false);

  // Review report modal
  const [reviewModalOpen, setReviewModalOpen] = React.useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedReport, setSelectedReport] = React.useState<any>(null);
  const [reportStatus, setReportStatus] = React.useState<"investigating" | "resolved" | "dismissed">("resolved");
  const [resolutionNotes, setResolutionNotes] = React.useState("");
  const [suspendReportedLink, setSuspendReportedLink] = React.useState(true);
  const [reviewSubmitting, setReviewSubmitting] = React.useState(false);

  const { toast } = useToast();

  // Load stats and check admin authorization
  const fetchStats = React.useCallback(async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user || !isAuthorizedSuperAdmin(user.email, user.id)) {
        setAuthorized(false);
        setLoading(false);
        return;
      }

      const res = await fetch("/api/v1/admin/stats");
      if (res.status === 401 || res.status === 403) {
        setAuthorized(false);
        setLoading(false);
        return;
      }
      if (res.ok) {
        const json = await res.json();
        setStats(json);
        setAuthorized(true);
      } else {
        setAuthorized(false);
      }
    } catch {
      setAuthorized(false);
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  // Fetch Links
  const fetchLinks = React.useCallback(async () => {
    try {
      const q = searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : "";
      const res = await fetch(`/api/v1/admin/links?limit=25${q}`);
      if (res.ok) {
        const json = await res.json();
        setLinksList(json.links || []);
      }
    } catch (err) {
      console.error(err);
    }
  }, [searchQuery]);

  // Fetch Reports
  const fetchReports = React.useCallback(async () => {
    try {
      const res = await fetch("/api/v1/admin/reports");
      if (res.ok) {
        const json = await res.json();
        setReportsList(json.reports || []);
      }
    } catch (err) {
      console.error(err);
    }
  }, []);

  // Fetch Users
  const fetchUsers = React.useCallback(async () => {
    try {
      const q = searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : "";
      const res = await fetch(`/api/v1/admin/users?limit=25${q}`);
      if (res.ok) {
        const json = await res.json();
        setUsersList(json.users || []);
      }
    } catch (err) {
      console.error(err);
    }
  }, [searchQuery]);

  // Fetch Audit Logs
  const fetchAuditLogs = React.useCallback(async () => {
    try {
      const res = await fetch("/api/v1/admin/audit-logs?limit=30");
      if (res.ok) {
        const json = await res.json();
        setAuditList(json.logs || []);
      }
    } catch (err) {
      console.error(err);
    }
  }, []);

  React.useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  React.useEffect(() => {
    if (!authorized) return;
    if (tab === "links") fetchLinks();
    if (tab === "reports") fetchReports();
    if (tab === "users") fetchUsers();
    if (tab === "audit") fetchAuditLogs();
  }, [tab, authorized, fetchLinks, fetchReports, fetchUsers, fetchAuditLogs]);

  // Handle moderate link
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const openModerateModal = (link: any, action: "suspended" | "active") => {
    setSelectedLink(link);
    setModStatus(action);
    setModReason("");
    setModModalOpen(true);
  };

  const submitModerateLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLink) return;

    setModSubmitting(true);
    try {
      const res = await fetch(`/api/v1/admin/links/${selectedLink.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: modStatus,
          reason: modReason.trim() || (modStatus === "suspended" ? "Abuse policy violation" : "Reinstated by admin"),
        }),
      });

      if (res.ok) {
        toast(`Link /${selectedLink.shortCode} status updated to ${modStatus}.`, "success");
        setModModalOpen(false);
        fetchLinks();
        fetchStats();
      } else {
        toast("Failed to update link status.", "error");
      }
    } catch {
      toast("Network error.", "error");
    } finally {
      setModSubmitting(false);
    }
  };

  // Handle Review Report
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const openReviewModal = (report: any) => {
    setSelectedReport(report);
    setReportStatus("resolved");
    setResolutionNotes("");
    setSuspendReportedLink(true);
    setReviewModalOpen(true);
  };

  const submitReviewReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReport) return;

    setReviewSubmitting(true);
    try {
      const res = await fetch(`/api/v1/admin/reports/${selectedReport.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: reportStatus,
          resolutionNotes: resolutionNotes.trim() || null,
          suspendAssociatedLink: suspendReportedLink,
        }),
      });

      if (res.ok) {
        toast("Abuse report updated successfully.", "success");
        setReviewModalOpen(false);
        fetchReports();
        fetchStats();
      } else {
        toast("Failed to update report.", "error");
      }
    } catch {
      toast("Network error.", "error");
    } finally {
      setReviewSubmitting(false);
    }
  };

  // Toggle user suspension
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleToggleUser = async (user: any) => {
    const nextStatus = user.status === "active" ? "suspended" : "active";
    try {
      const res = await fetch(`/api/v1/admin/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: nextStatus,
          reason: `Admin toggle to ${nextStatus}`,
        }),
      });
      if (res.ok) {
        toast(`User status updated to ${nextStatus}.`, "success");
        fetchUsers();
      } else {
        const data = await res.json();
        toast(data.error || "Failed to update user.", "error");
      }
    } catch {
      toast("Network error.", "error");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center p-8 text-xs text-muted-foreground animate-pulse">
          Verifying administrator credentials...
        </main>
        <Footer />
      </div>
    );
  }

  if (!authorized) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center p-8">
          <div className="max-w-md w-full text-center space-y-4 rounded-2xl border border-destructive/20 bg-card p-8">
            <div className="h-12 w-12 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center mx-auto">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h1 className="text-xl font-bold text-foreground">Access Restricted</h1>
            <p className="text-xs text-muted-foreground leading-relaxed">
              This administrative area requires verified Platform Administrator privileges. Your account does not have sufficient permissions.
            </p>
            <div className="pt-2">
              <Link href="/dashboard">
                <Button variant="outline" size="sm">
                  Return to Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <span>Platform Administration</span>
                <Badge variant="warning">Admin Mode</Badge>
              </h1>
              <p className="text-xs text-muted-foreground">
                Trust & safety enforcement, link moderation, user governance, and security audit logs.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/dashboard">
              <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>User Dashboard</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-1 border-b border-border pb-2 overflow-x-auto text-xs">
          {[
            { id: "overview", label: "Overview & Metrics" },
            { id: "links", label: "Link Moderation" },
            { id: "reports", label: `Abuse Reports (${stats?.pendingReports || 0} pending)` },
            { id: "users", label: "User Management" },
            { id: "audit", label: "Audit Logs" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTab(t.id as typeof tab);
                setSearchQuery("");
              }}
              className={`px-3.5 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                tab === t.id
                  ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
              <Card className="p-4 space-y-1">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase">
                  Registered Users
                </span>
                <p className="text-2xl font-extrabold text-foreground">
                  {stats ? formatNumber(stats.totalUsers) : "-"}
                </p>
              </Card>

              <Card className="p-4 space-y-1">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase">
                  Total Links
                </span>
                <p className="text-2xl font-extrabold text-primary">
                  {stats ? formatNumber(stats.totalLinks) : "-"}
                </p>
              </Card>

              <Card className="p-4 space-y-1">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase">
                  Created (24h)
                </span>
                <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  {stats ? formatNumber(stats.linksLast24h) : "-"}
                </p>
              </Card>

              <Card className="p-4 space-y-1">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase">
                  Suspended Links
                </span>
                <p className="text-2xl font-extrabold text-destructive">
                  {stats ? formatNumber(stats.suspendedLinks) : "-"}
                </p>
              </Card>

              <Card className="p-4 space-y-1">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase">
                  Total Clicks
                </span>
                <p className="text-2xl font-extrabold text-foreground">
                  {stats ? formatNumber(stats.totalClicks) : "-"}
                </p>
              </Card>

              <Card className="p-4 space-y-1">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase">
                  Pending Reports
                </span>
                <p className="text-2xl font-extrabold text-amber-500">
                  {stats ? formatNumber(stats.pendingReports) : "-"}
                </p>
              </Card>
            </div>

            {/* Recent Security & Audit Events */}
            <Card className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>Recent Security & Audit Trail</span>
                </h3>
                <button
                  onClick={() => setTab("audit")}
                  className="text-xs text-primary hover:underline font-semibold"
                >
                  View full audit log →
                </button>
              </div>

              <div className="divide-y divide-border rounded-lg border border-border overflow-hidden">
                {!stats || stats.recentAuditEvents.length === 0 ? (
                  <div className="p-4 text-center text-xs text-muted-foreground">
                    No security events recorded yet.
                  </div>
                ) : (
                  stats.recentAuditEvents.map((evt) => (
                    <div key={evt.id} className="p-3.5 bg-card flex items-center justify-between gap-4 text-xs">
                      <div>
                        <span className="font-mono font-semibold text-foreground">{evt.action}</span>
                        <p className="text-muted-foreground text-[11px] mt-0.5">
                          Target: {evt.entity_type} {evt.entity_id ? `(${evt.entity_id.slice(0, 8)}...)` : ""}
                        </p>
                      </div>
                      <span className="text-muted-foreground text-[11px] whitespace-nowrap">
                        {formatDateTime(evt.created_at)}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>
        )}

        {/* TAB 2: LINK MODERATION */}
        {tab === "links" && (
          <div className="space-y-4">
            <div className="flex gap-2 max-w-md">
              <Input
                placeholder="Search link short code, title, or destination..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-xs"
              />
              <Button size="sm" onClick={fetchLinks}>
                Search
              </Button>
            </div>

            <div className="rounded-xl border border-border bg-card overflow-x-auto shadow-xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
                  <tr>
                    <th className="px-4 py-3">Short URL</th>
                    <th className="px-4 py-3">Destination Domain & Target</th>
                    <th className="px-4 py-3">Owner</th>
                    <th className="px-4 py-3">Clicks</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Moderation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {linksList.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                        No links found.
                      </td>
                    </tr>
                  ) : (
                    linksList.map((l) => (
                      <tr key={l.id} className="hover:bg-muted/20">
                        <td className="px-4 py-3 font-mono font-semibold text-primary">
                          <a href={l.shortUrl} target="_blank" rel="noreferrer" className="hover:underline">
                            /{l.shortCode}
                          </a>
                        </td>
                        <td className="px-4 py-3 max-w-xs truncate text-muted-foreground" title={l.destinationUrl}>
                          {l.destinationUrl}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                          {l.ownerName}
                        </td>
                        <td className="px-4 py-3 font-semibold text-foreground">
                          {formatNumber(l.clickCount)}
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant={l.status === "active" ? "success" : "destructive"}>
                            {l.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          {l.status === "suspended" ? (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => openModerateModal(l, "active")}
                              className="text-emerald-600 dark:text-emerald-400 h-7 text-xs"
                            >
                              Reactivate
                            </Button>
                          ) : (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => openModerateModal(l, "suspended")}
                              className="text-destructive h-7 text-xs"
                            >
                              Suspend Link
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: ABUSE REPORTS */}
        {tab === "reports" && (
          <div className="space-y-4">
            <div className="rounded-xl border border-border bg-card overflow-x-auto shadow-xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
                  <tr>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Reported URL</th>
                    <th className="px-4 py-3">Reason</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3">Reporter</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {reportsList.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                        No abuse reports submitted.
                      </td>
                    </tr>
                  ) : (
                    reportsList.map((r) => (
                      <tr key={r.id} className="hover:bg-muted/20">
                        <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                          {formatDate(r.created_at)}
                        </td>
                        <td className="px-4 py-3 font-mono font-medium max-w-xs truncate text-primary">
                          {r.reported_url}
                        </td>
                        <td className="px-4 py-3 font-semibold uppercase text-[10px] text-foreground">
                          {r.reason}
                        </td>
                        <td className="px-4 py-3 max-w-xs truncate text-muted-foreground">
                          {r.description || "No comment"}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {r.reporter_email || "Anonymous"}
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant={r.status === "pending" ? "warning" : "default"}>
                            {r.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openReviewModal(r)}
                            className="h-7 text-xs"
                          >
                            Review
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: USER MANAGEMENT */}
        {tab === "users" && (
          <div className="space-y-4">
            <div className="flex gap-2 max-w-md">
              <Input
                placeholder="Search user display name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-xs"
              />
              <Button size="sm" onClick={fetchUsers}>
                Search
              </Button>
            </div>

            <div className="rounded-xl border border-border bg-card overflow-x-auto shadow-xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
                  <tr>
                    <th className="px-4 py-3">User ID</th>
                    <th className="px-4 py-3">Display Name</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Joined Date</th>
                    <th className="px-4 py-3 text-right">Status Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {usersList.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                        No registered users found.
                      </td>
                    </tr>
                  ) : (
                    usersList.map((u) => (
                      <tr key={u.id} className="hover:bg-muted/20">
                        <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground">
                          {u.id.slice(0, 12)}...
                        </td>
                        <td className="px-4 py-3 font-semibold text-foreground">
                          {u.display_name || "Anonymous User"}
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant={u.role === "admin" ? "warning" : "default"}>
                            {u.role}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant={u.status === "active" ? "success" : "destructive"}>
                            {u.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                          {formatDate(u.created_at)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleToggleUser(u)}
                            className={`h-7 text-xs ${
                              u.status === "active" ? "text-destructive" : "text-emerald-500"
                            }`}
                          >
                            {u.status === "active" ? "Suspend Account" : "Reinstate Account"}
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: AUDIT LOGS */}
        {tab === "audit" && (
          <div className="space-y-4">
            <div className="rounded-xl border border-border bg-card overflow-x-auto shadow-xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
                  <tr>
                    <th className="px-4 py-3">Timestamp</th>
                    <th className="px-4 py-3">Action</th>
                    <th className="px-4 py-3">Entity Type</th>
                    <th className="px-4 py-3">Entity ID</th>
                    <th className="px-4 py-3">Actor User</th>
                    <th className="px-4 py-3">Metadata</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {auditList.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                        No audit events recorded yet.
                      </td>
                    </tr>
                  ) : (
                    auditList.map((log) => (
                      <tr key={log.id} className="hover:bg-muted/20">
                        <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                          {formatDateTime(log.created_at)}
                        </td>
                        <td className="px-4 py-3 font-mono font-semibold text-foreground">
                          {log.action}
                        </td>
                        <td className="px-4 py-3 font-semibold uppercase text-[10px] text-primary">
                          {log.entity_type}
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground">
                          {log.entity_id ? log.entity_id.slice(0, 10) + "..." : "-"}
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground">
                          {log.actor_user_id ? log.actor_user_id.slice(0, 10) + "..." : "System"}
                        </td>
                        <td className="px-4 py-3 max-w-xs truncate font-mono text-[11px] text-muted-foreground">
                          {JSON.stringify(log.metadata || {})}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* MODERATE LINK MODAL */}
      <Modal
        isOpen={modModalOpen}
        onClose={() => setModModalOpen(false)}
        title={modStatus === "suspended" ? "Suspend Abusive Link" : "Reactivate Short Link"}
        description={`Perform moderation on /${selectedLink?.shortCode}`}
      >
        <form onSubmit={submitModerateLink} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Moderation Reason <span className="text-destructive">*</span>
            </label>
            <Input
              placeholder="e.g. Phishing destination reported or Terms violation"
              value={modReason}
              onChange={(e) => setModReason(e.target.value)}
              required
              autoFocus
            />
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            {modStatus === "suspended"
              ? "Suspending this link will immediately halt all visitor redirects and display a Trust & Safety warning page."
              : "Reactivating this link will resume standard visitor redirection."}
          </p>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setModModalOpen(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant={modStatus === "suspended" ? "destructive" : "primary"}
              isLoading={modSubmitting}
            >
              Confirm {modStatus === "suspended" ? "Suspension" : "Reactivation"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* REVIEW REPORT MODAL */}
      <Modal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        title="Review Abuse Report"
        description={`Reported URL: ${selectedReport?.reported_url}`}
      >
        <form onSubmit={submitReviewReport} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Review Status
            </label>
            <select
              value={reportStatus}
              onChange={(e) =>
                setReportStatus(e.target.value as "investigating" | "resolved" | "dismissed")
              }
              className="w-full h-10 px-3 rounded-lg border border-border bg-card text-xs text-foreground"
            >
              <option value="resolved">Resolved (Violation confirmed)</option>
              <option value="investigating">Under Investigation</option>
              <option value="dismissed">Dismissed (False alarm)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Resolution Notes
            </label>
            <textarea
              rows={3}
              placeholder="Document the investigation findings..."
              value={resolutionNotes}
              onChange={(e) => setResolutionNotes(e.target.value)}
              className="w-full rounded-lg border border-border bg-background p-2.5 text-xs text-foreground"
            />
          </div>

          {selectedReport?.link_id && (
            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-foreground">
              <input
                type="checkbox"
                checked={suspendReportedLink}
                onChange={(e) => setSuspendReportedLink(e.target.checked)}
                className="rounded border-border text-primary"
              />
              <span>Also suspend the associated short link immediately</span>
            </label>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setReviewModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={reviewSubmitting}>
              Save Review Decision
            </Button>
          </div>
        </form>
      </Modal>

      <Footer />
    </div>
  );
}

