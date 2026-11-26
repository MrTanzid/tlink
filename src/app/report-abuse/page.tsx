"use client";

import * as React from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ShieldAlert, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

export default function ReportAbusePage() {
  const [shortUrl, setShortUrl] = React.useState("");
  const [reason, setReason] = React.useState("phishing");
  const [description, setDescription] = React.useState("");
  const [reporterEmail, setReporterEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!shortUrl.trim()) {
      setError("Please provide the short URL you are reporting.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/v1/abuse-reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shortUrl: shortUrl.trim(),
          reason,
          description: description.trim() || null,
          reporterEmail: reporterEmail.trim() || null,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to submit abuse report.");
        setLoading(false);
        return;
      }

      setSubmitted(true);
      toast("Abuse report submitted to trust & safety team.", "success");
    } catch {
      setError("Network error while submitting report. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main id="main-content" className="flex-1 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-500 mx-auto">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Report Abusive or Phishing Link
          </h1>
          <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
            Help us protect the community. If you encountered a suspicious link, malware download, or phishing attempt created through TLink, report it below or email <span className="font-mono text-foreground font-semibold">support@tlink.bond</span>.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          {submitted ? (
            <div className="text-center py-10 space-y-4 animate-in fade-in">
              <CheckCircle2 className="h-14 w-14 text-emerald-500 mx-auto" />
              <h2 className="text-xl font-bold text-foreground">Report Received</h2>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-md mx-auto">
                Thank you for helping keep the web secure. Our trust and safety team will inspect the destination URL and take appropriate moderation actions including link suspension if a violation is confirmed.
              </p>
              <div className="pt-2">
                <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
                  Submit Another Report
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="report-short-url" className="block text-xs font-semibold text-foreground mb-1.5">
                  Reported Short Link <span className="text-destructive">*</span>
                </label>
                <Input
                  id="report-short-url"
                  type="url"
                  inputMode="url"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder="https://tlink.bond/abc1234 or /abc1234"
                  value={shortUrl}
                  onChange={(e) => setShortUrl(e.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="report-reason" className="block text-xs font-semibold text-foreground mb-1.5">
                  Reason for Report <span className="text-destructive">*</span>
                </label>
                <select
                  id="report-reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full h-11 sm:h-10 px-3.5 rounded-xl border border-input bg-surface-2/80 text-base sm:text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="phishing">Phishing / Deceptive Login Form</option>
                  <option value="malware">Malware / Ransomware / Virus</option>
                  <option value="scam">Financial Scam / Fraud</option>
                  <option value="spam">Unsolicited Spam / Unwanted Ads</option>
                  <option value="copyright">Copyright Infringement</option>
                  <option value="illegal_content">Illegal Content</option>
                  <option value="other">Other Violation</option>
                </select>
              </div>

              <div>
                <label htmlFor="report-details" className="block text-xs font-semibold text-foreground mb-1.5">
                  Additional Details or Evidence (Optional)
                </label>
                <textarea
                  id="report-details"
                  rows={4}
                  className="w-full rounded-xl border border-input bg-surface-2/80 p-3.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
                  placeholder="Describe where you found the link or why it appears malicious..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="report-email" className="block text-xs font-semibold text-foreground mb-1.5">
                  Your Email Address (Optional, for status updates)
                </label>
                <Input
                  id="report-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={reporterEmail}
                  onChange={(e) => setReporterEmail(e.target.value)}
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2 p-3 rounded-xl bg-destructive/10 border border-destructive/25 text-destructive text-xs font-medium"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <Button type="submit" isLoading={loading} className="w-full gap-2">
                <Send className="h-4 w-4" />
                <span>Submit Abuse Report</span>
              </Button>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

