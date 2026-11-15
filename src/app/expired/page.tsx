import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowLeft, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Link Expired | TLink",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function ExpiredPage({
  searchParams,
}: {
  searchParams?: { code?: string; reason?: string };
}) {
  const code = searchParams?.code;
  const reason = searchParams?.reason;

  const isLimit = reason === "limit_reached";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500">
            <Clock className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {isLimit ? "Click Limit Reached" : "Link Expired"}
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {isLimit ? (
                <>
                  The link {code && <code className="px-1.5 py-0.5 rounded bg-muted font-mono font-semibold">/{code}</code>} was configured with a maximum click capacity which has now been exceeded.
                </>
              ) : (
                <>
                  This link has expired and is no longer redirecting visitors. The creator set an expiration window that has passed.
                </>
              )}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/" className="w-full sm:w-auto">
              <Button className="w-full gap-2">
                <Link2 className="h-4 w-4" />
                Create Your Own Short Link
              </Button>
            </Link>
            <Link href="/" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full gap-2">
                <ArrowLeft className="h-4 w-4" />
                Return Home
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

