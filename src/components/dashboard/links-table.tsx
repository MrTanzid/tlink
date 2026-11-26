import Link from "next/link";
import {
  Activity,
  BarChart3,
  Check,
  Clock,
  Copy,
  CopyPlus,
  Edit2,
  ExternalLink,
  GitFork,
  Link2,
  Lock,
  MousePointerClick,
  Power,
  QrCode,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDate, formatNumber, truncateUrl } from "@/lib/utils";
import type { LinkItem } from "./types";

interface LinksTableProps {
  loading: boolean;
  displayedLinks: LinkItem[];
  copiedId: string | null;
  pingingCode: string | null;
  searchQuery: string;
  statusFilter: string;
  quickFilter: string;
  currentPage: number;
  totalPages: number;
  totalLinks: number;
  onResetQuickFilter: () => void;
  onOpenCreateModal: () => void;
  onCopyLink: (link: LinkItem) => void;
  onPingHealth: (link: LinkItem) => void;
  onOpenQrModal: (link: LinkItem) => void;
  onDuplicateLink: (link: LinkItem) => void;
  onOpenHistoryModal: (link: LinkItem) => void;
  onOpenEditModal: (link: LinkItem) => void;
  onToggleStatus: (link: LinkItem) => void;
  onOpenDeleteModal: (link: LinkItem) => void;
  onPageChange: (nextPage: number) => void;
}

function getHealthBadgeClasses(link: LinkItem) {
  if (link.status !== "active") {
    return "bg-surface-2 text-muted-foreground border-border";
  }
  if (link.lastHealthStatus === "broken") {
    return "bg-rose-500/10 text-rose-400 border-rose-500/25";
  }
  if (link.lastHealthStatus === "degraded") {
    return "bg-amber-500/10 text-amber-400 border-amber-500/25";
  }
  return "bg-emerald-500/10 text-emerald-400 border-emerald-500/25";
}

function getHealthDotClass(link: LinkItem) {
  if (link.status !== "active") return "bg-zinc-500";
  if (link.lastHealthStatus === "broken") return "bg-rose-400";
  if (link.lastHealthStatus === "degraded") return "bg-amber-400";
  return "bg-emerald-400";
}

function getHealthLabel(link: LinkItem) {
  if (link.status !== "active") return link.status;
  if (link.lastHealthStatus && link.lastHealthStatus !== "healthy") {
    return link.lastHealthStatus;
  }
  return "Healthy";
}

