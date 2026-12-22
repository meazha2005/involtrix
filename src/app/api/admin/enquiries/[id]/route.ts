import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { NextRequest, NextResponse } from "next/server";
import { getAdminFromRequest, writeAuditLog } from "@/lib/auth";
import { getDbPool } from "@/lib/db";
import { getClientIp, verifySameOrigin } from "@/lib/security";
import { updateEnquirySchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function parseId(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const n = Number.parseInt(raw, 10);
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}

interface EnquiryDetailRow extends RowDataPacket {
  id: number;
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
  status: "new" | "in_review" | "quoted" | "resolved" | "archived";
  priority: "low" | "normal" | "high" | "urgent";
  responded_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

interface NoteRow extends RowDataPacket {
  id: number;
  enquiry_id: number;
  admin_name: string;
  note_text: string;
  created_at: Date;
}

function serializeEnquiry(r: EnquiryDetailRow, notes?: NoteRow[]) {
  return {
    id: r.id,
    referenceCode: r.reference_code,
    fullName: r.full_name,
    email: r.email,
    phone: r.phone,
    company: r.company,
    service: r.service_interest,
    budgetRange: r.budget_range,
    timeline: r.timeline,
    subject: r.subject,
    message: r.message,
    status: r.status,
    priority: r.priority,
    respondedAt: r.responded_at,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
    notesCount: notes ? notes.length : undefined,
    notes: notes
      ? notes.map((n) => ({
          id: n.id,
          adminName: n.admin_name,
          noteText: n.note_text,
          createdAt: n.created_at,
        }))
      : undefined,
  };
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) {
    return NextResponse.json({ error: "Invalid enquiry ID." }, { status: 400 });
  }

  try {
    const pool = getDbPool();
    const [rows] = await pool.execute<EnquiryDetailRow[]>(
      `SELECT id, reference_code, full_name, email, phone, company,
              service_interest, budget_range, timeline, subject, message,
              status, priority, responded_at, created_at, updated_at
       FROM involtrix_enquiries
       WHERE id = ?
       LIMIT 1`,
      [id]
    );

    const row = rows[0];
    if (!row) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    const [notes] = await pool.execute<NoteRow[]>(
      `SELECT id, enquiry_id, admin_name, note_text, created_at
       FROM involtrix_enquiry_notes
       WHERE enquiry_id = ?
       ORDER BY created_at DESC, id DESC`,
      [id]
    );

    return NextResponse.json({ item: serializeEnquiry(row, notes) });
  } catch (err) {
    console.error("[involtrix] Get enquiry error:", err);
    return NextResponse.json(
      { error: "Failed to fetch enquiry." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json(
      { error: "Forbidden cross-origin request." },
      { status: 403 }
    );
  }

  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) {
    return NextResponse.json({ error: "Invalid enquiry ID." }, { status: 400 });
  }

  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { error: "Unsupported content type." },
      { status: 415 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = updateEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid update payload." },
      { status: 400 }
    );
  }

  const sets: string[] = [];
  const params: (string | number)[] = [];
  const changes: string[] = [];

  if (parsed.data.status !== undefined) {
    sets.push("status = ?");
    params.push(parsed.data.status);
    changes.push(`status=${parsed.data.status}`);
    if (
      parsed.data.status === "quoted" ||
      parsed.data.status === "resolved" ||
      parsed.data.status === "archived"
    ) {
      sets.push("responded_at = COALESCE(responded_at, UTC_TIMESTAMP())");
    } else {
      sets.push("responded_at = NULL");
    }
  }
  if (parsed.data.priority !== undefined) {
    sets.push("priority = ?");
    params.push(parsed.data.priority);
    changes.push(`priority=${parsed.data.priority}`);
  }

  try {
    const pool = getDbPool();
    const [result] = await pool.execute<ResultSetHeader>(
      `UPDATE involtrix_enquiries SET ${sets.join(", ")} WHERE id = ?`,
      [...params, id]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    await writeAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: "enquiry_updated",
      entityType: "enquiry",
      entityId: id,
      details: changes.join(", "),
      ipAddress: getClientIp(req),
    });

    const [rows] = await pool.execute<EnquiryDetailRow[]>(
      `SELECT id, reference_code, full_name, email, phone, company,
              service_interest, budget_range, timeline, subject, message,
              status, priority, responded_at, created_at, updated_at
       FROM involtrix_enquiries
       WHERE id = ?
       LIMIT 1`,
      [id]
    );
    const [notes] = await pool.execute<NoteRow[]>(
      `SELECT id, enquiry_id, admin_name, note_text, created_at
       FROM involtrix_enquiry_notes
       WHERE enquiry_id = ?
       ORDER BY created_at DESC, id DESC`,
      [id]
    );

    return NextResponse.json({
      success: true,
      item: rows[0] ? serializeEnquiry(rows[0], notes) : null,
    });
  } catch (err) {
    console.error("[involtrix] Update enquiry error:", err);
    return NextResponse.json(
      { error: "Failed to update enquiry." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json(
      { error: "Forbidden cross-origin request." },
      { status: 403 }
    );
  }

  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) {
    return NextResponse.json({ error: "Invalid enquiry ID." }, { status: 400 });
  }

  try {
    const pool = getDbPool();
    await pool.execute(
      "DELETE FROM involtrix_enquiry_notes WHERE enquiry_id = ?",
      [id]
    );
    const [result] = await pool.execute<ResultSetHeader>(
      "DELETE FROM involtrix_enquiries WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    await writeAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: "enquiry_deleted",
      entityType: "enquiry",
      entityId: id,
      ipAddress: getClientIp(req),
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[involtrix] Delete enquiry error:", err);
    return NextResponse.json(
      { error: "Failed to delete enquiry." },
      { status: 500 }
    );
  }
}
