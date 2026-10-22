import { NextRequest, NextResponse } from "next/server";
import { performSafetyCheck } from "@/lib/urls/safety-checker";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit/rate-limiter";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIp(req.headers);
    const rateCheck = await checkRateLimit(clientIp, "safety-check", 20, 300); // 20 checks per 5 min

    if (!rateCheck.success) {
      return NextResponse.json(
        { error: "Too many safety checks requested. Please wait a few minutes." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    const url = body?.url?.trim();

    if (!url) {
      return NextResponse.json({ error: "URL is required for inspection." }, { status: 400 });
    }

    const result = await performSafetyCheck(url);
    return NextResponse.json(result);
  } catch (err) {
    console.error("Safety check API error:", err);
    return NextResponse.json({ error: "Failed to perform safety inspection." }, { status: 500 });
  }
}