export function LinksTable({
  loading,
  displayedLinks,
  copiedId,
  pingingCode,
  searchQuery,
  statusFilter,
  quickFilter,
  currentPage,
  totalPages,
  totalLinks,
  onResetQuickFilter,
  onOpenCreateModal,
  onCopyLink,
  onPingHealth,
  onOpenQrModal,
  onDuplicateLink,
  onOpenHistoryModal,
  onOpenEditModal,
  onToggleStatus,
  onOpenDeleteModal,
  onPageChange,
}: LinksTableProps) {
  const hasFilters =
    Boolean(searchQuery) || statusFilter !== "all" || quickFilter !== "all";

  return (
    <div className="rounded-2xl border border-border bg-surface-1 overflow-hidden">
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-surface-2 border-b border-border text-muted-foreground uppercase text-[11px] font-mono tracking-wider font-semibold">
            <tr>
              <th className="px-4 py-3.5">Link Details</th>
              <th className="px-4 py-3.5">Short URL</th>
              <th className="px-4 py-3.5">Clicks</th>
              <th className="px-4 py-3.5">Status &amp; Health</th>
              <th className="px-4 py-3.5">Created</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td className="px-4 py-4 space-y-2">
                    <div className="h-4 bg-surface-2 rounded w-48" />
                    <div className="h-3 bg-surface-2/70 rounded w-64" />
                  </td>
                  <td className="px-4 py-4">
                    <div className="h-4 bg-surface-2 rounded w-28" />
                  </td>
                  <td className="px-4 py-4">
                    <div className="h-4 bg-surface-2 rounded w-12" />
                  </td>
                  <td className="px-4 py-4">
                    <div className="h-5 bg-surface-2 rounded w-16" />
                  </td>
                  <td className="px-4 py-4">
                    <div className="h-4 bg-surface-2 rounded w-20" />
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="h-7 bg-surface-2 rounded w-28 ml-auto" />
                  </td>
                </tr>
              ))
            ) : displayedLinks.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-16 text-center space-y-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-2 text-muted-foreground mx-auto border border-border">
                    <Link2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="text-base font-bold text-foreground">No links found</h2>
                  <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                    {hasFilters
                      ? "No links match the selected filter or search term. Try clearing active filters."
                      : "You have not shortened any links yet."}
                  </p>
                  {quickFilter !== "all" && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={onResetQuickFilter}
                      className="text-xs"
                    >
                      Show All Links
                    </Button>
                  )}
                  {!hasFilters && (
                    <div className="pt-2">
                      <Button type="button" size="sm" onClick={onOpenCreateModal} className="font-semibold">
                        Create Your First Link
                      </Button>
                    </div>
                  )}
                </td>
              </tr>
            ) : (
              displayedLinks.map((link) => (
                <tr key={link.id} className="hover:bg-surface-2/40 transition-colors">
                  {/* Title & Target */}
                  <td className="px-4 py-3.5 max-w-xs sm:max-w-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-foreground text-sm truncate">
                        {link.title || link.shortCode}
                      </span>
                      {link.isAbTest && (
                        <span
                          className="px-1.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-surface-2 text-palette-lime border border-border inline-flex items-center gap-1 shrink-0"
                          title="50/50 A/B Traffic Splitting active"
                        >
                          <GitFork className="h-3 w-3" aria-hidden="true" />
                          <span>A/B</span>
                        </span>
                      )}
                      {link.hasPassword && (
                        <span title="Password protected" aria-label="Password protected">
                          <Lock className="h-3.5 w-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                        </span>
                      )}
                      {link.expiresAt && (
                        <span title={`Expires: ${formatDate(link.expiresAt)}`} aria-label={`Expires ${formatDate(link.expiresAt)}`}>
                          <Clock className="h-3.5 w-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground truncate mt-0.5" title={link.destinationUrl}>
                      {truncateUrl(link.destinationUrl, 44)}
                    </p>
                    {link.tags && link.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {link.tags.map((t) => (
                          <span
                            key={t.id}
                            className="px-1.5 py-0.5 rounded text-[11px] font-medium bg-palette-lime/10 text-palette-lime border border-palette-lime/25"
                          >
                            {t.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </td>

                  {/* Short URL */}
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
                        onClick={() => onCopyLink(link)}
                        aria-label={`Copy short link ${link.shortCode}`}
                        className="p-1.5 rounded-md hover:bg-surface-2 text-muted-foreground hover:text-foreground transition-colors"
                        title="Copy short link"
                      >
                        {copiedId === link.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                      <a
                        href={link.shortUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open short link ${link.shortCode} in new tab`}
                        className="p-1.5 rounded-md hover:bg-surface-2 text-muted-foreground hover:text-foreground transition-colors"
                        title="Test short link in new tab"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </td>

                  {/* Total Clicks */}
                  <td className="px-4 py-3.5 whitespace-nowrap font-mono tabular-nums font-bold text-foreground">
                    {formatNumber(link.clickCount)}
                  </td>

                  {/* Status & Autopilot Health */}
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <div
                        className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-mono font-medium border ${getHealthBadgeClasses(
                          link
                        )}`}
                        title={
                          link.status !== "active"
                            ? `Status: ${link.status}`
                            : `Destination: ${link.lastHealthStatus || "healthy"}${
                                link.lastHealthCheckAt ? ` (checked ${formatDate(link.lastHealthCheckAt)})` : ""
                              }`
                        }
                      >
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${getHealthDotClass(link)}`} />
                        <span className="capitalize text-[11px] font-semibold tracking-tight">
                          {getHealthLabel(link)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onPingHealth(link)}
                        disabled={pingingCode === link.shortCode}
                        aria-label={`Ping destination for ${link.shortCode}`}
                        title="Ping destination server"
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-palette-lime hover:bg-surface-2 transition-colors disabled:opacity-50"
                      >
                        <Activity
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 ${
                            pingingCode === link.shortCode ? "animate-spin text-palette-lime" : ""
                          }`}
                        />
                      </button>
                    </div>
                  </td>

                  {/* Created date */}
                  <td className="px-4 py-3.5 whitespace-nowrap text-muted-foreground font-mono tabular-nums text-[11px]">
                    {formatDate(link.createdAt)}
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/dashboard/links/${link.id}/analytics`}
                        aria-label={`View analytics for ${link.shortCode}`}
                        title="Analytics & Insights"
                        className="h-8 w-8 rounded-lg inline-flex items-center justify-center text-palette-lime hover:bg-surface-2 transition-colors"
                      >
                        <BarChart3 className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => onOpenQrModal(link)}
                        aria-label={`Open QR studio for ${link.shortCode}`}
                        title="View Vector QR Code"
                        className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-surface-2 transition-colors"
                      >
                        <QrCode className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDuplicateLink(link)}
                        aria-label={`Duplicate settings from ${link.shortCode}`}
                        title="Duplicate Link Settings"
                        className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-surface-2 transition-colors"
                      >
                        <CopyPlus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenHistoryModal(link)}
                        aria-label={`Open version history for ${link.shortCode}`}
                        title="Version History & Undo"
                        className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-surface-2 transition-colors"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenEditModal(link)}
                        aria-label={`Edit ${link.shortCode}`}
                        title="Edit Link"
                        className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-surface-2 transition-colors"
                      >
                        <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleStatus(link)}
                        aria-label={
                          link.status === "active"
                            ? `Pause ${link.shortCode}`
                            : `Reactivate ${link.shortCode}`
                        }
                        title={link.status === "active" ? "Pause Link" : "Reactivate Link"}
                        className={`h-8 w-8 rounded-lg flex items-center justify-center transition-colors ${
                          link.status === "active"
                            ? "text-muted-foreground hover:text-amber-400 hover:bg-amber-500/10"
                            : "text-amber-400 hover:bg-amber-500/10"
                        }`}
                      >
                        <Power className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenDeleteModal(link)}
                        aria-label={`Delete ${link.shortCode}`}
                        title="Delete Link"
                        className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards View */}
      <div className="md:hidden divide-y divide-border">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-4 bg-surface-2 rounded w-36" />
                <div className="h-5 bg-surface-2 rounded w-14" />
              </div>
              <div className="h-3 bg-surface-2/70 rounded w-48" />
              <div className="h-8 bg-surface-2/60 rounded-xl w-full" />
            </div>
          ))
        ) : displayedLinks.length === 0 ? (
          <div className="p-8 text-center space-y-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-2 text-muted-foreground mx-auto border border-border">
              <Link2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-sm font-bold text-foreground">No links found</h2>
            <p className="text-xs text-muted-foreground max-w-xs mx-auto">
              {hasFilters
                ? "No links match the selected filter or search term."
                : "You have not shortened any links yet."}
            </p>
            {!hasFilters && (
              <Button type="button" size="sm" onClick={onOpenCreateModal} className="font-semibold">
                Create Your First Link
              </Button>
            )}
          </div>
        ) : (
          displayedLinks.map((link) => (
            <div key={link.id} className="p-4 space-y-3 bg-surface-1">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-semibold text-foreground text-sm truncate">
                      {link.title || link.shortCode}
                    </span>
                    {link.isAbTest && (
                      <span className="px-1.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-surface-2 text-palette-lime border border-border">
                        A/B
                      </span>
                    )}
                    {link.hasPassword && <Lock className="h-3 w-3 text-amber-400 shrink-0" aria-hidden="true" />}
                  </div>
                  <p className="text-xs text-muted-foreground truncate mt-0.5" title={link.destinationUrl}>
                    {link.destinationUrl}
                  </p>
                </div>

                <div
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-mono font-medium border shrink-0 ${getHealthBadgeClasses(
                    link
                  )}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${getHealthDotClass(link)}`} />
                  <span className="capitalize font-semibold">{getHealthLabel(link)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-surface-2 border border-border">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="font-mono text-xs font-bold text-primary truncate pr-1">
                    /{link.shortCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => onCopyLink(link)}
                    aria-label={`Copy short link ${link.shortCode}`}
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-surface-1 hover:bg-surface-3 text-muted-foreground hover:text-foreground transition-colors shrink-0"
                    title="Copy short link"
                  >
                    {copiedId === link.id ? (
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                  <a
                    href={link.shortUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open short link ${link.shortCode}`}
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-surface-1 hover:bg-surface-3 text-muted-foreground hover:text-foreground transition-colors shrink-0"
                    title="Open link"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex items-center gap-1.5 font-mono tabular-nums text-xs font-bold text-foreground shrink-0 bg-surface-1 px-2.5 py-2 rounded-lg border border-border">
                  <MousePointerClick className="h-3.5 w-3.5 text-palette-lime" aria-hidden="true" />
                  <span>{formatNumber(link.clickCount)}</span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-1">
                <Link
                  href={`/dashboard/links/${link.id}/analytics`}
                  className="inline-flex items-center justify-center gap-1 h-11 rounded-xl border border-border bg-surface-1 hover:bg-surface-2 text-xs font-medium text-foreground transition-colors"
                >
                  <BarChart3 className="h-3.5 w-3.5 text-palette-lime" aria-hidden="true" />
                  <span>Stats</span>
                </Link>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onOpenQrModal(link)}
                  className="w-full h-11 text-xs gap-1 px-1"
                >
                  <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>QR</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onOpenEditModal(link)}
                  className="w-full h-11 text-xs gap-1 px-1"
                >
                  <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onOpenDeleteModal(link)}
                  className="w-full h-11 text-xs gap-1 px-1 text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Delete</span>
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-card text-xs text-muted-foreground tabular-nums">
          <span>
            Showing page <span className="font-semibold text-foreground">{currentPage}</span> of{" "}
            <span className="font-semibold text-foreground">{totalPages}</span> ({totalLinks} links total)
          </span>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={currentPage <= 1}
              onClick={() => onPageChange(Math.max(1, currentPage - 1))}
              className="h-8 px-2.5 text-xs"
            >
              Previous
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={currentPage >= totalPages}
              onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
              className="h-8 px-2.5 text-xs"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
