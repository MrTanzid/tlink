"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  LayoutDashboard,
  ShieldCheck,
  LogOut,
  ArrowRight,
  BookOpen,
  Newspaper,
  HelpCircle,
  Info,
  ChevronDown,
  Link2,
  QrCode,
  Layers,
  Compass,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Scale,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { createClient } from "@/lib/supabase/client";
import { isAuthorizedSuperAdmin } from "@/lib/auth/admin-constants";

const TOOL_CATEGORIES = [
  {
    heading: "Routing & Distribution",
    items: [
      { label: "URL Shortener", desc: "Permanent custom links & city stats", href: "/url-shortener", icon: Link2 },
      { label: "Bulk CSV Shortener", desc: "Batch shorten up to 50 links", href: "/bulk-url-shortener", icon: Layers },
      { label: "App Store Smart Link", desc: "1 link for iOS, Android & Web", href: "/app-store-link-generator", icon: Smartphone },
    ],
  },
  {
    heading: "QR & Campaigns",
    items: [
      { label: "Vector QR Studio", desc: "SVG & 300 DPI PNG, no watermarks", href: "/qr-code-generator", icon: QrCode },
      { label: "UTM Campaign Builder", desc: "GA4 tags with 1-click short link", href: "/utm-builder", icon: Compass },
      { label: "Link-in-Bio Builder", desc: "Free mobile bio landing pages", href: "/link-in-bio", icon: Sparkles },
    ],
  },
  {
    heading: "Security & Benchmarks",
    items: [
      { label: "Link Safety & Expander", desc: "Unshorten & scan phishing/SSL", href: "/safety-checker", icon: ShieldAlert },
      { label: "Bitly Alternative", desc: "Side-by-side feature & cost comparison", href: "/bitly-alternative", icon: Scale },
    ],
  },
];

