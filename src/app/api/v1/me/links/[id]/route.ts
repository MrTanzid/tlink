import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSessionUser, logAuditEvent } from "@/lib/auth/auth-utils";
import { createAdminClient } from "@/lib/supabase/admin";
import { assertSafeDestinationUrl } from "@/lib/urls/ssrf-server";
import { getAppBaseUrl } from "@/lib/utils";
import { getLinkAdvancedMeta, saveLinkAdvancedMeta } from "@/lib/urls/link-metadata";

export const dynamic = "force-dynamic";

const updateLinkSchema = z.object({
  title: z.string().max(255).optional().nullable(),
  destinationUrl: z.string().optional(),
  status: z.enum(["active", "disabled"]).optional(),
  expiresAt: z.string().datetime().optional().nullable(),
  startsAt: z.string().datetime().optional().nullable(),
  maxClicks: z.number().int().positive().optional().nullable(),
  tags: z.array(z.string()).optional(),
  iosUrl: z.string().optional().nullable(),
  androidUrl: z.string().optional().nullable(),
  geoTargets: z.record(z.string()).optional().nullable(),
  ogTitle: z.string().max(255).optional().nullable(),
  ogDescription: z.string().max(1000).optional().nullable(),
  ogImage: z.string().optional().nullable(),
  webhookUrl: z.string().optional().nullable(),
});

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const adminDb = createAdminClient();
    const { data: link, error } = await adminDb
      .from("links")
      .select("*, link_tags(tag_id, tags(id, name, color))")
      .eq("id", params.id)
      .eq("owner_id", session.user.id)
      .single();

    if (error || !link) {
      return NextResponse.json({ error: "Link not found or unauthorized." }, { status: 404 });
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const tags = (link.link_tags || []).map((lt: any) => lt.tags).filter(Boolean);
    const advancedMeta = await getLinkAdvancedMeta(link.id, link.short_code);

    return NextResponse.json({
      id: link.id,
      shortCode: link.short_code,
      shortUrl: `${getAppBaseUrl()}/${link.short_code}`,
      destinationUrl: link.destination_url,
      title: link.title,
      status: link.status,
      expiresAt: link.expires_at,
      startsAt: link.starts_at,
      maxClicks: link.max_clicks,
      hasPassword: !!link.password_hash,
      clickCount: link.click_count || 0,
      createdAt: link.created_at,
      updatedAt: link.updated_at,
      lastClickedAt: link.last_clicked_at,
      tags,
      ...advancedMeta,
    });
  } catch (err) {
    console.error("Error fetching single link:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const adminDb = createAdminClient();

    // Verify ownership
    const { data: existingLink, error: checkError } = await adminDb
      .from("links")
      .select("*")
      .eq("id", params.id)
      .eq("owner_id", session.user.id)
      .single();

    if (checkError || !existingLink) {
      return NextResponse.json(
        { error: "Link not found or you don't have permission to edit it." },
        { status: 404 }
      );
    }

    const body = await req.json().catch(() => null);
    const parseResult = updateLinkSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.errors[0]?.message || "Invalid input data." },
        { status: 400 }
      );
    }

    const {
      title,
      destinationUrl,
      status,
      expiresAt,
      startsAt,
      maxClicks,
      tags,
      iosUrl,
      androidUrl,
      geoTargets,
      ogTitle,
      ogDescription,
      ogImage,
      webhookUrl,
    } = parseResult.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updateData: Record<string, any> = {
      updated_at: new Date().toISOString(),
    };

    if (title !== undefined) updateData.title = title?.trim() || null;
    if (status !== undefined) updateData.status = status;
    if (expiresAt !== undefined) updateData.expires_at = expiresAt;
    if (startsAt !== undefined) updateData.starts_at = startsAt;
    if (maxClicks !== undefined) updateData.max_clicks = maxClicks;

    if (destinationUrl !== undefined) {
      const validation = await assertSafeDestinationUrl(destinationUrl);
      if (!validation.safe || !validation.normalizedUrl) {
        return NextResponse.json(
          { error: validation.error || "Enter a valid HTTP or HTTPS destination URL." },
          { status: 400 }
        );
      }
      updateData.destination_url = validation.normalizedUrl;

      // If destination URL is changing, record old destination into link_history for 1-click Undo
      if (validation.normalizedUrl !== existingLink.destination_url) {
        await adminDb.from("link_history").insert({
          link_id: existingLink.id,
          destination_url: existingLink.destination_url,
          title: existingLink.title,
          changed_at: new Date().toISOString(),
          changed_by: session.user.id,
        });
      }
    }

    const { data: updatedLink, error: updateError } = await adminDb
      .from("links")
      .update(updateData)
      .eq("id", params.id)
      .select()
      .single();

    if (updateError || !updatedLink) {
      console.error("Error updating link:", updateError);
      return NextResponse.json({ error: "Failed to update link." }, { status: 500 });
    }

    // Save advanced metadata (OS, Geo, OpenGraph, Webhook)
    await saveLinkAdvancedMeta(existingLink.id, existingLink.short_code, {
      iosUrl,
      androidUrl,
      geoTargets,
      ogTitle,
      ogDescription,
      ogImage,
      webhookUrl,
    });

    // Sync tags if provided
    if (tags && Array.isArray(tags)) {
      // Remove previous tag relationships
      await adminDb.from("link_tags").delete().eq("link_id", params.id);

      for (const tagName of tags) {
        const cleaned = tagName.trim();
        if (!cleaned) continue;

        const { data: tagRecord } = await adminDb
          .from("tags")
          .select("id")
          .eq("owner_id", session.user.id)
          .eq("name", cleaned)
          .single();

        let tagId = tagRecord?.id;
        if (!tagId) {
          const { data: newTag } = await adminDb
            .from("tags")
            .insert({ owner_id: session.user.id, name: cleaned })
            .select("id")
            .single();
          tagId = newTag?.id;
        }

        if (tagId) {
          await adminDb.from("link_tags").insert({
            link_id: params.id,
            tag_id: tagId,
          });
        }
      }
    }

    await logAuditEvent({
      actorUserId: session.user.id,
      action: "LINK_UPDATED",
      entityType: "link",
      entityId: params.id,
      metadata: { shortCode: existingLink.short_code },
    });

    return NextResponse.json({
      message: "Your link has been updated.",
      link: updatedLink,
    });
  } catch (err) {
    console.error("Error in link PATCH:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const adminDb = createAdminClient();

    // Verify ownership
    const { data: link, error: fetchError } = await adminDb
      .from("links")
      .select("id, short_code, owner_id")
      .eq("id", params.id)
      .eq("owner_id", session.user.id)
      .single();

    if (fetchError || !link) {
      return NextResponse.json(
        { error: "Link not found or unauthorized." },
        { status: 404 }
      );
    }

    // Delete link
    const { error: deleteError } = await adminDb
      .from("links")
      .delete()
      .eq("id", params.id);

    if (deleteError) {
      console.error("Error deleting link:", deleteError);
      return NextResponse.json({ error: "Failed to delete link." }, { status: 500 });
    }

    await logAuditEvent({
      actorUserId: session.user.id,
      action: "LINK_DELETED",
      entityType: "link",
      entityId: params.id,
      metadata: { shortCode: link.short_code },
    });

    return NextResponse.json({
      success: true,
      message: "Link deleted successfully.",
    });
  } catch (err) {
    console.error("Error in link DELETE:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
