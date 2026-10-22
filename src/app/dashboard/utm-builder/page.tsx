import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { UtmBuilderTool } from "@/components/tools/utm-builder-tool";

export default function DashboardUtmBuilderPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            UTM Campaign URL Builder
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Attach Google Analytics tracking tags and shorten the resulting link with one click.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <UtmBuilderTool />
        </div>
      </div>
    </DashboardLayout>
  );
}

