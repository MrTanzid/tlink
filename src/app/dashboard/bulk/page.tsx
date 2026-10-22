import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { BulkShortenerTool } from "@/components/tools/bulk-shortener-tool";

export default function DashboardBulkPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Bulk URL Shortening
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Process up to 50 URLs in one batch. Upload spreadsheets, assign custom titles, and download safe CSV outputs.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <BulkShortenerTool />
        </div>
      </div>
    </DashboardLayout>
  );
}

