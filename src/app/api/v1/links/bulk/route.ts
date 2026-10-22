import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth/auth-utils";
import { createAdminClient } from "@/lib/supabase/admin";
import { validateDestinationUrl } from "@/lib/urls/validation";
import { generateShortCode, validateCustomSlug, isReservedSlug } from "@/lib/urls/code-generator";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit/rate-limiter";
import { getAppBaseUrl } from "@/lib/utils";

const bulkRowSchema = z.object({
  url: z.string().min(1, "URL is required"),
  title: z.string().optional().nullable(),
  customSlug: z.string().optional().nullable(),
});

const bulkRequestSchema = z.object({
  rows: z.array(bulkRowSchema).min(1, "At least one URL is required").max(50, "Maximum 50 URLs per bulk request"),
});

export async function POST(req: NextRequest) {
  try {
    const session = await getSessionUser();
    const clientIp = getClientIp(req.headers);

    // Bulk creation requires registered user to avoid mass spam
    if (!session.user) {
      return NextResponse.json(
        { error: "Bulk URL shortening requires an authenticated user account." },
        { status: 401 }
      );
    }

    // Rate limiting for bulk actions: max 10 bulk batches per hour
    const rateCheck = await checkRateLimit(session.user.id, "bulk-create", 10, 3600);
    if (!rateCheck.success) {
      return NextResponse.json(
        { error: "Bulk creation rate limit exceeded. Please try again later." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    const parseResult = bulkRequestSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.errors[0]?.message || "Invalid bulk payload." },
        { status: 400 }
      );
    }

    const adminDb = createAdminClient();
    const baseUrl = getAppBaseUrl();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const successful: any[] = [];
    const failed: { row: number; url: string; error: string }[] = [];

    const rows = parseResult.data.rows;

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const rowIndex = i + 1;

      // Validate URL
      const urlValidation = validateDestinationUrl(row.url);
      if (!urlValidation.isValid || !urlValidation.normalizedUrl) {
        failed.push({
          row: rowIndex,
          url: row.url,
          error: urlValidation.error || "Invalid destination URL",
        });
        continue;
      }

      const destinationUrl = urlValidation.normalizedUrl;

      // Handle custom slug or code generation
      let finalCode = "";
      if (row.customSlug && row.customSlug.trim().length > 0) {
        const slugValidation = validateCustomSlug(row.customSlug);
        if (!slugValidation.isValid || !slugValidation.normalizedSlug) {
          failed.push({
            row: rowIndex,
            url: row.url,
            error: slugValidation.error || "Invalid custom alias",
          });
          continue;
        }

        const { data: existing } = await adminDb
          .from("links")
          .select("id")
          .eq("short_code", slugValidation.normalizedSlug)
          .single();

        if (existing) {
          failed.push({
            row: rowIndex,
            url: row.url,
            error: `Alias '${row.customSlug}' is already taken`,
          });
          continue;
        }

        finalCode = slugValidation.normalizedSlug;
      } else {
        // Generate random unique code
        let generated = "";
        let attempts = 0;
        let isAvailable = false;

        while (!isAvailable && attempts < 5) {
          attempts++;
          generated = generateShortCode(7);
          if (isReservedSlug(generated)) continue;

          const { data: existing } = await adminDb
            .from("links")
            .select("id")
            .eq("short_code", generated)
            .single();

          if (!existing) isAvailable = true;
        }

        if (!isAvailable) {
          failed.push({
            row: rowIndex,
            url: row.url,
            error: "Failed to generate unique short code",
          });
          continue;
        }

        finalCode = generated;
      }

      // Insert link
      const { data: created, error: insertError } = await adminDb
        .from("links")
        .insert({
          owner_id: session.user.id,
          short_code: finalCode,
          destination_url: destinationUrl,
          title: row.title?.trim() || null,
          status: "active",
          click_count: 0,
        })
        .select()
        .single();

      if (insertError || !created) {
        failed.push({
          row: rowIndex,
          url: row.url,
          error: "Database error during insertion",
        });
        continue;
      }

      successful.push({
        row: rowIndex,
        id: created.id,
        shortCode: finalCode,
        shortUrl: `${baseUrl}/${finalCode}`,
        destinationUrl: destinationUrl,
        title: created.title,
        createdAt: created.created_at,
      });
    }

    return NextResponse.json({
      totalProcessed: rows.length,
      successCount: successful.length,
      failureCount: failed.length,
      successful,
      failed,
    });
  } catch (err) {
    console.error("Bulk shortener error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

