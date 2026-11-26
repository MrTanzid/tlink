import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
import { UAParser } from "ua-parser-js";
import { createAdminClient } from "@/lib/supabase/admin";
import { isReservedSlug } from "@/lib/urls/code-generator";
import { getAppBaseUrl } from "@/lib/utils";
import { getLinkAdvancedMeta } from "@/lib/urls/link-metadata";
import { resolveGeo, recordGeoClickToBuffer } from "@/lib/analytics/geo";

// Dedicated social preview scrapers (strictly headless crawler bots, NOT mobile in-app browsers)
const SCRAPER_BOT_REGEX = /(facebookexternalhit|twitterbot|discordbot|slackbot|telegrambot|linkedinbot|embedly|quora link preview|pinterest|googlebot|bingbot|yandexbot)/i;

function isInteractiveUser(userAgent: string): boolean {
  // Matches real browsers (mobile Safari, mobile Chrome, desktop browsers, in-app webviews)
  return /Mozilla\/5\.0.*(AppleWebKit|Chrome|Safari|Firefox|Edge|Gecko)/i.test(userAgent);
}

export async function GET(
  req: NextRequest,
  { params }: { params: { shortCode: string } }
) {
  const code = params.shortCode?.trim();
  const baseUrl = getAppBaseUrl();

  // If code is empty or matches reserved slug, return 404
  if (!code || isReservedSlug(code)) {
    return NextResponse.redirect(`${baseUrl}/not-found`, 302);
  }

  try {
    const adminDb = createAdminClient();

    // Query link from database
    const { data: link, error } = await adminDb
      .from("links")
      .select("id, short_code, destination_url, title, status, expires_at, starts_at, max_clicks, password_hash, click_count, is_ab_test")
      .eq("short_code", code)
      .single();

    if (error || !link) {
      return NextResponse.redirect(`${baseUrl}/not-found?code=${encodeURIComponent(code)}`, 302);
    }

    // 1. Check suspended status
    if (link.status === "suspended") {
      return NextResponse.redirect(`${baseUrl}/disabled?code=${encodeURIComponent(code)}&reason=suspended`, 302);
    }

    // 2. Check disabled status
    if (link.status === "disabled") {
      return NextResponse.redirect(`${baseUrl}/disabled?code=${encodeURIComponent(code)}`, 302);
    }

    const now = new Date();

    // 3. Check activation date
    if (link.starts_at && new Date(link.starts_at) > now) {
      return NextResponse.redirect(`${baseUrl}/scheduled?code=${encodeURIComponent(code)}`, 302);
    }

    // 4. Check expiration date
    if (link.expires_at && new Date(link.expires_at) < now) {
      return NextResponse.redirect(`${baseUrl}/expired?code=${encodeURIComponent(code)}`, 302);
    }

    // 5. Check maximum click limit
    if (link.max_clicks !== null && link.max_clicks !== undefined && link.click_count >= link.max_clicks) {
      return NextResponse.redirect(`${baseUrl}/expired?code=${encodeURIComponent(code)}&reason=limit_reached`, 302);
    }

    // 6. Check password protection
    if (link.password_hash) {
      return NextResponse.redirect(`${baseUrl}/verify?code=${encodeURIComponent(code)}`, 302);
    }

    // 7. Load Advanced Metadata (OS routing, Geo-targets, OpenGraph, Webhook)
    const advancedMeta = await getLinkAdvancedMeta(link.id, link.short_code);

    // 8. Parse request analytics information & user agent
    const userAgent = req.headers.get("user-agent") || "";
    const isInteractive = isInteractiveUser(userAgent);
    const isHeadlessScraper = !isInteractive && SCRAPER_BOT_REGEX.test(userAgent);
    const isBot = !isInteractive && (isHeadlessScraper || /(bot|spider|crawl|slurp)/i.test(userAgent));

    const ua = new UAParser(userAgent);
    const browserFamily = ua.getBrowser().name || "Unknown";
    const osFamily = ua.getOS().name || "Unknown";
    const rawDevice = ua.getDevice().type;
    const deviceType = rawDevice
      ? rawDevice.charAt(0).toUpperCase() + rawDevice.slice(1)
      : "Desktop";

    // Extract precise geographic telemetry from Cloudflare, Vercel, or resilient IP lookup
    const geo = await resolveGeo(req.headers, req.nextUrl.searchParams);
    const countryCode = geo.countryCode;
    const cityName = geo.cityName;

    // 9. Dynamic Destination Resolution (Priority: Geo -> Device/OS -> A/B Split -> Default)
    let targetDestination = link.destination_url;
    let selectedVariantId: string | null = null;

    // 9a. Geo-Targeted Routing (Header-Based or IP-Resolved)
    if (countryCode && advancedMeta.geoTargets && advancedMeta.geoTargets[countryCode]) {
      targetDestination = advancedMeta.geoTargets[countryCode];
    }
    // 9b. Device & OS Dynamic Routing (iOS / Android)
    else if (
      (osFamily.toLowerCase().includes("ios") || /iPhone|iPad|iPod/i.test(userAgent)) &&
      advancedMeta.iosUrl
    ) {
      targetDestination = advancedMeta.iosUrl;
    } else if (
      (osFamily.toLowerCase().includes("android") || /Android/i.test(userAgent)) &&
      advancedMeta.androidUrl
    ) {
      targetDestination = advancedMeta.androidUrl;
    }
    // 9c. 50/50 A/B Traffic Splitting
    else if (link.is_ab_test) {
      const { data: variants } = await adminDb
        .from("link_variants")
        .select("id, destination_url, weight, label")
        .eq("link_id", link.id);

      if (variants && variants.length > 0) {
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

    // 10. OpenGraph Social Card Injection (Strictly for headless crawler bots, NEVER for interactive mobile/desktop users)
    if (isHeadlessScraper && (advancedMeta.ogTitle || advancedMeta.ogDescription || advancedMeta.ogImage)) {
      const escapeHtml = (str: string | null | undefined) =>
        (str || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m] || m));

      const metaTitle = escapeHtml(advancedMeta.ogTitle || link.title || code);
      const metaDesc = escapeHtml(advancedMeta.ogDescription || "");
      const metaImg = advancedMeta.ogImage ? escapeHtml(advancedMeta.ogImage) : "";

      const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${metaTitle}</title>
  ${metaDesc ? `<meta name="description" content="${metaDesc}" />` : ""}
  <meta property="og:title" content="${metaTitle}" />
  ${metaDesc ? `<meta property="og:description" content="${metaDesc}" />` : ""}
  ${metaImg ? `<meta property="og:image" content="${metaImg}" />` : ""}
  <meta property="og:url" content="${baseUrl}/${code}" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${metaTitle}" />
  ${metaDesc ? `<meta name="twitter:description" content="${metaDesc}" />` : ""}
  ${metaImg ? `<meta name="twitter:image" content="${metaImg}" />` : ""}
  <meta http-equiv="refresh" content="0;url=${targetDestination}" />
  <script>window.location.replace(${JSON.stringify(targetDestination)});</script>
</head>
<body style="margin:0;background:#000;"></body>
</html>`;

      return new NextResponse(html, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-cache, no-store, max-age=0, must-revalidate",
          "X-Robots-Tag": "noindex, nofollow",
        },
      });
    }

    // Referrer extraction
    const rawReferer = req.headers.get("referer");
    let referrerHost: string | null = null;
    if (rawReferer) {
      try {
        referrerHost = new URL(rawReferer).hostname;
      } catch {
        referrerHost = null;
      }
    }

    // 11. Record click event and webhook alert safely before serverless runtime halts
    const recordPromise = (async () => {
      try {
        // Asynchronously buffer geo click for real-time sub-millisecond precision
        recordGeoClickToBuffer(link.id, cityName, countryCode).catch(() => {});

        const { error: rpcError } = await adminDb.rpc("record_link_click", {
          p_link_id: link.id,
          p_variant_id: selectedVariantId,
          p_country_code: countryCode,
          p_referrer_host: referrerHost,
          p_device_type: deviceType,
          p_browser_family: browserFamily,
          p_os_family: osFamily,
          p_is_bot: isBot,
          p_city_name: cityName,
        });

        if (rpcError) {
          const insertPayload: Record<string, unknown> = {
            link_id: link.id,
            variant_id: selectedVariantId,
            country_code: countryCode,
            referrer_host: referrerHost,
            device_type: deviceType,
            browser_family: browserFamily,
            os_family: osFamily,
            is_bot: isBot,
          };
          if (cityName) {
            insertPayload.city_name = cityName;
          }
          const { error: insertErr } = await adminDb.from("click_events").insert(insertPayload);
          if (insertErr && cityName) {
            // If column city_name not yet migrated in database, retry without city_name
            delete insertPayload.city_name;
            await adminDb.from("click_events").insert(insertPayload);
          }
          await adminDb
            .from("links")
            .update({
              click_count: (link.click_count || 0) + 1,
              last_clicked_at: new Date().toISOString(),
            })
            .eq("id", link.id);
        }

        // Webhook Trigger (Smart Spike Alert / Click Notification) with City and Country precision
        if (advancedMeta.webhookUrl && !isBot) {
          const webhookPayload = {
            event: "link.clicked",
            linkId: link.id,
            shortCode: code,
            shortUrl: `${baseUrl}/${code}`,
            destinationUrl: targetDestination,
            clickCount: (link.click_count || 0) + 1,
            device: deviceType,
            browser: browserFamily,
            os: osFamily,
            country: countryCode || "Unknown",
            countryName: geo.countryName,
            city: cityName || "Unknown",
            location: geo.locationLabel,
            flag: geo.flagEmoji,
            timestamp: new Date().toISOString(),
          };

          fetch(advancedMeta.webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(webhookPayload),
          }).catch((whErr) => console.warn("Webhook dispatch failed:", whErr));
        }
      } catch (clickErr) {
        console.error("Error recording click event:", clickErr);
      }
    })();

    // Ensure click event and precision geo telemetry are committed before serverless runtime halts
    try {
      await Promise.race([
        recordPromise,
        new Promise((resolve) => setTimeout(resolve, 350)),
      ]);
    } catch {
      // Non-blocking fallback
    }

    // 12. Instant HTTP 307 Temporary Redirect (Method-preserving, zero interstitial)
    const response = NextResponse.redirect(targetDestination, 307);
    response.headers.set("Cache-Control", "no-cache, no-store, max-age=0, must-revalidate");
    response.headers.set("Pragma", "no-cache");
    response.headers.set("Expires", "0");
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  } catch (err) {
    console.error("Redirect execution error:", err);
    return NextResponse.redirect(`${baseUrl}/not-found`, 302);
  }
}
