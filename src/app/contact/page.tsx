"use client";

import * as React from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Mail, MessageSquare, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

export default function ContactPage() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast("Please fill in all fields.", "error");
      return;
    }
    setSubmitted(true);
    toast("Thank you! Your message has been received.", "success");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Contact Support & Inquiries
          </h1>
          <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
            Have questions about link customization, team workflows, or technical integration? We&apos;re here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-6">
            <div className="p-5 rounded-2xl border border-border bg-card space-y-3">
              <Mail className="h-5 w-5 text-primary" />
              <h3 className="font-bold text-foreground text-sm">Email Inquiries</h3>
              <p className="text-xs text-muted-foreground">
                For general support, feedback, and enterprise inquiries:
              </p>
              <a
                href="mailto:support@ttechlink.internal"
                className="text-xs font-semibold text-primary hover:underline block"
              >
                support@ttechlink.internal
              </a>
            </div>

            <div className="p-5 rounded-2xl border border-border bg-card space-y-3">
              <MessageSquare className="h-5 w-5 text-emerald-500" />
              <h3 className="font-bold text-foreground text-sm">Security & Abuse</h3>
              <p className="text-xs text-muted-foreground">
                To report phishing, malicious destinations, or automated abuse:
              </p>
              <a
                href="/report-abuse"
                className="text-xs font-semibold text-rose-500 hover:underline block"
              >
                Open Abuse Report Form →
              </a>
            </div>
          </div>

          <div className="md:col-span-7 rounded-2xl border border-border bg-card p-6 shadow-sm">
            {submitted ? (
              <div className="text-center py-12 space-y-3 animate-in fade-in">
                <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
                <h3 className="text-lg font-bold text-foreground">Message Sent!</h3>
                <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                  Thank you for reaching out. A support engineer will review your message and reply back to {email}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1">
                    Your Name
                  </label>
                  <Input
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    placeholder="jane@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full rounded-lg border border-border bg-background p-3 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent transition-all"
                    placeholder="Describe your inquiry or question..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" className="w-full gap-2">
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </Button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

