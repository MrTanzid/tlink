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
  Search,
  Command,
  ArrowRight,
  BookOpen,
  Newspaper,
  HelpCircle,
  Info,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/ui/logo";
import { createClient } from "@/lib/supabase/client";

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [user, setUser] = React.useState<unknown | null>(null);
  const [isAdmin, setIsAdmin] = React.useState(false);
  const supabase = React.useMemo(() => createClient(), []);

  React.useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      if (user) {
        supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single()
          .then(({ data }) => {
            if (data?.role === "admin") {
              setIsAdmin(true);
            }
          });
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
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

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* TLink Brand Mark */}
        <div className="flex items-center shrink-0">
          <Logo size="md" />
        </div>

        {/* Search / Command Trigger Bar (Docs & API Quick Access) */}
        <Link
          href="/docs"
          className="flex-1 max-w-xs lg:max-w-sm hidden md:flex items-center justify-between px-3.5 py-1.5 text-xs rounded-lg border border-border bg-surface-2/60 text-muted-foreground hover:border-zinc-400 dark:hover:border-zinc-700 hover:text-foreground hover:bg-surface-2 transition-all shadow-subtle"
        >
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-muted-foreground" />
            <span>Search docs, guides & API...</span>
          </div>
          <kbd className="hidden lg:inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground bg-surface-1 rounded border border-border">
            <Command className="w-3 h-3" /> K
          </kbd>
        </Link>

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
        <div className="flex items-center gap-2">
          {user ? (
            <div className="flex items-center gap-2">
              {isAdmin && (
                <Link href="/admin" className="hidden sm:inline-flex">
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

              <Link href="/dashboard">
                <Button size="sm" className="h-9 px-3.5 rounded-xl font-semibold text-xs gap-1.5 shadow-xs">
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span>Dashboard</span>
                </Button>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-muted-foreground hover:text-rose-500 bg-surface-2/60 border border-border/60 hover:bg-surface-2 transition-colors active:scale-95"
                title="Log out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login" className="hidden sm:inline-flex">
                <Button variant="ghost" size="sm" className="h-9 px-3 text-xs font-medium">
                  Log in
                </Button>
              </Link>

              <Link href="/signup">
                <Button size="sm" className="h-9 px-3.5 rounded-xl font-semibold text-xs gap-1.5 shadow-xs">
                  <span>Get Started</span>
                  <ArrowRight className="h-3 w-3" />
                </Button>
              </Link>
            </div>
          )}

          <ThemeToggle />

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Toggle mobile menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground bg-surface-2/60 border border-border/60 hover:bg-surface-2 transition-colors active:scale-95"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border bg-background p-4 space-y-3 animate-in fade-in slide-in-from-top-2">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium ${
                    pathname === link.href
                      ? "bg-surface-2 text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-surface-2"
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4 text-muted-foreground" />}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-2 border-t border-border flex flex-col gap-2">
            {user ? (
              <>
                <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full gap-2">
                    <LayoutDashboard className="h-4 w-4" />
                    <span>Open Dashboard</span>
                  </Button>
                </Link>
                {isAdmin && (
                  <Link href="/admin" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full gap-2 text-amber-600 border-amber-500/30">
                      <ShieldCheck className="h-4 w-4" />
                      <span>Admin Moderation</span>
                    </Button>
                  </Link>
                )}
                <Button variant="ghost" onClick={handleLogout} className="w-full text-rose-500">
                  <LogOut className="h-4 w-4 mr-2" />
                  Log Out
                </Button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full text-xs">
                    Log in
                  </Button>
                </Link>
                <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full text-xs font-semibold">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
