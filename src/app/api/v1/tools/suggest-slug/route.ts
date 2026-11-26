import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit/rate-limiter";
import { assertSafeOutboundFetchTarget } from "@/lib/urls/ssrf-server";
import { isReservedSlug } from "@/lib/urls/code-generator";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

function slugifyWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/[\s-]+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 2 && !["the", "and", "for", "with", "from", "that", "this", "http", "https", "www", "com", "org", "net", "html", "php"].includes(w));
}

function buildCandidateSlugs(url: URL, title: string | null): string[] {
  const candidates = new Set<string>();
  const hostCore = url.hostname.replace(/^www\./, "").split(".")[0] || "link";
  const pathWords = slugifyWords(url.pathname);
  const titleWords = title ? slugifyWords(title) : [];

  if (titleWords.length >= 2) {
    candidates.add(titleWords.slice(0, 3).join("-").slice(0, 36));
    candidates.add(titleWords.slice(0, 2).join("-").slice(0, 28));
  }
  if (pathWords.length >= 1) {
    candidates.add([hostCore, ...pathWords.slice(-2)].join("-").slice(0, 36));
    candidates.add(pathWords.slice(-2).join("-").slice(0, 28));
  }
  if (titleWords.length >= 1) {
    candidates.add(`${hostCore}-${titleWords[0]}`.slice(0, 28));
  }
  candidates.add(`${hostCore}-link`.slice(0, 28));

  return Array.from(candidates)
    .map((s) => s.replace(/^-+|-+$/g, ""))
    .filter((s) => s.length >= 3 && s.length <= 40 && !isReservedSlug(s));
}

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIp(req.headers);
    const rateCheck = await checkRateLimit(clientIp, "suggest-slug", 30, 300);
    if (!rateCheck.success) {
      return NextResponse.json({ error: "Rate limit exceeded." }, { status: 429 });
    }

    const body = await req.json().catch(() => null);
    const rawUrl = body?.url?.trim();
    if (!rawUrl) {
      return NextResponse.json({ error: "URL is required." }, { status: 400 });
    }

    const safe = await assertSafeOutboundFetchTarget(rawUrl);
    if (!safe.safe || !safe.normalizedUrl) {
      return NextResponse.json({ error: safe.error || "Invalid URL." }, { status: 400 });
    }

    const parsed = new URL(safe.normalizedUrl);
    let pageTitle: string | null = null;

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 2500);
      const res = await fetch(safe.normalizedUrl, {
        method: "GET",
        signal: controller.signal,
        redirect: "manual",
        headers: {
          "User-Agent": "TLink-SlugHelper/1.0 (+https://tlink.bond)",
          Accept: "text/html",
        },
      });
      clearTimeout(timeout);

      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("text/html")) {
        const htmlSnippet = (await res.text()).slice(0, 32768);
        const titleMatch = htmlSnippet.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
        if (titleMatch?.[1]) {
          pageTitle = titleMatch[1].replace(/\s+/g, " ").trim();
        }
      }
    } catch {
      // Fallback gracefully to URL path heuristics
    }

    const rawCandidates = buildCandidateSlugs(parsed, pageTitle);
    const available: string[] = [];

    if (rawCandidates.length > 0) {
      const adminDb = createAdminClient();
      const { data: existingRows } = await adminDb
        .from("links")
        .select("short_code")
        .in("short_code", rawCandidates);

      const taken = new Set((existingRows || []).map((r) => r.short_code));
      for (const c of rawCandidates) {
        if (!taken.has(c)) available.push(c);
        if (available.length >= 3) break;
      }
    }

    return NextResponse.json({
      title: pageTitle,
      suggestions: available,
    });
  } catch (err) {
    console.error("Slug suggestion error:", err);
    return NextResponse.json({ error: "Failed to suggest smart aliases." }, { status: 500 });
  }
}
