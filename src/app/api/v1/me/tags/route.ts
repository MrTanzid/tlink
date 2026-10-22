import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth/auth-utils";
import { createAdminClient } from "@/lib/supabase/admin";

const tagSchema = z.object({
  name: z.string().min(1).max(50),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
});

export async function GET(_req: NextRequest) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const adminDb = createAdminClient();
    const { data: tags, error } = await adminDb
      .from("tags")
      .select("*")
      .eq("owner_id", session.user.id)
      .order("name", { ascending: true });

    if (error) {
      return NextResponse.json({ error: "Failed to fetch tags" }, { status: 500 });
    }

    return NextResponse.json({ tags: tags || [] });
  } catch (err) {
    console.error("Tags GET error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => null);
    const parseResult = tagSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.errors[0]?.message || "Invalid tag format." },
        { status: 400 }
      );
    }

    const { name, color } = parseResult.data;
    const adminDb = createAdminClient();

    const { data: newTag, error } = await adminDb
      .from("tags")
      .insert({
        owner_id: session.user.id,
        name: name.trim(),
        color: color || "#4f46e5",
      })
      .select()
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json({ error: "A tag with this name already exists." }, { status: 409 });
      }
      return NextResponse.json({ error: "Failed to create tag." }, { status: 500 });
    }

    return NextResponse.json({ tag: newTag }, { status: 201 });
  } catch (err) {
    console.error("Tags POST error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
