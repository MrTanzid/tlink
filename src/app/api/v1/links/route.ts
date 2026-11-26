import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { validateDestinationUrl } from "@/lib/urls/validation";
import { assertSafeDestinationUrl } from "@/lib/urls/ssrf-server";
import { generateShortCode, validateCustomSlug, isReservedSlug } from "@/lib/urls/code-generator";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit/rate-limiter";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getAppBaseUrl } from "@/lib/utils";
import { saveLinkAdvancedMeta } from "@/lib/urls/link-metadata";

const createLinkSchema = z.object({
  url: z.string().min(1, "URL is required"),
  customSlug: z.string().optional().nullable(),
  title: z.string().max(255).optional().nullable(),
  expiresAt: z.string().datetime().optional().nullable(),
  startsAt: z.string().datetime().optional().nullable(),
  maxClicks: z.number().int().positive().optional().nullable(),
  password: z.string().min(4, "Password must be at least 4 characters").optional().nullable(),
  tags: z.array(z.string()).optional(),
  isAbTest: z.boolean().optional(),
  variants: z
    .array(
      z.object({
        destinationUrl: z.string().min(1),
        weight: z.number().int().min(1).max(99).default(50),
        label: z.string().default("Variant B"),
      })
    )
    .optional(),
  iosUrl: z.string().optional().nullable(),
  androidUrl: z.string().optional().nullable(),
  geoTargets: z.record(z.string()).optional().nullable(),
  ogTitle: z.string().max(255).optional().nullable(),
  ogDescription: z.string().max(1000).optional().nullable(),
  ogImage: z.string().optional().nullable(),
  webhookUrl: z.string().optional().nullable(),
});

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIp(req.headers);
    const supabase = createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    // 1. Rate Limiting: stricter for guests, higher for authenticated users
    const rateLimitIdentifier = user ? user.id : clientIp;
    const rateLimitAction = user ? "user-create-link" : "guest-create-link";
    const maxAllowed = user ? 120 : 15; // 120/hr for users, 15/hr for guests
    const windowSeconds = 3600;

    const rateResult = await checkRateLimit(rateLimitIdentifier, rateLimitAction, maxAllowed, windowSeconds);
    if (!rateResult.success) {
      return NextResponse.json(
        {
          error: "You've created too many links in a short time. Please try again later.",
          remaining: 0,
          reset: rateResult.reset,
        },
        { status: 429 }
      );
    }

    // 2. Parse & Validate request body
    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
    }

    const parseResult = createLinkSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.errors[0]?.message || "Invalid input data." },
        { status: 400 }
      );
    }

    const {
      url,
      customSlug,
      title,
      expiresAt,
      startsAt,
      maxClicks,
      password,
      tags,
      isAbTest,
      variants,
      iosUrl,
      androidUrl,
      geoTargets,
      ogTitle,
      ogDescription,
      ogImage,
      webhookUrl,
    } = parseResult.data;

    // 3. Server-side destination URL validation & DNS-aware SSRF protection
    const ssrfValidation = await assertSafeDestinationUrl(url);
    if (!ssrfValidation.safe || !ssrfValidation.normalizedUrl) {
      return NextResponse.json({ error: ssrfValidation.error || "Enter a valid HTTP or HTTPS URL." }, { status: 400 });
    }

    const destinationUrl = ssrfValidation.normalizedUrl;

    // Use admin client for database operations to ensure atomic code allocation and policy adherence
    const adminDb = createAdminClient();

    // 4. Handle Custom Slug or generate unique random code
    let finalCode = "";

    if (customSlug && customSlug.trim().length > 0) {
      // Guests cannot specify custom aliases
      if (!user) {
        return NextResponse.json(
          { error: "Custom aliases are available only for registered accounts. Please log in or sign up." },
          { status: 403 }
        );
      }

      const slugValidation = validateCustomSlug(customSlug);
      if (!slugValidation.isValid || !slugValidation.normalizedSlug) {
        return NextResponse.json(
          { error: slugValidation.error || "Invalid custom alias." },
          { status: 400 }
        );
      }

      const desiredSlug = slugValidation.normalizedSlug;

      // Check collision
      const { data: existing } = await adminDb
        .from("links")
        .select("id")
        .eq("short_code", desiredSlug)
        .single();

      if (existing) {
        return NextResponse.json(
          { error: "This short link is already taken. Try another name." },
          { status: 409 }
        );
      }

      finalCode = desiredSlug;
    } else {
      // Generate random code with collision retry loop
      let attempts = 0;
      let generated = "";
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

        if (!existing) {
          isAvailable = true;
        }
      }

      if (!isAvailable) {
        return NextResponse.json(
          { error: "Could not generate a unique short code. Please try again." },
          { status: 500 }
        );
      }

      finalCode = generated;
    }

    // 5. Password hashing if password protection configured
    let passwordHash: string | null = null;
    if (password && password.trim().length > 0) {
      if (!user) {
        return NextResponse.json(
          { error: "Password protection requires a registered account." },
          { status: 403 }
        );
      }
      passwordHash = await bcrypt.hash(password, 10);
    }

    // 6. Save link to database
    const newLinkData = {
      owner_id: user ? user.id : null,
      short_code: finalCode,
      destination_url: destinationUrl,
      title: title?.trim() || null,
      status: "active",
      expires_at: expiresAt || null,
      starts_at: startsAt || null,
      max_clicks: maxClicks || null,
      password_hash: passwordHash,
      is_ab_test: !!isAbTest && Array.isArray(variants) && variants.length > 0,
      click_count: 0,
    };

    const { data: insertedLink, error: insertError } = await adminDb
      .from("links")
      .insert(newLinkData)
      .select()
      .single();

    if (insertError || !insertedLink) {
      console.error("Link insertion error:", insertError);
      return NextResponse.json(
        { error: "Failed to create short link. Please try again." },
        { status: 500 }
      );
    }

    // Save advanced metadata (OS, Geo, OpenGraph, Webhook)
    await saveLinkAdvancedMeta(insertedLink.id, finalCode, {
      iosUrl,
      androidUrl,
      geoTargets,
      ogTitle,
      ogDescription,
      ogImage,
      webhookUrl,
    });

    // Insert A/B testing variants if configured
    if (user && isAbTest && variants && Array.isArray(variants)) {
      for (const v of variants) {
        const vValidation = validateDestinationUrl(v.destinationUrl);
        if (vValidation.isValid && vValidation.normalizedUrl) {
          await adminDb.from("link_variants").insert({
            link_id: insertedLink.id,
            destination_url: vValidation.normalizedUrl,
            weight: v.weight || 50,
            label: v.label || "Variant B",
          });
        }
      }
    }

    // 7. Associate tags if specified and user is authenticated
    if (user && tags && Array.isArray(tags) && tags.length > 0) {
      for (const tagName of tags) {
        const cleanedName = tagName.trim();
        if (!cleanedName) continue;

        // Upsert tag
        const { data: tagRecord } = await adminDb
          .from("tags")
          .select("id")
          .eq("owner_id", user.id)
          .eq("name", cleanedName)
          .single();

        let tagId = tagRecord?.id;
        if (!tagId) {
          const { data: newTag } = await adminDb
            .from("tags")
            .insert({ owner_id: user.id, name: cleanedName })
            .select("id")
            .single();
          tagId = newTag?.id;
        }

        if (tagId) {
          await adminDb.from("link_tags").insert({
            link_id: insertedLink.id,
            tag_id: tagId,
          });
        }
      }
    }

    const canonicalShortUrl = `${getAppBaseUrl()}/${finalCode}`;

    return NextResponse.json(
      {
        id: insertedLink.id,
        shortCode: finalCode,
        shortUrl: canonicalShortUrl,
        destinationUrl: destinationUrl,
        title: insertedLink.title,
        status: insertedLink.status,
        expiresAt: insertedLink.expires_at,
        startsAt: insertedLink.starts_at,
        hasPassword: !!passwordHash,
        clickCount: 0,
        createdAt: insertedLink.created_at,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Unexpected error creating link:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred while creating the link." },
      { status: 500 }
    );
  }
}

