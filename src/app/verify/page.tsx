"use client";

import * as React from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Lock, ArrowRight, ShieldCheck, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

function VerifyPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const code = searchParams.get("code") || "";

  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError("Please enter the access password.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/v1/links/${encodeURIComponent(code)}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Incorrect password. Please try again.");
        setLoading(false);
        return;
      }

      if (data.destinationUrl) {
        window.location.href = data.destinationUrl;
      } else {
        router.push(`/${code}`);
      }
    } catch {
      setError("Network failure. Please check your connection and try again.");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md w-full space-y-6 rounded-2xl border border-border bg-card p-8 shadow-sm">
      <div className="text-center space-y-2">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Password Protected Link
        </h1>
        <p className="text-xs text-muted-foreground">
          This link is secured with a password. Enter the password below to access the destination URL.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="verify-password" className="block text-xs font-medium text-foreground mb-1.5">
            Link Password
          </label>
          <Input
            id="verify-password"
            name="password"
            type="password"
            placeholder="Enter password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            disabled={loading}
            required
            autoComplete="current-password"
          />
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <Button type="submit" isLoading={loading} className="w-full gap-2">
          <span>Unlock & Proceed</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      <div className="pt-4 border-t border-border flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <ShieldCheck className="h-4 w-4 text-emerald-500" />
        <span>End-to-end access validation by TLink</span>
      </div>
    </div>
  );
}

export default function VerifyPasswordPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <React.Suspense fallback={<div className="text-xs text-muted-foreground">Loading...</div>}>
          <VerifyPasswordForm />
        </React.Suspense>
      </main>
      <Footer />
    </div>
  );
}

