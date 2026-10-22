"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Link2,
  LayoutDashboard,
  BarChart3,
  QrCode,
  Tag,
  Settings,
  ShieldCheck,
  LogOut,
  Plus,
  Layers,
  Compass,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { createClient } from "@/lib/supabase/client";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileSidebarOpen, setMobileSidebarOpen] = React.useState(false);
  const [userEmail, setUserEmail] = React.useState<string | null>(null);
  const [isAdmin, setIsAdmin] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  const supabase = React.useMemo(() => createClient(), []);

  React.useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push("/login?redirect=" + encodeURIComponent(pathname));
        return;
      }
      setUserEmail(user.email || null);
      supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single()
        .then(({ data }) => {
          if (data?.role === "admin") {
            setIsAdmin(true);
          }
          setLoading(false);
        });
    });
  }, [supabase, router, pathname]);

  const navItems = [
    { label: "Links", href: "/dashboard", icon: LayoutDashboard },
    { label: "Overview Analytics", href: "/dashboard/analytics", icon: BarChart3 },
    { label: "QR Codes", href: "/dashboard/qr-code", icon: QrCode },
    { label: "Bulk Shortener", href: "/dashboard/bulk", icon: Layers },
    { label: "UTM Builder", href: "/dashboard/utm-builder", icon: Compass },
    { label: "Tags", href: "/dashboard/tags", icon: Tag },
    { label: "Account Settings", href: "/dashboard/settings", icon: Settings },
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row transition-colors">
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between border-b border-border bg-card px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-base">
          <div className="w-8 h-8 relative rounded-xl bg-foreground text-background flex items-center justify-center shadow-xs shrink-0 overflow-hidden">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[68%] h-[68%]" aria-hidden="true">
              <path d="M5 8.5C5 7.67157 5.67157 7 6.5 7H25.5C26.3284 7 27 7.67157 27 8.5V11C27 11.5523 26.5523 12 26 12H6C5.44772 12 5 11.5523 5 11V8.5Z" fill="currentColor" />
              <path d="M13.5 13.5C13.5 12.9477 13.9477 12.5 14.5 12.5H17.5C18.0523 12.5 18.5 12.9477 18.5 13.5V23.5C18.5 24.3284 17.8284 25 17 25H15C14.1716 25 13.5 24.3284 13.5 23.5V13.5Z" fill="currentColor" />
              <rect x="20.5" y="14" width="3" height="3" rx="1" fill="currentColor" opacity="0.45" />
            </svg>
          </div>
          <div className="flex items-center gap-1.5 leading-none">
            <span className="text-base font-bold font-mono tracking-tight text-foreground">TTech</span>
            <span className="text-[10px] font-mono font-semibold text-primary px-1.5 py-0.5 rounded bg-surface-2 border border-border">Link</span>
          </div>
        </Link>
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
            <Link href="/" className="flex items-center gap-2.5 font-bold text-base tracking-tight group">
              <div className="w-8 h-8 relative rounded-xl bg-foreground text-background flex items-center justify-center shadow-xs shrink-0 overflow-hidden group-hover:scale-105 transition-transform">
                <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[68%] h-[68%]" aria-hidden="true">
                  <path d="M5 8.5C5 7.67157 5.67157 7 6.5 7H25.5C26.3284 7 27 7.67157 27 8.5V11C27 11.5523 26.5523 12 26 12H6C5.44772 12 5 11.5523 5 11V8.5Z" fill="currentColor" />
                  <path d="M13.5 13.5C13.5 12.9477 13.9477 12.5 14.5 12.5H17.5C18.0523 12.5 18.5 12.9477 18.5 13.5V23.5C18.5 24.3284 17.8284 25 17 25H15C14.1716 25 13.5 24.3284 13.5 23.5V13.5Z" fill="currentColor" />
                  <rect x="20.5" y="14" width="3" height="3" rx="1" fill="currentColor" opacity="0.45" />
                </svg>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="text-base font-bold font-mono tracking-tight text-foreground">TTech</span>
                  <span className="text-[10px] font-mono font-semibold text-primary px-1.5 py-0.5 rounded bg-surface-2 border border-border">Link</span>
                </div>
                <span className="text-[9px] tracking-wider uppercase font-mono font-medium text-muted-foreground mt-0.5">Link Intelligence</span>
              </div>
            </Link>
            <div className="hidden md:block">
              <ThemeToggle />
            </div>
          </div>

          {/* Nav links */}
          <div className="flex-1 overflow-y-auto px-3 py-5 space-y-1">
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
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? "bg-surface-2 text-foreground font-semibold border border-border shadow-xs"
                      : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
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
          <div className="p-4 border-t border-border bg-surface-2/30">
            <div className="flex items-center justify-between mb-2">
              <div className="min-w-0 pr-2">
                <p className="text-xs font-semibold text-foreground truncate font-mono">
                  {userEmail || "Account"}
                </p>
                <p className="text-[10px] text-muted-foreground font-mono">Free Plan • No Limit</p>
              </div>
              <button
                onClick={handleLogout}
                className="p-1.5 rounded-lg hover:bg-surface-2 text-muted-foreground hover:text-rose-500 transition-colors"
                title="Log out"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
            <Link href="/" target="_blank" className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground hover:text-foreground pt-1 transition-colors">
              <span>View homepage</span>
              <ExternalLink className="h-3 w-3" />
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
