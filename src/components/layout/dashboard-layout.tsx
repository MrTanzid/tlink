"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Link2,
  LayoutDashboard,
  BarChart3,
  QrCode,
  Settings,
  ShieldCheck,
  LogOut,
  Plus,
  Layers,
  Compass,
  Menu,
  X,
  ExternalLink,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/ui/logo";
import { createClient } from "@/lib/supabase/client";
import { isAuthorizedSuperAdmin } from "@/lib/auth/admin-constants";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

// Persistent session cache across dashboard tab navigations
let cachedSession: { userEmail: string; isAdmin: boolean; timestamp: number } | null = null;

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileSidebarOpen, setMobileSidebarOpen] = React.useState(false);
  const [userEmail, setUserEmail] = React.useState<string | null>(() => cachedSession?.userEmail || null);
  const [isAdmin, setIsAdmin] = React.useState<boolean>(() => cachedSession?.isAdmin || false);
  const [loading, setLoading] = React.useState<boolean>(() => !cachedSession);
  const supabase = React.useMemo(() => createClient(), []);

  React.useEffect(() => {
    // If we have a fresh session (< 5 mins), avoid blocking round-trips
    if (cachedSession && Date.now() - cachedSession.timestamp < 300000) {
      return;
    }

    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        cachedSession = null;
        router.push("/login?redirect=" + encodeURIComponent(pathname));
        return;
      }
      const email = user.email || null;
      setUserEmail(email);

      const isSuper = isAuthorizedSuperAdmin(email, user.id);
      if (!isSuper) {
        setIsAdmin(false);
        cachedSession = {
          userEmail: email || "Account",
          isAdmin: false,
          timestamp: Date.now(),
        };
        setLoading(false);
        return;
      }

      supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single()
        .then(
          ({ data }) => {
            const admin = Boolean(data?.role === "admin");
            setIsAdmin(admin);
            cachedSession = {
              userEmail: email || "Account",
              isAdmin: admin,
              timestamp: Date.now(),
            };
            setLoading(false);
          },
          () => {
            setIsAdmin(false);
            setLoading(false);
          }
        );
    });
  }, [supabase, router, pathname]);

  const navItems = [
    { label: "Links", href: "/dashboard", icon: LayoutDashboard },
    { label: "Link in Bio", href: "/dashboard/bio", icon: Smartphone },
    { label: "Overview Analytics", href: "/dashboard/analytics", icon: BarChart3 },
    { label: "QR Codes", href: "/dashboard/qr-code", icon: QrCode },
    { label: "Bulk Shortener", href: "/dashboard/bulk", icon: Layers },
    { label: "UTM Builder", href: "/dashboard/utm-builder", icon: Compass },
    { label: "Account Settings", href: "/dashboard/settings", icon: Settings },
  ];

  const handleLogout = async () => {
    cachedSession = null;
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row transition-colors">
      {/* Mobile Top Header (Sticky) */}
      <div className="md:hidden flex items-center justify-between border-b border-border bg-card/95 backdrop-blur-xs px-4 py-3 sticky top-0 z-30">
        <Logo size="sm" />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground bg-surface-2 border border-border"
            aria-label="Toggle navigation menu"
          >
            {mobileSidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-border bg-card flex flex-col justify-between transition-transform duration-200 md:static md:translate-x-0 ${
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center justify-between px-5 border-b border-border">
            <Logo size="sm" />
            <div className="hidden md:block">
              <ThemeToggle />
            </div>
          </div>

          {/* Nav links */}
          <div className="flex-1 overflow-y-auto px-3 py-5 space-y-1.5 scrollbar-thin">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileSidebarOpen(false)}
                  className={`group relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-[color,background-color,border-color] duration-100 ${
                    isActive
                      ? "bg-surface-2 text-foreground font-semibold border border-border shadow-xs text-palette-lime dark:text-palette-lime before:absolute before:left-0 before:top-2 before:bottom-2 before:w-1 before:rounded-r before:bg-palette-lime"
                      : "text-muted-foreground hover:bg-surface-2/80 hover:text-foreground"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive
                        ? "text-palette-lime"
                        : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            {isAdmin && (
              <div className="pt-4 mt-4 border-t border-border">
                <Link
                  href="/admin"
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 transition-colors"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>Admin Panel</span>
                </Link>
              </div>
            )}
          </div>

          {/* User profile footer */}
          <div className="p-3.5 border-t border-border bg-surface-2/30">
            <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-surface-1/70 border border-border/50 shadow-xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-surface-3 flex items-center justify-center font-mono font-bold text-xs text-foreground uppercase border border-border shrink-0 relative">
                  {(userEmail || "A").charAt(0)}
                  <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-card" />
                </div>
                <div className="min-w-0 pr-1">
                  <p className="text-xs font-semibold text-foreground truncate font-mono">
                    {userEmail || "Account"}
                  </p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-[10px] text-palette-lime font-mono font-medium">Free Plan</span>
                    <span className="text-muted-foreground/40 text-[9px]">•</span>
                    <span className="text-[10px] text-muted-foreground font-mono">No Limits</span>
                  </div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-1.5 rounded-lg hover:bg-surface-2 text-muted-foreground hover:text-rose-500 active:scale-95 transition-all"
                title="Log out"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
            <Link
              href="/"
              target="_blank"
              className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground hover:text-foreground pt-2.5 transition-colors group"
            >
              <span>View homepage</span>
              <ExternalLink className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 overflow-y-auto min-h-screen">
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">{children}</div>
      </main>

      {/* Backdrop for mobile sidebar */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}
    </div>
  );
}
