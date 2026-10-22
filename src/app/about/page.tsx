import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Link2, Shield, Heart, Cpu } from "lucide-react";

export const metadata: Metadata = {
  title: "About TTech Link",
  description: "Learn about the mission, architecture, and principles behind TTech Link URL shortener.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground mx-auto">
            <Link2 className="h-6 w-6" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            About TTech Link
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Building a fast, privacy-focused, and transparent URL shortening and link intelligence platform for creators, businesses, and developers.
          </p>
        </div>

        <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-muted-foreground space-y-6 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-foreground">Our Philosophy</h2>
            <p>
              Short links are the primary arteries of modern digital communication. From social media posts to email newsletters, QR codes on restaurant menus, and billboard campaigns, links connect audiences to experiences.
            </p>
            <p>
              Unfortunately, many legacy shorteners are slow, riddled with advertisements, invasive browser tracking scripts, or prohibitively expensive paywalls for basic features like customizable QR codes and analytics. TTech Link was engineered from the ground up to offer a clean, reliable, and accessible alternative.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="p-5 rounded-xl border border-border bg-card space-y-2">
              <Shield className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-foreground text-sm">Privacy First</h3>
              <p className="text-xs">
                We believe in privacy-conscious analytics. We do not store full IP addresses by default and avoid invasive fingerprinting.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border bg-card space-y-2">
              <Cpu className="h-5 w-5 text-emerald-500" />
              <h3 className="font-semibold text-foreground text-sm">Speed & Reliability</h3>
              <p className="text-xs">
                Built on Next.js and Supabase PostgreSQL with sub-100ms redirect targets and atomic concurrency controls.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border bg-card space-y-2">
              <Heart className="h-5 w-5 text-rose-500" />
              <h3 className="font-semibold text-foreground text-sm">Free to Use</h3>
              <p className="text-xs">
                Core link shortening, QR code downloads, and UTM campaign building are freely accessible to everyone.
              </p>
            </div>
          </section>

          <section className="space-y-3 pt-4">
            <h2 className="text-lg font-bold text-foreground">Trust & Security</h2>
            <p>
              Because URL shorteners can be abused by bad actors, TTech Link implements automated SSRF safeguards, blocks private IP ranges and cloud metadata endpoints, enforces rate limits, and provides an active abuse review queue.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

