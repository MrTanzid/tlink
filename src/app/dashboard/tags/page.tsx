"use client";

import * as React from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { Tag as TagIcon, Plus, Trash2, AlertCircle } from "lucide-react";
import { useToast } from "@/components/ui/toast";

interface TagItem {
  id: string;
  name: string;
  color: string;
  created_at: string;
}

export default function DashboardTagsPage() {
  const [tags, setTags] = React.useState<TagItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [createModalOpen, setCreateModalOpen] = React.useState(false);
  const [tagName, setTagName] = React.useState("");
  const [tagColor, setTagColor] = React.useState("#4f46e5");
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const { toast } = useToast();

  const fetchTags = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/me/tags");
      if (res.ok) {
        const data = await res.json();
        setTags(data.tags || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchTags();
  }, [fetchTags]);

  const handleCreateTag = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tagName.trim()) return;

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/v1/me/tags", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: tagName.trim(), color: tagColor }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create tag.");
        setSubmitting(false);
        return;
      }

      toast("Tag created successfully.", "success");
      setTagName("");
      setCreateModalOpen(false);
      fetchTags();
    } catch {
      setError("Network error while creating tag.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteTag = async (id: string) => {
    try {
      const res = await fetch(`/api/v1/me/tags/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast("Tag deleted.", "success");
        setTags((prev) => prev.filter((t) => t.id !== id));
      } else {
        toast("Failed to delete tag.", "error");
      }
    } catch {
      toast("Network error.", "error");
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Tags & Link Categories
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Organize your short links into campaigns, clients, or traffic channels.
            </p>
          </div>

          <Button
            size="sm"
            onClick={() => setCreateModalOpen(true)}
            className="gap-1.5 text-xs font-semibold"
          >
            <Plus className="h-4 w-4" />
            <span>Create Tag</span>
          </Button>
        </div>

        {/* Tags list */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
          {loading ? (
            <div className="py-8 text-center text-xs text-muted-foreground animate-pulse">
              Loading tags...
            </div>
          ) : tags.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground mx-auto">
                <TagIcon className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-foreground">No tags created yet</h3>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                Create tags like &quot;Newsletter&quot;, &quot;Twitter&quot;, or &quot;Black Friday&quot; to filter and group your links.
              </p>
              <div className="pt-2">
                <Button size="sm" onClick={() => setCreateModalOpen(true)}>
                  Create Your First Tag
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {tags.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between p-3.5 rounded-xl border border-border bg-background hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: t.color || "#4f46e5" }}
                    />
                    <span className="font-semibold text-xs text-foreground truncate">
                      {t.name}
                    </span>
                  </div>

                  <button
                    onClick={() => handleDeleteTag(t.id)}
                    className="p-1 rounded text-muted-foreground hover:text-destructive hover:bg-muted transition-colors"
                    title="Delete Tag"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* CREATE TAG MODAL */}
      <Modal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="Create New Tag"
        description="Choose a tag name and badge color."
      >
        <form onSubmit={handleCreateTag} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Tag Name <span className="text-destructive">*</span>
            </label>
            <Input
              placeholder="e.g. Influencer Campaign or Social Media"
              value={tagName}
              onChange={(e) => setTagName(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Tag Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={tagColor}
                onChange={(e) => setTagColor(e.target.value)}
                className="h-10 w-12 rounded border border-border cursor-pointer bg-transparent"
              />
              <Input
                type="text"
                value={tagColor}
                onChange={(e) => setTagColor(e.target.value)}
                className="font-mono text-xs uppercase"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setCreateModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={submitting}>
              Create Tag
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}

