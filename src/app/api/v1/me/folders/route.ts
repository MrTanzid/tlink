import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth/auth-utils";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const folderSchema = z.object({
  name: z.string().min(1, "Folder name is required").max(60),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
});

export async function GET(_req: NextRequest) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const adminDb = createAdminClient();
    const { data: folders, error } = await adminDb
      .from("folders")
      .select("id, name, color, created_at")
      .eq("owner_id", session.user.id)
      .order("name", { ascending: true });

    if (error) {
      return NextResponse.json({ error: "Failed to fetch folders" }, { status: 500 });
    }

    return NextResponse.json({ folders: folders || [] });
  } catch (err) {
    console.error("Folders GET error:", err);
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
    const parseResult = folderSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.errors[0]?.message || "Invalid folder." },
        { status: 400 }
      );
    }

    const { name, color } = parseResult.data;
    const adminDb = createAdminClient();

    const { data: folder, error } = await adminDb
      .from("folders")
      .insert({
        owner_id: session.user.id,
        name: name.trim(),
        color: color || "#3b82f6",
      })
      .select()
      .single();

    if (error || !folder) {
      return NextResponse.json({ error: "Failed to create folder" }, { status: 500 });
    }

    return NextResponse.json({ folder }, { status: 201 });
  } catch (err) {
    console.error("Folders POST error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
