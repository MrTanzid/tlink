"use client";

import * as React from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { User, Shield, Lock, AlertTriangle, CheckCircle2, AlertCircle } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { createClient } from "@/lib/supabase/client";

export default function DashboardSettingsPage() {
  const [profile, setProfile] = React.useState<{
    id: string;
    display_name: string | null;
    avatar_url: string | null;
    role: string;
    status: string;
    email?: string;
  } | null>(null);

  const [displayName, setDisplayName] = React.useState("");
  const [savingProfile, setSavingProfile] = React.useState(false);

  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [savingPassword, setSavingPassword] = React.useState(false);
  const [passwordError, setPasswordError] = React.useState<string | null>(null);

  const [deleteModalOpen, setDeleteModalOpen] = React.useState(false);
  const [deleting, setDeleting] = React.useState(false);

  const { toast } = useToast();
  const supabase = React.useMemo(() => createClient(), []);

  const loadProfile = React.useCallback(async () => {
    try {
      const res = await fetch("/api/v1/me/profile");
      if (res.ok) {
        const data = await res.json();
        setProfile({
          id: data.user.id,
          email: data.user.email,
          display_name: data.profile?.display_name || "",
          avatar_url: data.profile?.avatar_url || null,
          role: data.profile?.role || "user",
          status: data.profile?.status || "active",
        });
        setDisplayName(data.profile?.display_name || "");
      }
    } catch (err) {
      console.error("Failed to load profile:", err);
    }
  }, []);

  React.useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);

    try {
      const res = await fetch("/api/v1/me/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ displayName }),
      });

      if (res.ok) {
        toast("Profile updated successfully.", "success");
        loadProfile();
      } else {
        toast("Failed to update profile.", "error");
      }
    } catch {
      toast("Network error.", "error");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);

    if (newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }

    setSavingPassword(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        setPasswordError(error.message);
      } else {
        toast("Password updated successfully.", "success");
        setNewPassword("");
        setConfirmPassword("");
      }
    } catch {
      setPasswordError("Failed to update password.");
    } finally {
      setSavingPassword(false);
    }
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      // Sign out and redirect
      await supabase.auth.signOut();
      window.location.href = "/";
    } catch {
      toast("Error logging out.", "error");
      setDeleting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 max-w-4xl">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Account & Security Settings
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Manage your personal profile, credentials, and security preferences.
          </p>
        </div>

        {/* Profile Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2 text-primary">
              <User className="h-4 w-4" />
              <CardTitle className="text-base font-bold">Profile Details</CardTitle>
            </div>
            <CardDescription className="text-xs">
              Your public identity and account role.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-md">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5">
                  Email Address
                </label>
                <Input
                  value={profile?.email || ""}
                  disabled
                  className="bg-muted cursor-not-allowed opacity-80 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5">
                  Display Name
                </label>
                <Input
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Your Name"
                  className="text-xs"
                />
              </div>

              <div className="flex items-center gap-3 pt-1">
                <span className="text-xs text-muted-foreground">Account Status:</span>
                <Badge variant={profile?.status === "active" ? "success" : "destructive"}>
                  {profile?.status || "active"}
                </Badge>
                <span className="text-xs text-muted-foreground ml-2">Role:</span>
                <Badge variant={profile?.role === "admin" ? "warning" : "default"}>
                  {profile?.role || "user"}
                </Badge>
              </div>

              <div className="pt-2">
                <Button type="submit" size="sm" isLoading={savingProfile}>
                  Save Profile Changes
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Password Security Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2 text-primary">
              <Lock className="h-4 w-4" />
              <CardTitle className="text-base font-bold">Change Password</CardTitle>
            </div>
            <CardDescription className="text-xs">
              Update your account password to ensure strong security.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUpdatePassword} className="space-y-4 max-w-md">
              <div>
                <label htmlFor="settings-new-password" className="block text-xs font-semibold text-foreground mb-1.5">
                  New Password
                </label>
                <Input
                  id="settings-new-password"
                  name="newPassword"
                  type="password"
                  placeholder="Min 6 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  className="text-xs"
                />
              </div>

              <div>
                <label htmlFor="settings-confirm-password" className="block text-xs font-semibold text-foreground mb-1.5">
                  Confirm New Password
                </label>
                <Input
                  id="settings-confirm-password"
                  name="confirmPassword"
                  type="password"
                  placeholder="Repeat new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  className="text-xs"
                />
              </div>

              {passwordError && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{passwordError}</span>
                </div>
              )}

              <div className="pt-2">
                <Button type="submit" size="sm" isLoading={savingPassword}>
                  Update Password
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-destructive/30">
          <CardHeader>
            <div className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-4 w-4" />
              <CardTitle className="text-base font-bold text-destructive">Danger Zone</CardTitle>
            </div>
            <CardDescription className="text-xs">
              Permanent account termination and data removal.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-foreground">Sign Out of All Sessions</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Invalidate active sessions on all your browsers and devices.
                </p>
              </div>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setDeleteModalOpen(true)}
              >
                Sign Out & Disconnect
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Sign Out of Session"
        description="Are you sure you want to end your current session?"
      >
        <div className="space-y-4">
          <p className="text-xs text-muted-foreground">
            You will be logged out of your account on this device and redirected to the home page.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteAccount} isLoading={deleting}>
              Confirm Sign Out
            </Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}

