import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminRequest } from "@/lib/auth/admin-guard";
import { createAdminClient } from "@/lib/supabase/admin";
import { logAuditEvent } from "@/lib/auth/auth-utils";

const reviewReportSchema = z.object({
  status: z.enum(["pending", "investigating", "resolved", "dismissed"]),
  resolutionNotes: z.string().optional().nullable(),
  suspendAssociatedLink: z.boolean().optional(),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const auth = await verifyAdminRequest();
    if (!auth.authorized) return auth.response;

    const body = await req.json().catch(() => null);
    const parseResult = reviewReportSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.errors[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const { status, resolutionNotes, suspendAssociatedLink } = parseResult.data;
    const adminDb = createAdminClient();

    const { data: report, error: reportError } = await adminDb
      .from("abuse_reports")
      .select("*, links(id, short_code, status)")
      .eq("id", params.id)
      .single();

    if (reportError || !report) {
      return NextResponse.json({ error: "Report not found" }, { status: 404 });
    }

    // Update report status
    const { data: updatedReport, error: updateError } = await adminDb
      .from("abuse_reports")
      .update({
        status,
        resolution_notes: resolutionNotes || null,
        reviewed_by: auth.user.id,
        reviewed_at: new Date().toISOString(),
      })
      .eq("id", params.id)
      .select()
      .single();

    if (updateError) {
      return NextResponse.json({ error: "Failed to update report" }, { status: 500 });
    }

    // If admin checked to also suspend the reported link
    if (suspendAssociatedLink && report.link_id) {
      await adminDb
        .from("links")
        .update({ status: "suspended", updated_at: new Date().toISOString() })
        .eq("id", report.link_id);

      await logAuditEvent({
        actorUserId: auth.user.id,
        action: "LINK_SUSPENDED_VIA_REPORT",
        entityType: "link",
        entityId: report.link_id,
        metadata: { reportId: params.id, reason: report.reason },
      });
    }

    await logAuditEvent({
      actorUserId: auth.user.id,
      action: "ABUSE_REPORT_REVIEWED",
      entityType: "abuse_report",
      entityId: params.id,
      metadata: { newStatus: status, resolutionNotes },
    });

    return NextResponse.json({
      message: "Abuse report updated successfully.",
      report: updatedReport,
    });
  } catch (err) {
    console.error("Report review error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