const TOOL_LINKS = TOOL_CATEGORIES.flatMap((cat) => cat.items);

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [toolsOpen, setToolsOpen] = React.useState(false);
  const [user, setUser] = React.useState<unknown | null>(null);
  const [isAdmin, setIsAdmin] = React.useState(false);
  const toolsRef = React.useRef<HTMLDivElement>(null);
  const toolsCloseTimerRef = React.useRef<number | null>(null);
  const supabase = React.useMemo(() => createClient(), []);

  const clearToolsCloseTimer = React.useCallback(() => {
    if (toolsCloseTimerRef.current !== null) {
      window.clearTimeout(toolsCloseTimerRef.current);
      toolsCloseTimerRef.current = null;
    }
  }, []);

  const handleToolsMouseEnter = React.useCallback(() => {
    clearToolsCloseTimer();
    setToolsOpen(true);
  }, [clearToolsCloseTimer]);

  const handleToolsMouseLeave = React.useCallback(() => {
    clearToolsCloseTimer();
    toolsCloseTimerRef.current = window.setTimeout(() => {
      setToolsOpen(false);
    }, 140);
  }, [clearToolsCloseTimer]);

  React.useEffect(() => {
    return () => clearToolsCloseTimer();
  }, [clearToolsCloseTimer]);

  React.useEffect(() => {
    setMobileMenuOpen(false);
    setToolsOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setToolsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  React.useEffect(() => {
    const checkAdmin = (authUser: { id: string; email?: string | null } | null) => {
      if (authUser && isAuthorizedSuperAdmin(authUser.email, authUser.id)) {
        supabase
          .from("profiles")
          .select("role")
          .eq("id", authUser.id)
          .single()
          .then(
            ({ data }) => {
              setIsAdmin(data?.role === "admin");
            },
            () => {
              setIsAdmin(false);
            }
          );
      } else {
        setIsAdmin(false);
      }
    };

    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      checkAdmin(user);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const authUser = session?.user || null;
      setUser(authUser);
      checkAdmin(authUser);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase]);

  const navLinks = [
    { label: "Docs", href: "/docs", icon: BookOpen },
    { label: "Blog", href: "/blog", icon: Newspaper },
    { label: "FAQ", href: "/faq", icon: HelpCircle },
    { label: "About", href: "/about", icon: Info },
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  const isToolRoute = TOOL_LINKS.some((t) => pathname === t.href);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-primary focus:text-primary-foreground focus:text-xs focus:font-semibold focus:shadow-subtle"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* TLink Brand Mark */}
          <div className="flex items-center shrink-0">
            <Logo size="md" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {/* Tools Mega Menu */}
            <div
              className="relative"
              ref={toolsRef}
              onMouseEnter={handleToolsMouseEnter}
              onMouseLeave={handleToolsMouseLeave}
            >
              <button
                type="button"
                aria-expanded={toolsOpen}
                aria-controls="tools-mega-menu"
                onClick={() => {
                  clearToolsCloseTimer();
                  setToolsOpen((prev) => !prev);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                  isToolRoute || toolsOpen
                    ? "bg-surface-2 text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-surface-2"
                }`}
              >
                <Link2 className="w-3.5 h-3.5 text-palette-lime" aria-hidden="true" />
                <span>Tools</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${toolsOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>

              {toolsOpen && (
                <div className="absolute left-0 top-full pt-2 z-50">
                  <div
                    id="tools-mega-menu"
                    className="w-[min(92vw,760px)] rounded-2xl border border-border bg-card shadow-subtle overflow-hidden"
                  >
                    <div className="p-4 sm:p-5 grid grid-cols-3 gap-5">
                      {TOOL_CATEGORIES.map((category) => (
                        <div key={category.heading} className="space-y-2.5">
                          <p className="px-2.5 font-mono text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                            {category.heading}
                          </p>
                          <div className="space-y-1">
                            {category.items.map((tool) => {
                              const Icon = tool.icon;
                              const active = pathname === tool.href;
                              return (
                                <Link
                                  key={tool.href}
                                  href={tool.href}
                                  onClick={() => setToolsOpen(false)}
                                  className={`flex items-start gap-2.5 p-2.5 rounded-xl transition-colors ${
                                    active
                                      ? "bg-palette-lime/10 border border-palette-lime/25"
                                      : "hover:bg-surface-2 border border-transparent"
                                  }`}
                                >
                                  <div className="w-7 h-7 rounded-lg bg-surface-2 border border-border flex items-center justify-center shrink-0 mt-0.5">
                                    <Icon className="w-3.5 h-3.5 text-palette-lime" aria-hidden="true" />
                                  </div>
                                  <div className="min-w-0">
                                    <span className="text-xs font-semibold text-foreground block truncate">
                                      {tool.label}
                                    </span>
                                    <span className="text-[11px] text-muted-foreground block leading-snug">
                                      {tool.desc}
                                    </span>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="px-5 py-3 bg-surface-1 border-t border-border flex items-center justify-between gap-4 text-xs">
                      <span className="text-muted-foreground font-mono text-[11px]">
                        All 8 utilities included free with zero subscription limits.
                      </span>
                      <div className="flex items-center gap-4 shrink-0">
                        <Link
                          href="/#features"
                          onClick={() => setToolsOpen(false)}
                          className="text-foreground hover:text-palette-lime font-medium transition-colors"
                        >
                          Platform overview
                        </Link>
                        <Link
                          href="/docs"
                          onClick={() => setToolsOpen(false)}
                          className="inline-flex items-center gap-1 text-palette-lime hover:underline font-medium"
                        >
                          <span>REST API docs</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                    isActive
                      ? "bg-surface-2 text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-surface-2"
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5 text-muted-foreground" />}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {user ? (
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {isAdmin && (
                  <Link href="/admin" rel="nofollow" className="hidden sm:inline-flex">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-9 px-3 text-xs gap-1.5 text-amber-600 dark:text-amber-400 border-amber-500/30"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>Admin</span>
                    </Button>
                  </Link>
                )}

                <Link href="/dashboard" rel="nofollow" className="hidden min-[400px]:inline-flex">
                  <Button size="sm" className="h-9 px-3.5 rounded-xl font-semibold text-xs gap-1.5 shadow-xs">
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    <span>Dashboard</span>
                  </Button>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Log out"
                  className="hidden min-[400px]:flex w-11 h-11 sm:w-10 sm:h-10 rounded-xl items-center justify-center text-muted-foreground hover:text-rose-500 bg-surface-2/60 border border-border/60 dark:border-white/10 hover:bg-surface-2 transition-colors touch-manipulation"
                  title="Log out"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <Link href="/login" className="hidden sm:inline-flex">
                  <Button variant="ghost" size="sm" className="h-9 px-3 text-xs font-medium">
                    Log in
                  </Button>
                </Link>

                <Link href="/signup" className="hidden min-[420px]:inline-flex">
                  <Button size="sm" className="h-9 px-3.5 rounded-xl font-semibold text-xs gap-1.5">
                    <span>Get Started</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-11 h-11 rounded-xl flex items-center justify-center text-foreground bg-surface-2 border border-white/15 hover:bg-surface-3 transition-colors touch-manipulation shrink-0"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Backdrop Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-16 bg-black/75 z-30 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed top-16 left-0 right-0 z-40 md:hidden border-b border-border bg-background p-4 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] sm:p-5 shadow-subtle space-y-4 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain">
          <div className="space-y-4">
            {TOOL_CATEGORIES.map((category) => (
              <div key={category.heading} className="space-y-1.5">
                <span className="px-2 text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                  {category.heading}
                </span>
                <div className="grid grid-cols-1 gap-1">
                  {category.items.map((tool) => {
                    const Icon = tool.icon;
                    const isActive = pathname === tool.href;
                    return (
                      <Link
                        key={tool.href}
                        href={tool.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors min-h-[44px] ${
                          isActive
                            ? "bg-palette-lime/10 text-palette-lime font-bold border border-palette-lime/25"
                            : "text-foreground/90 hover:text-foreground hover:bg-surface-2 dark:hover:bg-white/5 border border-transparent"
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-palette-lime" : "text-muted-foreground"}`} aria-hidden="true" />
                        <span>{tool.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-border/60 space-y-1.5">
            <span className="px-2 text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
              Resources
            </span>
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors min-h-[44px] ${
                      isActive
                        ? "bg-palette-lime/10 text-palette-lime font-bold border border-palette-lime/25"
                        : "text-foreground/90 hover:text-foreground hover:bg-surface-2 dark:hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    {Icon && (
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-palette-lime" : "text-muted-foreground"
                        }`}
                      />
                    )}
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Action / Auth Buttons */}
          <div className="pt-3 border-t border-border/80 dark:border-white/10 flex flex-col gap-2.5">
            {user ? (
              <>
                <Link href="/dashboard" rel="nofollow" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full gap-2 min-h-[44px] text-sm font-semibold rounded-xl">
                    <LayoutDashboard className="h-4 w-4" />
                    <span>Dashboard</span>
                  </Button>
                </Link>
                {isAdmin && (
                  <Link href="/admin" rel="nofollow" onClick={() => setMobileMenuOpen(false)}>
                    <Button
                      variant="outline"
                      className="w-full gap-2 min-h-[44px] text-sm text-amber-500 border-amber-500/30 rounded-xl"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      <span>Admin Panel</span>
                    </Button>
                  </Link>
                )}
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="w-full min-h-[44px] text-sm text-rose-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  <span>Log out</span>
                </Button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button
                    variant="outline"
                    className="w-full min-h-[44px] text-sm font-medium rounded-xl border-white/15"
                  >
                    <span>Log in</span>
                  </Button>
                </Link>
                <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full min-h-[44px] text-sm font-semibold rounded-xl">
                    <span>Get Started</span>
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
