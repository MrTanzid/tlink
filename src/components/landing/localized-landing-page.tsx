"use client";

import * as React from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroShortener } from "@/components/links/hero-shortener";
import {
  Link2,
  QrCode,
  BarChart3,
  Layers,
  Sparkles,
  Zap,
  Lock,
  ArrowRight,
  CheckCircle2,
  Share2,
  ExternalLink,
  Check,
  Globe2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getTranslations, type SupportedLanguage } from "@/i18n/utils";

interface LocalizedLandingPageProps {
  lang: SupportedLanguage;
}

export function LocalizedLandingPage({ lang }: LocalizedLandingPageProps) {
  const t = getTranslations(lang);

  // Sync document html lang attribute
  React.useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const howItWorks = [
    {
      step: "01",
      icon: Link2,
      title: t.howItWorks.step1Title,
      description: t.howItWorks.step1Desc,
    },
    {
      step: "02",
      icon: Sparkles,
      title: t.howItWorks.step2Title,
      description: t.howItWorks.step2Desc,
    },
    {
      step: "03",
      icon: Share2,
      title: t.howItWorks.step3Title,
      description: t.howItWorks.step3Desc,
    },
  ];

  const features = [
    {
      icon: Link2,
      badge: t.features.f1Badge,
      title: t.features.f1Title,
      description: t.features.f1Desc,
    },
    {
      icon: Globe2,
      badge: t.features.f2Badge,
      title: t.features.f2Title,
      description: t.features.f2Desc,
    },
    {
      icon: QrCode,
      badge: t.features.f3Badge,
      title: t.features.f3Title,
      description: t.features.f3Desc,
    },
    {
      icon: Zap,
      badge: t.features.f4Badge,
      title: t.features.f4Title,
      description: t.features.f4Desc,
    },
    {
      icon: BarChart3,
      badge: t.features.f5Badge,
      title: t.features.f5Title,
      description: t.features.f5Desc,
    },
    {
      icon: Layers,
      badge: t.features.f6Badge,
      title: t.features.f6Title,
      description: t.features.f6Desc,
    },
  ];

  const objections = [
    { q: t.faq.q1, a: t.faq.a1 },
    { q: t.faq.q2, a: t.faq.a2 },
    { q: t.faq.q3, a: t.faq.a3 },
    { q: t.faq.q4, a: t.faq.a4 },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors selection:bg-palette-lime selection:text-black">
      <Header />

      <main className="flex-1 space-y-20 sm:space-y-28 pb-20">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-white/10 bg-black">
          {/* Ambient Background Grid Pattern */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-palette-lime/8 via-transparent to-transparent blur-3xl opacity-50 pointer-events-none" />
            <div className="absolute inset-0 bg-grid-lines mask-radial-hero" />
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            {/* Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[#111113] text-foreground border border-white/10 shadow-xs backdrop-blur-xs">
              <span className="w-2 h-2 rounded-full bg-palette-lime shadow-[0_0_8px_rgba(167,244,50,0.85)] animate-pulse" />
              <span>{t.hero.pill}</span>
            </div>

            {/* H1 Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-[1.12]">
              {t.hero.title}
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base md:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* Shortener Box */}
            <div className="pt-2">
              <HeroShortener lang={lang} />
            </div>

            {/* Trust Highlights */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-5 sm:gap-8 text-xs font-medium text-zinc-400 font-mono">
              <div className="flex items-center gap-2 hover:text-zinc-200 transition-colors">
                <Zap className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>{t.hero.subRedirects}</span>
              </div>
              <div className="flex items-center gap-2 hover:text-zinc-200 transition-colors">
                <Lock className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>{t.hero.zeroCookies}</span>
              </div>
              <div className="flex items-center gap-2 hover:text-zinc-200 transition-colors">
                <QrCode className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>{t.hero.freeQr}</span>
              </div>
              <div className="flex items-center gap-2 hover:text-zinc-200 transition-colors">
                <CheckCircle2 className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>{t.hero.permanentLinks}</span>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFIT: UGLY URLS VS CLEAN TLINK */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              {t.benefit.tag}
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {t.benefit.title}
            </p>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              {t.benefit.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            {/* Cluttered Link Card */}
            <div className="p-6 rounded-2xl border border-destructive/20 bg-destructive/5 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-destructive">
                <span>{t.benefit.uglyTitle}</span>
                <span>{t.benefit.uglyBadge}</span>
              </div>
              <p className="font-mono text-xs text-muted-foreground break-all bg-background/80 p-3.5 rounded-xl border border-border">
                https://example.com/products/sale?utm_source=instagram&utm_medium=social&utm_campaign=q3_launch_promo_2026_test_final_v2
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t.benefit.uglyDesc}
              </p>
            </div>

            {/* Clean TLink Card */}
            <div className="p-6 rounded-2xl border border-palette-lime/40 bg-surface-1 space-y-3 shadow-xs">
              <div className="flex items-center justify-between text-xs font-semibold text-palette-lime">
                <span>{t.benefit.cleanTitle}</span>
                <span>{t.benefit.cleanBadge}</span>
              </div>
              <p className="font-mono text-base font-bold text-foreground bg-background p-3.5 rounded-xl border border-palette-lime/30 flex items-center justify-between">
                <span>https://tlink.bond/sale</span>
                <Check className="h-4 w-4 text-palette-lime shrink-0" />
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t.benefit.cleanDesc}
              </p>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              {t.howItWorks.tag}
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {t.howItWorks.title}
            </p>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              {t.howItWorks.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {howItWorks.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl border border-border bg-card space-y-3 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-surface-2 text-foreground flex items-center justify-center border border-border">
                      <Icon className="w-5 h-5 text-palette-lime" />
                    </div>
                    <span className="font-mono text-2xl font-black text-muted-foreground/30">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6 CORE FEATURES */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              {t.features.tag}
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {t.features.title}
            </p>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              {t.features.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="p-6 rounded-2xl border border-border bg-card space-y-3 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-surface-2 text-foreground flex items-center justify-center border border-border">
                      <Icon className="w-5 h-5 text-palette-lime" />
                    </div>
                    <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-surface-2 text-muted-foreground border border-border">
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* TELEMETRY METRICS */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-10 rounded-3xl border border-border bg-card space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-5">
              <div>
                <span className="text-[11px] font-mono font-semibold uppercase text-palette-lime">
                  {t.telemetry.tag}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mt-1">
                  {t.telemetry.title}
                </h3>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-surface-2 border border-border text-muted-foreground shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>{t.telemetry.liveStream}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="p-4 rounded-xl bg-surface-1 border border-border space-y-1">
                <span className="text-xs font-mono text-muted-foreground">{t.telemetry.totalClicks}</span>
                <p className="text-2xl font-black text-foreground font-mono">14,892</p>
                <span className="text-[11px] text-palette-lime font-mono">{t.telemetry.totalClicksSub}</span>
              </div>
              <div className="p-4 rounded-xl bg-surface-1 border border-border space-y-1">
                <span className="text-xs font-mono text-muted-foreground">{t.telemetry.topCountry}</span>
                <p className="text-2xl font-black text-foreground font-mono">United States (58%)</p>
                <span className="text-[11px] text-muted-foreground font-mono">{t.telemetry.topCountrySub}</span>
              </div>
              <div className="p-4 rounded-xl bg-surface-1 border border-border space-y-1">
                <span className="text-xs font-mono text-muted-foreground">{t.telemetry.deviceBreakdown}</span>
                <p className="text-2xl font-black text-foreground font-mono">74% Mobile</p>
                <span className="text-[11px] text-muted-foreground font-mono">{t.telemetry.deviceBreakdownSub}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ECOSYSTEM REFERENCE */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-3xl border border-border bg-surface-1 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-mono font-semibold text-palette-lime uppercase">
                {t.ecosystem.tag}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                {t.ecosystem.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-lg leading-relaxed">
                {t.ecosystem.desc}
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
              <a
                href="https://ttech.bond"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto"
              >
                <Button size="lg" className="w-full sm:w-auto gap-2 rounded-xl text-xs font-semibold">
                  <span>{t.ecosystem.btn}</span>
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* OBJECTIONS / FAQ */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              {t.faq.tag}
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {t.faq.title}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {objections.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-border bg-card space-y-2 hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors"
              >
                <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <span className="text-palette-lime font-mono text-xs">Q.</span>
                  {item.q}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pl-5">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 pt-4">
          <div className="p-8 sm:p-12 rounded-3xl border border-border bg-card space-y-5 shadow-sm">
            <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
              {t.cta.title}
            </h2>
            <p className="text-xs sm:text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
              {t.cta.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto gap-2 rounded-xl text-xs font-semibold shadow-xs">
                  <span>{t.cta.createAccount}</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/url-shortener">
                <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-xl text-xs font-medium">
                  <span>{t.cta.guestShorten}</span>
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

