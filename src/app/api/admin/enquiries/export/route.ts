import type { RowDataPacket } from "mysql2/promise";
import { NextRequest, NextResponse } from "next/server";
import { getAdminFromRequest, writeAuditLog } from "@/lib/auth";
import { getDbPool } from "@/lib/db";
import { csvEscape, getClientIp } from "@/lib/security";
import { listEnquiriesQuerySchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface ExportRow extends RowDataPacket {
  reference_code: string;
  full_name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service_interest: string;
  budget_range: string | null;
  timeline: string | null;
  subject: string;
  message: string;
  status: string;
  priority: string;
  notes_count: number;
  created_at: Date;
}

export async function GET(req: NextRequest) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const sp = req.nextUrl.searchParams;
  const parsed = listEnquiriesQuerySchema.safeParse({
    status: sp.get("status") ?? undefined,
    priority: sp.get("priority") ?? undefined,
    service: sp.get("service") ?? undefined,
    search: sp.get("search") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid export filter parameters." },
      { status: 400 }
    );
  }

  const { status, priority, service, search } = parsed.data;
  const conditions: string[] = [];
  const params: string[] = [];

  if (status !== "all") {
    conditions.push("e.status = ?");
    params.push(status);
  }
  if (priority !== "all") {
    conditions.push("e.priority = ?");
    params.push(priority);
  }
  if (service !== "all" && service.length > 0) {
    conditions.push("e.service_interest = ?");
    params.push(service);
  }
  if (search.length > 0) {
    const like = `%${search.replace(/[%_\\]/g, "\\$&")}%`;
    conditions.push(
      "(e.reference_code LIKE ? ESCAPE '\\\\' OR e.full_name LIKE ? ESCAPE '\\\\' OR e.email LIKE ? ESCAPE '\\\\' OR e.company LIKE ? ESCAPE '\\\\' OR e.subject LIKE ? ESCAPE '\\\\')"
    );
    params.push(like, like, like, like, like);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  try {
    const pool = getDbPool();
    const [rows] = await pool.execute<ExportRow[]>(
      `SELECT e.reference_code, e.full_name, e.email, e.phone, e.company,
              e.service_interest, e.budget_range, e.timeline, e.subject,
              e.message, e.status, e.priority, e.created_at,
              (SELECT COUNT(*) FROM involtrix_enquiry_notes n WHERE n.enquiry_id = e.id) AS notes_count
       FROM involtrix_enquiries e
       ${whereClause}
       ORDER BY e.created_at DESC
       LIMIT 5000`,
      params
    );

    const headers = [
      "Reference Code",
      "Full Name",
      "Email",
      "Phone",
      "Company",
      "Service Interest",
      "Budget Range",
      "Timeline",
      "Subject",
      "Message",
      "Status",
      "Priority",
      "Notes Count",
      "Submitted At (UTC)",
    ];

    const lines = [headers.map(csvEscape).join(",")];
    for (const r of rows) {
      lines.push(
        [
          r.reference_code,
          r.full_name,
          r.email,
          r.phone ?? "",
          r.company ?? "",
          r.service_interest,
          r.budget_range ?? "",
          r.timeline ?? "",
          r.subject,
          r.message,
          r.status,
          r.priority,
          r.notes_count ?? 0,
          r.created_at instanceof Date
            ? r.created_at.toISOString()
            : String(r.created_at),
        ]
          .map(csvEscape)
          .join(",")
      );
    }

    await writeAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: "enquiries_exported_csv",
      entityType: "enquiry",
      details: `rows=${rows.length}`,
      ipAddress: getClientIp(req),
    });

    const dateTag = new Date().toISOString().slice(0, 10);
    return new NextResponse(lines.join("\r\n"), {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="involtrix-enquiries-${dateTag}.csv"`,
        "Cache-Control": "no-store, private, max-age=0",
      },
    });
  } catch (err) {
    console.error("[involtrix] Export CSV error:", err);
    return NextResponse.json(
      { error: "Failed to export enquiries." },
      { status: 500 }
    );
  }
}
