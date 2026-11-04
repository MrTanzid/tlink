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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { createClient } from "@/lib/supabase/client";
import { isAuthorizedSuperAdmin } from "@/lib/auth/admin-constants";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { getLangFromPathname, getTranslations } from "@/i18n/utils";

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [user, setUser] = React.useState<unknown | null>(null);
  const [isAdmin, setIsAdmin] = React.useState(false);
  const supabase = React.useMemo(() => createClient(), []);

  // Close mobile menu on pathname change
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Handle ESC key and scroll lock
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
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

  const currentLang = getLangFromPathname(pathname);
  const t = getTranslations(currentLang);

  const navLinks = [
    { label: t.nav.docs, href: "/docs", icon: BookOpen },
    { label: t.nav.blog, href: "/blog", icon: Newspaper },
    { label: t.nav.faq, href: "/faq", icon: HelpCircle },
    { label: t.nav.about, href: "/about", icon: Info },
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border/80 dark:border-white/10 bg-background/85 backdrop-blur-md transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* TLink Brand Mark */}
          <div className="flex items-center shrink-0">
            <Logo size="md" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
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

          {/* Action Controls & Theme Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Language Switcher */}
            <LanguageSwitcher variant="header" />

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
                      <span>{t.nav.admin}</span>
                    </Button>
                  </Link>
                )}

                <Link href="/dashboard" rel="nofollow" className="hidden min-[400px]:inline-flex">
                  <Button size="sm" className="h-9 px-3.5 rounded-xl font-semibold text-xs gap-1.5 shadow-xs">
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    <span>{t.nav.dashboard}</span>
                  </Button>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="hidden min-[400px]:flex w-9 h-9 sm:w-10 sm:h-10 rounded-xl items-center justify-center text-muted-foreground hover:text-rose-500 bg-surface-2/60 border border-border/60 dark:border-white/10 hover:bg-surface-2 transition-colors active:scale-95 touch-manipulation"
                  title={t.nav.logout}
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <Link href="/login" className="hidden sm:inline-flex">
                  <Button variant="ghost" size="sm" className="h-9 px-3 text-xs font-medium">
                    {t.nav.login}
                  </Button>
                </Link>

                <Link href="/signup" className="hidden min-[420px]:inline-flex">
                  <Button size="sm" className="h-9 px-3.5 rounded-xl font-semibold text-xs gap-1.5 shadow-xs">
                    <span>{t.nav.signup}</span>
                    <ArrowRight className="h-3 w-3" />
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
              className="md:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-foreground bg-surface-2/80 dark:bg-surface-2 border border-border/80 dark:border-white/15 hover:bg-surface-2 transition-colors active:scale-95 touch-manipulation shrink-0"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Backdrop Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-16 bg-black/60 backdrop-blur-xs z-30 md:hidden animate-in fade-in duration-200"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed top-16 left-0 right-0 z-40 md:hidden border-b border-border bg-background/98 backdrop-blur-xl p-4 sm:p-5 shadow-2xl space-y-4 animate-in fade-in slide-in-from-top-2 duration-200 max-h-[calc(100vh-4rem)] overflow-y-auto">
          {/* Navigation Links */}
          <nav className="flex flex-col gap-1.5">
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

          {/* Action / Auth Buttons */}
          <div className="pt-3 border-t border-border/80 dark:border-white/10 flex flex-col gap-2.5">
            {/* Mobile Language Switcher */}
            <LanguageSwitcher variant="mobile" className="pb-1" />

            {user ? (
              <>
                <Link href="/dashboard" rel="nofollow" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full gap-2 min-h-[44px] text-sm font-semibold rounded-xl">
                    <LayoutDashboard className="h-4 w-4" />
                    <span>{t.nav.dashboard}</span>
                  </Button>
                </Link>
                {isAdmin && (
                  <Link href="/admin" rel="nofollow" onClick={() => setMobileMenuOpen(false)}>
                    <Button
                      variant="outline"
                      className="w-full gap-2 min-h-[44px] text-sm text-amber-500 border-amber-500/30 rounded-xl"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      <span>{t.nav.admin}</span>
                    </Button>
                  </Link>
                )}
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="w-full min-h-[44px] text-sm text-rose-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  <span>{t.nav.logout}</span>
                </Button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button
                    variant="outline"
                    className="w-full min-h-[44px] text-xs font-medium rounded-xl border-border/80 dark:border-white/15"
                  >
                    <span>{t.nav.login}</span>
                  </Button>
                </Link>
                <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full min-h-[44px] text-xs font-semibold rounded-xl bg-palette-lime text-black hover:brightness-105 shadow-xs">
                    <span>{t.nav.signup}</span>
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
