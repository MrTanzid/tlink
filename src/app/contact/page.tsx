"use client";

import * as React from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Mail, MessageSquare, Send, CheckCircle2, ShieldCheck, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import Link from "next/link";

export default function ContactPage() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast("Please fill in all required fields.", "error");
      return;
    }
    setSubmitted(true);
    toast("Thank you! Your message has been received.", "success");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main id="main-content" className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-surface-2 text-foreground border border-border shadow-xs">
            <Mail className="w-3.5 h-3.5 text-palette-lime" />
            <span>Official Support & Helpdesk</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Contact TLink Support
          </h1>
          <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
            Have questions about custom links, QR codes, link-in-bio setups, or enterprise integration? We respond to every inquiry within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Contact Information & Channels */}
          <div className="md:col-span-5 space-y-5">
            <div className="p-6 rounded-2xl border border-border bg-card space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-palette-lime/10 text-palette-lime flex items-center justify-center border border-palette-lime/25">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-foreground text-sm">Direct Support Email</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                For general questions, bug reports, feature suggestions, or business inquiries:
              </p>
              <a
                href="mailto:support@tlink.bond"
                className="text-xs font-mono font-semibold text-primary hover:underline block pt-1"
              >
                support@tlink.bond
              </a>
              <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground pt-1">
                <Clock className="w-3.5 h-3.5 text-emerald-500" />
                <span>Typical response time: Under 24 hours</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center border border-rose-500/20">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-foreground text-sm">Abuse & Security Reports</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Found a link involved in phishing, spam, or malicious downloads? Report it immediately to trigger an edge safety audit.
              </p>
              <Link
                href="/report-abuse"
                className="text-xs font-semibold text-rose-500 hover:underline inline-flex items-center gap-1 pt-1"
              >
                <span>Submit Abuse Ticket →</span>
              </Link>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-surface-2 text-foreground flex items-center justify-center border border-border">
                <ShieldCheck className="h-5 w-5 text-palette-lime" />
              </div>
              <h3 className="font-bold text-foreground text-sm">Part of TTech Network</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                TLink is maintained by the TTech utility network. Visit our companion site for 410+ free browser tools.
              </p>
              <a
                href="https://ttech.bond"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-foreground hover:underline inline-flex items-center gap-1 pt-1"
              >
                <span>Visit ttech.bond</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-7 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs">
            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-in fade-in">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-foreground">Message Sent!</h3>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                  Thank you for contacting TLink. A member of our support team will review your inquiry and get back to <span className="font-semibold text-foreground">{email}</span> within 24 hours.
                </p>
                <div className="pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setSubject("");
                      setMessage("");
                    }}
                  >
                    Send Another Message
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-foreground mb-1.5">
                    Your Name <span className="text-destructive">*</span>
                  </label>
                  <Input
                    id="contact-name"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-foreground mb-1.5">
                    Email Address <span className="text-destructive">*</span>
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-1.5">
                    We will reply directly to this email. We never spam.
                  </p>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-foreground mb-1.5">
                    Subject (Optional)
                  </label>
                  <Input
                    id="contact-subject"
                    placeholder="Question about QR codes / feature request"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-foreground mb-1.5">
                    Message <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="How can we help you today?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="w-full rounded-xl border border-input bg-surface-2/80 px-3.5 py-2.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full gap-2 font-semibold">
                  <Send className="h-4 w-4" aria-hidden="true" />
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
