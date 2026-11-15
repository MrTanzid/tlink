import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Link Scheduled | TLink",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function ScheduledPage({
  searchParams,
}: {
  searchParams?: { code?: string };
}) {
  const code = searchParams?.code;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-primary">
            <CalendarClock className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Link Scheduled for Later
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              This short link {code && <code className="px-1.5 py-0.5 rounded bg-muted font-mono font-semibold">/{code}</code>} has been scheduled to activate at a future date and time. Please check back later.
            </p>
          </div>

          <div className="flex justify-center pt-2">
            <Link href="/">
              <Button variant="outline" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Go to Homepage
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

