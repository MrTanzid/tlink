import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createAdminClient } from "@/lib/supabase/admin";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit/rate-limiter";

export async function POST(
  req: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const code = params.code?.trim();
    const clientIp = getClientIp(req.headers);

    // Rate-limit password guessing to prevent brute-force attacks
    const rateCheck = await checkRateLimit(
      `${clientIp}:${code}`,
      "verify-password",
      6,
      900 // 6 attempts per 15 minutes
    );

    if (!rateCheck.success) {
      return NextResponse.json(
        { error: "Too many password attempts. Please wait 15 minutes before trying again." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    const password = body?.password;

    if (!password || typeof password !== "string") {
      return NextResponse.json({ error: "Password is required." }, { status: 400 });
    }

    const adminDb = createAdminClient();
    const { data: link, error } = await adminDb
      .from("links")
      .select("id, short_code, destination_url, status, expires_at, starts_at, password_hash")
      .eq("short_code", code)
      .single();

    if (error || !link) {
      return NextResponse.json({ error: "Link not found." }, { status: 404 });
    }

    if (!link.password_hash) {
      return NextResponse.json({ destinationUrl: link.destination_url });
    }

    const isMatch = await bcrypt.compare(password, link.password_hash);
    if (!isMatch) {
      return NextResponse.json(
        { error: "Incorrect password. Please try again." },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      destinationUrl: link.destination_url,
    });
  } catch (err) {
    console.error("Error verifying link password:", err);
    return NextResponse.json({ error: "Failed to verify password." }, { status: 500 });
  }
}

