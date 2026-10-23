import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/auth-utils";
import { createAdminClient } from "@/lib/supabase/admin";
import { convertToCsv } from "@/lib/security/csv";
import { getAppBaseUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET(_req: NextRequest) {
  try {
    const session = await getSessionUser();
    if (!session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const adminDb = createAdminClient();
    const { data: links, error } = await adminDb
      .from("links")
      .select("*, link_tags(tag_id, tags(name))")
      .eq("owner_id", session.user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error exporting links:", error);
      return NextResponse.json({ error: "Failed to export links" }, { status: 500 });
    }

    const baseUrl = getAppBaseUrl();

    // Transform and map rows safely
    const rows = (links || []).map((l) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const tagNames = (l.link_tags || []).map((lt: any) => lt.tags?.name).filter(Boolean).join("; ");

      return {
        title: l.title || l.short_code,
        shortUrl: `${baseUrl}/${l.short_code}`,
        destinationUrl: l.destination_url,
        clicks: l.click_count || 0,
        status: l.status,
        tags: tagNames,
        expiresAt: l.expires_at || "Never",
        createdAt: l.created_at,
        lastClickedAt: l.last_clicked_at || "Never",
      };
    });

    const columns: { key: keyof (typeof rows)[0]; header: string }[] = [
      { key: "title", header: "Title" },
      { key: "shortUrl", header: "Short URL" },
      { key: "destinationUrl", header: "Destination URL" },
      { key: "clicks", header: "Total Clicks" },
      { key: "status", header: "Status" },
      { key: "tags", header: "Tags" },
      { key: "expiresAt", header: "Expires At" },
      { key: "createdAt", header: "Created At" },
      { key: "lastClickedAt", header: "Last Clicked At" },
    ];

    const csvContent = convertToCsv(rows, columns);

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="ttech-links-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  } catch (err) {
    console.error("CSV Export error:", err);
    return NextResponse.json({ error: "Failed to generate CSV export." }, { status: 500 });
  }
}
