import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit/rate-limiter";

const abuseReportSchema = z.object({
  shortUrl: z.string().min(1, "Short URL is required"),
  reason: z.enum([
    "phishing",
    "malware",
    "spam",
    "scam",
    "copyright",
    "illegal_content",
    "other",
  ]),
  description: z.string().max(2000).optional().nullable(),
  reporterEmail: z.string().email().optional().nullable(),
});

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIp(req.headers);

    // Rate-limit abuse report submissions (5 per 15 min)
    const rateCheck = await checkRateLimit(clientIp, "abuse-report", 5, 900);
    if (!rateCheck.success) {
      return NextResponse.json(
        { error: "Too many report submissions. Please wait a while before submitting again." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    const parseResult = abuseReportSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.errors[0]?.message || "Invalid report data." },
        { status: 400 }
      );
    }

    const { shortUrl, reason, description, reporterEmail } = parseResult.data;

    const adminDb = createAdminClient();

    // Check if the short URL corresponds to a link in our database
    let matchedLinkId: string | null = null;
    try {
      const parsed = new URL(shortUrl.startsWith("http") ? shortUrl : `https://${shortUrl}`);
      const code = parsed.pathname.replace(/^\/+/, "");
      if (code) {
        const { data: link } = await adminDb
          .from("links")
          .select("id")
          .eq("short_code", code)
          .single();
        if (link) {
          matchedLinkId = link.id;
        }
      }
    } catch {
      // If parsing fails, proceed with null link_id
    }

    const { error: insertError } = await adminDb.from("abuse_reports").insert({
      link_id: matchedLinkId,
      reported_url: shortUrl,
      reason,
      description: description || null,
      reporter_email: reporterEmail || null,
      status: "pending",
    });

    if (insertError) {
      console.error("Error inserting abuse report:", insertError);
      return NextResponse.json(
        { error: "Failed to record abuse report. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your report has been submitted to our trust & safety team for review.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Abuse report error:", err);
    return NextResponse.json({ error: "Failed to process abuse report." }, { status: 500 });
  }
}

