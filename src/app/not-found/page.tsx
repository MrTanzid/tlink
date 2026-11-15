import type { Metadata } from "next";
import Link from "next/link";
import { Link2, HelpCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Link Not Found | TLink",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function NotFoundPage({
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
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
            <HelpCircle className="h-8 w-8 text-primary" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Link Not Found
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {code ? (
                <>
                  The short link <code className="px-1.5 py-0.5 rounded bg-muted font-mono font-semibold">/{code}</code> does not exist or may have been removed.
                </>
              ) : (
                "The link you are trying to visit does not exist or was deleted by its owner."
              )}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/" className="w-full sm:w-auto">
              <Button className="w-full gap-2">
                <Link2 className="h-4 w-4" />
                Shorten a New URL
              </Button>
            </Link>
            <Link href="/" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full gap-2">
                <ArrowLeft className="h-4 w-4" />
                Return to Home
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

