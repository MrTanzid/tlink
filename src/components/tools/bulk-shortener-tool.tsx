"use client";

import * as React from "react";
import { Upload, Download, Check, AlertCircle, Layers, FileText, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { convertToCsv } from "@/lib/security/csv";

interface ProcessedResult {
  row: number;
  shortCode?: string;
  shortUrl?: string;
  destinationUrl?: string;
  title?: string;
  error?: string;
}

export function BulkShortenerTool() {
  const [textInput, setTextInput] = React.useState("");
  const [processing, setProcessing] = React.useState(false);
  const [results, setResults] = React.useState<ProcessedResult[]>([]);
  const [failureCount, setFailureCount] = React.useState(0);
  const [successCount, setSuccessCount] = React.useState(0);
  const { toast } = useToast();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast("File size exceeds 2MB limit.", "error");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setTextInput(content);
        toast("CSV loaded into input area.", "success");
      }
    };
    reader.readAsText(file);
  };

  const handleProcessBulk = async () => {
    if (!textInput.trim()) {
      toast("Please paste or upload at least one URL.", "error");
      return;
    }

    // Split lines
    const lines = textInput
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0 && !l.toLowerCase().startsWith("url") && !l.toLowerCase().startsWith("http://sample"));

    if (lines.length === 0) {
      toast("No valid lines found to process.", "error");
      return;
    }

    if (lines.length > 50) {
      toast("Maximum 50 URLs allowed per batch. Please reduce the batch size.", "error");
      return;
    }

    // Parse each line (comma-separated or simple URL)
    const rows = lines.map((line) => {
      const parts = line.split(",").map((p) => p.trim().replace(/^["']|["']$/g, ""));
      const url = parts[0];
      const title = parts[1] || "";
      const customSlug = parts[2] || "";
      return { url, title, customSlug };
    });

    setProcessing(true);
    setResults([]);

    try {
      const res = await fetch("/api/v1/links/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rows }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast(data.error || "Bulk processing failed. Please log in first.", "error");
        setProcessing(false);
        return;
      }

      setSuccessCount(data.successCount || 0);
      setFailureCount(data.failureCount || 0);

      // Merge successful and failed
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const allResults: ProcessedResult[] = [
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ...(data.successful || []).map((s: any) => ({
          row: s.row,
          shortCode: s.shortCode,
          shortUrl: s.shortUrl,
          destinationUrl: s.destinationUrl,
          title: s.title,
        })),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ...(data.failed || []).map((f: any) => ({
          row: f.row,
          destinationUrl: f.url,
          error: f.error,
        })),
      ].sort((a, b) => a.row - b.row);

      setResults(allResults);
      toast(`Processed ${rows.length} rows (${data.successCount} succeeded, ${data.failureCount} failed).`, "success");
    } catch {
      toast("Network error during bulk shortening.", "error");
    } finally {
      setProcessing(false);
    }
  };

  const handleDownloadCsv = () => {
    if (results.length === 0) return;

    const exportRows = results.map((r) => ({
      row: r.row,
      shortUrl: r.shortUrl || "N/A",
      destinationUrl: r.destinationUrl || "",
      title: r.title || "",
      status: r.error ? "Failed" : "Success",
      error: r.error || "",
    }));

    const columns: { key: keyof (typeof exportRows)[0]; header: string }[] = [
      { key: "row", header: "Row" },
      { key: "shortUrl", header: "Short URL" },
      { key: "destinationUrl", header: "Destination URL" },
      { key: "title", header: "Title" },
      { key: "status", header: "Status" },
      { key: "error", header: "Error" },
    ];

    const csvContent = convertToCsv(exportRows, columns);
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tlink-bulk-results-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast("Results CSV downloaded", "success");
  };

  const handleLoadSample = () => {
    setTextInput(
      `https://example.com/spring-campaign?utm_source=newsletter, Spring Newsletter\nhttps://example.com/product-launch, Launch Page\nhttps://example.com/pricing, Pricing Overview`
    );
  };

  return (
    <div className="space-y-6">
      {/* Input section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label
            htmlFor="bulk-urls-input"
            className="text-xs font-semibold uppercase tracking-wider text-foreground"
          >
            Paste URLs (One per line)
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-surface-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Load Sample</span>
            </button>
            <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-surface-2 text-xs font-medium text-foreground transition-colors focus-within:ring-2 focus-within:ring-ring">
              <Upload className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>Upload CSV File</span>
              <input
                type="file"
                accept=".csv,.txt"
                className="sr-only"
                onChange={handleFileUpload}
              />
            </label>
          </div>
        </div>

        <textarea
          id="bulk-urls-input"
          rows={7}
          aria-describedby="bulk-urls-hint"
          className="w-full rounded-xl border border-border bg-card p-3.5 font-mono text-base sm:text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
          placeholder={`https://example.com/page1, Optional Title 1\nhttps://example.com/page2, Optional Title 2\nhttps://example.com/page3`}
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
        />
        <p id="bulk-urls-hint" className="text-xs text-muted-foreground">
          Format: <code className="px-1.5 py-0.5 rounded bg-surface-2">URL, Title (optional), Custom Slug (optional)</code>. Guests can shorten up to 5 URLs per batch; sign in free for up to 50 URLs and custom slugs.
        </p>

        <Button
          onClick={handleProcessBulk}
          size="lg"
          isLoading={processing}
          className="gap-2 font-semibold"
        >
          <Layers className="h-4 w-4" aria-hidden="true" />
          <span>Process Bulk Shortening</span>
        </Button>
      </div>

      {/* Results Table */}
      {results.length > 0 && (
        <div className="pt-6 border-t border-border space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-foreground">Batch Results</h3>
              <p className="text-xs text-muted-foreground tabular-nums">
                {successCount} succeeded, {failureCount} failed out of {results.length} processed.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleDownloadCsv}
              className="gap-2"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Results CSV
            </Button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface-1 border-b border-border text-muted-foreground uppercase text-[11px] tracking-wider font-semibold">
                <tr>
                  <th className="px-4 py-3">Row</th>
                  <th className="px-4 py-3">Short URL</th>
                  <th className="px-4 py-3">Destination</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {results.map((r) => (
                  <tr key={r.row} className="hover:bg-surface-1/60 transition-colors">
                    <td className="px-4 py-3 font-mono font-medium text-muted-foreground tabular-nums">
                      #{r.row}
                    </td>
                    <td className="px-4 py-3">
                      {r.shortUrl ? (
                        <a
                          href={r.shortUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-primary font-semibold hover:underline"
                        >
                          {r.shortUrl}
                        </a>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </td>
                    <td className="px-4 py-3 max-w-xs truncate text-muted-foreground">
                      {r.destinationUrl}
                    </td>
                    <td className="px-4 py-3">
                      {r.error ? (
                        <span className="inline-flex items-center gap-1 text-destructive font-medium">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{r.error}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                          <Check className="h-3.5 w-3.5" />
                          <span>Created</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

