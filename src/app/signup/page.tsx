"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Link2, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { createClient } from "@/lib/supabase/client";

export default function SignUpPage() {
  const router = useRouter();

  const [displayName, setDisplayName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);

  const supabase = React.useMemo(() => createClient(), []);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!email || !password) {
      setError("Please fill in email and password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: displayName.trim() || undefined,
          },
        },
      });

      if (signUpError) {
        setError(signUpError.message || "Failed to create account.");
        setLoading(false);
        return;
      }

      if (data?.session) {
        // Automatically logged in
        router.push("/dashboard");
        router.refresh();
      } else {
        // Confirmation email required by Supabase settings
        setSuccessMessage(
          "Account created! Please check your email inbox to confirm your account and get started."
        );
        setLoading(false);
      }
    } catch {
      setError("Network failure. Could not connect to authentication service.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main id="main-content" className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full space-y-6 rounded-2xl border border-border bg-card p-8 shadow-sm">
          <div className="text-center space-y-2">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground mx-auto shadow-sm shadow-primary/30">
              <Link2 className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Create Your Free Account
            </h1>
            <p className="text-xs text-muted-foreground">
              Start creating custom short links, managing marketing campaigns, and tracking detailed visitor analytics.
            </p>
          </div>

          {successMessage ? (
            <div className="text-center py-6 space-y-4 animate-in fade-in">
              <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
              <h2 className="text-lg font-bold text-foreground">Check Your Email</h2>
              <p className="text-xs text-muted-foreground leading-relaxed">{successMessage}</p>
              <Link href="/login">
                <Button variant="outline" className="mt-2">
                  Return to Login
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSignUp} className="space-y-4">
              <div>
                <label htmlFor="signup-name" className="block text-xs font-medium text-foreground mb-1.5">
                  Display Name or Organization (Optional)
                </label>
                <Input
                  id="signup-name"
                  name="name"
                  placeholder="Alex Morgan"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  autoComplete="name"
                />
              </div>

              <div>
                <label htmlFor="signup-email" className="block text-xs font-medium text-foreground mb-1.5">
                  Email Address
                </label>
                <Input
                  id="signup-email"
                  name="email"
                  type="email"
                  placeholder="alex@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="username"
                  spellCheck={false}
                />
              </div>

              <div>
                <label htmlFor="signup-password" className="block text-xs font-medium text-foreground mb-1.5">
                  Password (Min 6 characters)
                </label>
                <Input
                  id="signup-password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="new-password"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <Button type="submit" isLoading={loading} className="w-full gap-2">
                <span>Sign Up Free</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          )}

          <div className="pt-4 border-t border-border text-center text-xs text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-semibold hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

