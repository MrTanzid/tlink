import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth/auth-utils";
import { getBioPageByOwner, saveBioPage } from "@/lib/bio/bio-store";

export const dynamic = "force-dynamic";

const bioSchema = z.object({
  handle: z
    .string()
    .min(2, "Handle must be at least 2 characters")
    .max(30, "Handle must be under 30 characters")
    .regex(/^[a-zA-Z0-9-_]+$/, "Only letters, numbers, hyphens, and underscores allowed"),
  displayName: z.string().min(1, "Display name is required").max(60),
  bio: z.string().max(300).optional().nullable(),
  avatarUrl: z.string().url().optional().nullable().or(z.literal("")),
  theme: z.enum(["obsidian", "midnight", "emerald", "minimal"]).optional(),
  socialLinks: z
    .object({
      twitter: z.string().optional().nullable(),
      github: z.string().optional().nullable(),
      linkedin: z.string().optional().nullable(),
      youtube: z.string().optional().nullable(),
      instagram: z.string().optional().nullable(),
      website: z.string().optional().nullable(),
      email: z.string().optional().nullable(),
    })
    .optional(),
  customLinks: z
    .array(
      z.object({
        id: z.string(),
        title: z.string().min(1),
        url: z.string().min(1),
        icon: z.string().optional(),
        highlight: z.boolean().optional(),
      })
    )
    .optional(),
});

export async function GET() {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const bioPage = await getBioPageByOwner(session.user.id);
    return NextResponse.json({
      bioPage: bioPage || {
        handle: (session.user.email?.split("@")[0] || "my-bio").replace(/[^a-zA-Z0-9-_]/g, ""),
        displayName: session.user.email?.split("@")[0] || "My Bio",
        bio: "Welcome to my link profile. Check out my work and social channels below.",
        theme: "obsidian",
        socialLinks: {},
        customLinks: [],
      },
    });
  } catch (err) {
    console.error("Error fetching user bio page:", err);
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
    const parsed = bioSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Invalid bio settings." },
        { status: 400 }
      );
    }

    const saved = await saveBioPage(session.user.id, {
      ...parsed.data,
      avatarUrl: parsed.data.avatarUrl || null,
      bio: parsed.data.bio || null,
    });

    return NextResponse.json({
      message: "Bio page saved successfully.",
      bioPage: saved,
    });
  } catch (err) {
    console.error("Error saving user bio page:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

