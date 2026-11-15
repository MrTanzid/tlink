import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert, ArrowLeft, LifeBuoy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Link Unavailable | TLink",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function DisabledPage({
  searchParams,
}: {
  searchParams?: { code?: string; reason?: string };
}) {
  const code = searchParams?.code;
  const isSuspended = searchParams?.reason === "suspended";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-500">
            <ShieldAlert className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {isSuspended ? "Link Suspended" : "Link Unavailable"}
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {isSuspended ? (
                <>
                  This link has been suspended by our trust and safety moderation team following a security review or policy violation report.
                </>
              ) : (
                <>
                  This link has been disabled or temporarily deactivated by its owner. It is not currently active.
                </>
              )}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/report-abuse" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full gap-2 text-rose-600 dark:text-rose-400">
                <ShieldAlert className="h-4 w-4" />
                Report Suspicious Activity
              </Button>
            </Link>
            <Link href="/" className="w-full sm:w-auto">
              <Button className="w-full gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Safety
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

