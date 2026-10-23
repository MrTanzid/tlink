import { NextRequest, NextResponse } from "next/server";
import { getBioPageByHandle } from "@/lib/bio/bio-store";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  { params }: { params: { handle: string } }
) {
  try {
    const handle = params.handle?.trim();
    if (!handle) {
      return NextResponse.json({ error: "Handle is required." }, { status: 400 });
    }

    const bioPage = await getBioPageByHandle(handle);
    if (!bioPage) {
      return NextResponse.json({ error: "Bio profile not found." }, { status: 404 });
    }

    return NextResponse.json(bioPage);
  } catch (err) {
    console.error("Error fetching bio page:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

