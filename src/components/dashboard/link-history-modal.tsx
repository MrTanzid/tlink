import { History, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { formatDate } from "@/lib/utils";
import type { LinkHistoryItem, LinkItem } from "./types";

interface LinkHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeLink: LinkItem | null;
  loadingHistory: boolean;
  linkHistory: LinkHistoryItem[];
  restoringHistoryId: string | null;
  onRestoreHistory: (historyId: string) => void;
}

export function LinkHistoryModal({
  isOpen,
  onClose,
  activeLink,
  loadingHistory,
  linkHistory,
  restoringHistoryId,
  onRestoreHistory,
}: LinkHistoryModalProps) {
  if (!isOpen || !activeLink) return null;

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="Link Version History & Undo"
      description="Every destination update creates a snapshot so you can restore an earlier destination in one click."
      className="max-w-xl"
    >
      <div className="space-y-4">
        <div className="p-3 rounded-xl bg-surface-1 border border-border text-xs space-y-1">
          <span className="font-semibold text-foreground">Current Active Destination:</span>
          <p className="font-mono text-primary text-xs break-all">{activeLink.destinationUrl}</p>
        </div>

        {loadingHistory ? (
          <div className="py-8 text-center text-xs text-muted-foreground">
            Loading version history snapshots...
          </div>
        ) : linkHistory.length === 0 ? (
          <div className="py-8 text-center space-y-2 border border-dashed border-border rounded-xl">
            <History className="h-6 w-6 text-muted-foreground mx-auto" aria-hidden="true" />
            <p className="text-xs font-semibold text-foreground">No previous versions yet</p>
            <p className="text-xs text-muted-foreground max-w-xs mx-auto">
              This link is currently on its initial version. Whenever you edit the destination URL, snapshots appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3 max-h-80 overflow-y-auto overscroll-contain pr-1">
            {linkHistory.map((h, idx) => (
              <div
                key={h.id}
                className="p-3.5 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors flex items-start justify-between gap-3 text-xs"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[11px] font-mono tabular-nums">
                      Version #{linkHistory.length - idx}
                    </Badge>
                    <span className="text-[11px] font-mono tabular-nums text-muted-foreground">
                      {formatDate(h.changed_at)}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-foreground truncate max-w-sm" title={h.destination_url}>
                    {h.destination_url}
                  </p>
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => onRestoreHistory(h.id)}
                  disabled={restoringHistoryId === h.id}
                  className="gap-1.5 shrink-0 text-xs h-8 font-medium"
                >
                  <RotateCcw
                    aria-hidden="true"
                    className={`h-3 w-3 ${restoringHistoryId === h.id ? "animate-spin" : ""}`}
                  />
                  <span>{restoringHistoryId === h.id ? "Restoring..." : "Restore"}</span>
                </Button>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-end pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
}
