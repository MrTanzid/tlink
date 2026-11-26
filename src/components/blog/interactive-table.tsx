"use client";

import { useState, useMemo } from "react";
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Search,
  Copy,
  Check,
  FileSpreadsheet,
  ChevronsLeftRight,
} from "lucide-react";

interface InteractiveTableProps {
  headers: React.ReactNode[];
  rawHeaders: string[];
  rows: {
    nodes: React.ReactNode[];
    raw: string[];
  }[];
}

export function InteractiveTable({ headers, rawHeaders, rows }: InteractiveTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortColumn, setSortColumn] = useState<number | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [copiedType, setCopiedType] = useState<string | null>(null);

  // Helper to parse numeric values from strings like "$4,000", "22%", "13.79"
  const parseNumericValue = (val: string): number | null => {
    const cleaned = val.replace(/[^0-9.-]/g, "").trim();
    if (cleaned === "" || isNaN(Number(cleaned))) return null;
    return parseFloat(cleaned);
  };

  // Filter and sort rows
  const processedRows = useMemo(() => {
    let result = [...rows];

    // Filter
    if (searchTerm.trim() !== "") {
      const q = searchTerm.toLowerCase().trim();
      result = result.filter((row) =>
        row.raw.some((cell) => cell.toLowerCase().includes(q))
      );
    }

    // Sort
    if (sortColumn !== null && sortColumn < headers.length) {
      result.sort((a, b) => {
        const valA = a.raw[sortColumn] || "";
        const valB = b.raw[sortColumn] || "";

        const numA = parseNumericValue(valA);
        const numB = parseNumericValue(valB);

        if (numA !== null && numB !== null) {
          return sortDirection === "asc" ? numA - numB : numB - numA;
        }

        const cmp = valA.localeCompare(valB, undefined, { numeric: true, sensitivity: "base" });
        return sortDirection === "asc" ? cmp : -cmp;
      });
    }

    return result;
  }, [rows, searchTerm, sortColumn, sortDirection, headers.length]);

  const handleSort = (colIdx: number) => {
    if (sortColumn === colIdx) {
      if (sortDirection === "asc") {
        setSortDirection("desc");
      } else {
        setSortColumn(null);
        setSortDirection("asc");
      }
    } else {
      setSortColumn(colIdx);
      setSortDirection("asc");
    }
  };

  // Copy as Markdown
  const handleCopyMarkdown = () => {
    const headerLine = `| ${rawHeaders.join(" | ")} |`;
    const separatorLine = `| ${rawHeaders.map(() => "---").join(" | ")} |`;
    const rowLines = processedRows.map((r) => `| ${r.raw.join(" | ")} |`).join("\n");
    const fullMarkdown = `${headerLine}\n${separatorLine}\n${rowLines}`;

    navigator.clipboard.writeText(fullMarkdown);
    setCopiedType("md");
    setTimeout(() => setCopiedType(null), 2000);
  };

  // Copy as CSV
  const handleCopyCsv = () => {
    const escapeCsv = (str: string) => `"${str.replace(/"/g, '""')}"`;
    const headerLine = rawHeaders.map(escapeCsv).join(",");
    const rowLines = processedRows
      .map((r) => r.raw.map(escapeCsv).join(","))
      .join("\n");
    const fullCsv = `${headerLine}\n${rowLines}`;

    navigator.clipboard.writeText(fullCsv);
    setCopiedType("csv");
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <div className="my-7 sm:my-8 rounded-2xl border border-border bg-card/60 p-3.5 sm:p-5 shadow-sm space-y-3">
      {/* Table Control Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pb-3 border-b border-border/60">
        {/* Search */}
        <div className="relative flex-1 max-w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search table metrics..."
            className="w-full pl-9 pr-8 py-2 rounded-xl border border-border bg-background text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-palette-lime touch-manipulation"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[10px] text-muted-foreground hover:text-foreground touch-manipulation"
              aria-label="Clear table search"
            >
              Clear
            </button>
          )}
        </div>

        {/* Actions & Row count */}
        <div className="flex items-center justify-between sm:justify-end gap-2 text-xs">
          <span className="text-[11px] font-mono text-muted-foreground">
            {processedRows.length} of {rows.length} rows
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopyMarkdown}
              aria-label="Copy table as Markdown"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border bg-surface-2 hover:bg-surface-3 text-[11px] font-mono text-foreground hover:text-palette-lime transition-colors touch-manipulation min-h-[36px]"
            >
              {copiedType === "md" ? (
                <>
                  <Check className="w-3 h-3 text-palette-lime" aria-hidden="true" />
                  <span className="text-palette-lime font-bold">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" aria-hidden="true" />
                  <span>Copy MD</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyCsv}
              aria-label="Copy table as CSV"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border bg-surface-2 hover:bg-surface-3 text-[11px] font-mono text-foreground hover:text-palette-lime transition-colors touch-manipulation min-h-[36px]"
            >
              {copiedType === "csv" ? (
                <>
                  <Check className="w-3 h-3 text-palette-lime" />
                  <span className="text-palette-lime font-bold">Copied</span>
                </>
              ) : (
                <>
                  <FileSpreadsheet className="w-3 h-3" />
                  <span>Copy CSV</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Table Container with smooth momentum touch scroll */}
      <div
        className="overflow-x-auto rounded-xl border border-border/80 overscroll-x-contain"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[500px]">
          <thead className="bg-muted/40 border-b border-border">
            <tr>
              {headers.map((col, cIdx) => {
                const isSorted = sortColumn === cIdx;
                return (
                  <th
                    key={cIdx}
                    onClick={() => handleSort(cIdx)}
                    className="p-3 sm:p-3.5 font-semibold text-foreground tracking-tight cursor-pointer select-none hover:bg-muted/60 transition-colors group touch-manipulation"
                  >
                    <div className="flex items-center justify-between gap-1.5 min-w-[100px]">
                      <span>{col}</span>
                      <span className="text-muted-foreground group-hover:text-palette-lime shrink-0">
                        {isSorted ? (
                          sortDirection === "asc" ? (
                            <ArrowUp className="w-3.5 h-3.5 text-palette-lime" />
                          ) : (
                            <ArrowDown className="w-3.5 h-3.5 text-palette-lime" />
                          )
                        ) : (
                          <ArrowUpDown className="w-3 h-3 opacity-40 group-hover:opacity-100" />
                        )}
                      </span>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {processedRows.length === 0 ? (
              <tr>
                <td
                  colSpan={headers.length}
                  className="p-6 text-center text-xs text-muted-foreground"
                >
                  No matching rows found for &ldquo;{searchTerm}&rdquo;
                </td>
              </tr>
            ) : (
              processedRows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="hover:bg-muted/20 transition-colors"
                >
                  {row.nodes.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="p-3 sm:p-3.5 text-foreground/85 whitespace-normal break-words"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Swipe Notice */}
      <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground px-1 pt-1">
        <span className="hidden sm:inline">Click any column header to sort</span>
        <span className="inline-flex items-center gap-1 sm:hidden text-palette-lime/80">
          <ChevronsLeftRight className="w-3 h-3" />
          <span>Swipe horizontally to view all columns</span>
        </span>
        <span className="hidden sm:inline">Instant client-side filter</span>
      </div>
    </div>
  );
}
