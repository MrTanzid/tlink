import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getAppBaseUrl } from "@/lib/utils";

export async function GET(
  _req: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const code = params.code?.trim();
    if (!code) {
      return NextResponse.json({ error: "Missing short code" }, { status: 400 });
    }

    const adminDb = createAdminClient();
    const { data: link, error } = await adminDb
      .from("links")
      .select("id, short_code, destination_url, title, status, expires_at, starts_at, password_hash, created_at")
      .eq("short_code", code)
      .single();

    if (error || !link) {
      return NextResponse.json({ error: "This short link doesn't exist." }, { status: 404 });
    }

    const hasPassword = !!link.password_hash;
    const now = new Date();

    let status = link.status;
    if (link.expires_at && new Date(link.expires_at) < now) {
      status = "expired";
    } else if (link.starts_at && new Date(link.starts_at) > now) {
      status = "scheduled";
    }

    // Do not reveal password-protected destination in public preview metadata
    const destinationPreview = hasPassword
      ? null
      : link.destination_url;

    return NextResponse.json({
      shortCode: link.short_code,
      shortUrl: `${getAppBaseUrl()}/${link.short_code}`,
      title: link.title,
      destinationUrl: destinationPreview,
      status,
      hasPassword,
      createdAt: link.created_at,
    });
  } catch (err) {
    console.error("Error fetching link preview metadata:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

