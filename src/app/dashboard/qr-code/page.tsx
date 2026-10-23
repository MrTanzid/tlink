import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { QrGenerator } from "@/components/qr/qr-generator";

export default function DashboardQrCodePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            QR Code Generator Studio
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Create, brand, and download print-quality QR codes for your short links or marketing campaigns.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <QrGenerator initialUrl="https://tlink.bond" />
        </div>
      </div>
    </DashboardLayout>
  );
}

