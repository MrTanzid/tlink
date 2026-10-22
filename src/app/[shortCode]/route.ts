import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
import { UAParser } from "ua-parser-js";
import { createAdminClient } from "@/lib/supabase/admin";
import { isReservedSlug } from "@/lib/urls/code-generator";
import { getAppBaseUrl } from "@/lib/utils";

// Common crawler user agents
const BOT_REGEX = /(bot|spider|crawl|slurp|facebookexternalhit|whatsapp|slackbot|telegrambot|twitterbot|linkedinbot|embedly|quora link preview|pinterest)/i;

export async function GET(
  req: NextRequest,
  { params }: { params: { shortCode: string } }
) {
  const code = params.shortCode?.trim();
  const baseUrl = getAppBaseUrl();

  // If code is empty or matches reserved slug, return 404
  if (!code || isReservedSlug(code)) {
    return NextResponse.redirect(`${baseUrl}/not-found`, 307);
  }

  try {
    const adminDb = createAdminClient();

    // Query link from database
    const { data: link, error } = await adminDb
      .from("links")
      .select("id, short_code, destination_url, status, expires_at, starts_at, max_clicks, password_hash, click_count, is_ab_test")
      .eq("short_code", code)
      .single();

    if (error || !link) {
      return NextResponse.redirect(`${baseUrl}/not-found?code=${encodeURIComponent(code)}`, 307);
    }

    // 1. Check suspended status
    if (link.status === "suspended") {
      return NextResponse.redirect(`${baseUrl}/disabled?code=${encodeURIComponent(code)}&reason=suspended`, 307);
    }

    // 2. Check disabled status
    if (link.status === "disabled") {
      return NextResponse.redirect(`${baseUrl}/disabled?code=${encodeURIComponent(code)}`, 307);
    }

    const now = new Date();

    // 3. Check activation date
    if (link.starts_at && new Date(link.starts_at) > now) {
      return NextResponse.redirect(`${baseUrl}/scheduled?code=${encodeURIComponent(code)}`, 307);
    }

    // 4. Check expiration date
    if (link.expires_at && new Date(link.expires_at) < now) {
      return NextResponse.redirect(`${baseUrl}/expired?code=${encodeURIComponent(code)}`, 307);
    }

    // 5. Check maximum click limit
    if (link.max_clicks !== null && link.max_clicks !== undefined && link.click_count >= link.max_clicks) {
      return NextResponse.redirect(`${baseUrl}/expired?code=${encodeURIComponent(code)}&reason=limit_reached`, 307);
    }

    // 6. Check password protection
    if (link.password_hash) {
      return NextResponse.redirect(`${baseUrl}/verify?code=${encodeURIComponent(code)}`, 307);
    }

    // 7. A/B Traffic Splitting calculation
    let targetDestination = link.destination_url;
    let selectedVariantId: string | null = null;

    if (link.is_ab_test) {
      const { data: variants } = await adminDb
        .from("link_variants")
        .select("id, destination_url, weight, label")
        .eq("link_id", link.id);

      if (variants && variants.length > 0) {
        // Roll random number 1 to 100
        const roll = Math.floor(Math.random() * 100) + 1;
        let cumulative = 0;
        for (const variant of variants) {
          cumulative += variant.weight;
          if (roll <= cumulative) {
            targetDestination = variant.destination_url;
            selectedVariantId = variant.id;
            break;
          }
        }
      }
    }

    // 7. Parse request analytics information
    const userAgent = req.headers.get("user-agent") || "";
    const isBot = BOT_REGEX.test(userAgent);

    const ua = new UAParser(userAgent);
    const browserFamily = ua.getBrowser().name || "Unknown";
    const osFamily = ua.getOS().name || "Unknown";
    const rawDevice = ua.getDevice().type;
    const deviceType = rawDevice
      ? rawDevice.charAt(0).toUpperCase() + rawDevice.slice(1)
      : "Desktop";

    // Extract country from Cloudflare or Vercel headers if available
    const countryCode =
      req.headers.get("cf-ipcountry") ||
      req.headers.get("x-vercel-ip-country") ||
      null;

    // Referrer
    const rawReferer = req.headers.get("referer");
    let referrerHost: string | null = null;
    if (rawReferer) {
      try {
        referrerHost = new URL(rawReferer).hostname;
      } catch {
        referrerHost = null;
      }
    }

    // 8. Record click event asynchronously
    // Using atomic RPC record_link_click defined in schema migration
    (async () => {
      try {
        const { error: rpcError } = await adminDb.rpc("record_link_click", {
          p_link_id: link.id,
          p_variant_id: selectedVariantId,
          p_country_code: countryCode,
          p_referrer_host: referrerHost,
          p_device_type: deviceType,
          p_browser_family: browserFamily,
          p_os_family: osFamily,
          p_is_bot: isBot,
        });

        if (rpcError) {
          // Fallback manual update if RPC not applied
          await adminDb.from("click_events").insert({
            link_id: link.id,
            variant_id: selectedVariantId,
            country_code: countryCode,
            referrer_host: referrerHost,
            device_type: deviceType,
            browser_family: browserFamily,
            os_family: osFamily,
            is_bot: isBot,
          });
          await adminDb
            .from("links")
            .update({
              click_count: (link.click_count || 0) + 1,
              last_clicked_at: new Date().toISOString(),
            })
            .eq("id", link.id);
        }
      } catch (clickErr) {
        console.error("Error recording click event:", clickErr);
      }
    })();

    // 10. Redirect to selected destination URL
    const response = NextResponse.redirect(targetDestination, 307);
    response.headers.set("Cache-Control", "no-cache, no-store, max-age=0, must-revalidate");
    return response;
  } catch (err) {
    console.error("Redirect execution error:", err);
    return NextResponse.redirect(`${baseUrl}/not-found`, 307);
  }
}
