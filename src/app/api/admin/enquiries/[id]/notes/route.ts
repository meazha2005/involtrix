import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { NextRequest, NextResponse } from "next/server";
import { getAdminFromRequest, writeAuditLog } from "@/lib/auth";
import { getDbPool } from "@/lib/db";
import { getClientIp, verifySameOrigin } from "@/lib/security";
import { createNoteSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function parseId(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const n = Number.parseInt(raw, 10);
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}

interface EnquiryExistsRow extends RowDataPacket {
  id: number;
}

interface NoteRow extends RowDataPacket {
  id: number;
  admin_name: string;
  note_text: string;
  created_at: Date;
}

export async function POST(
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
  const enquiryId = parseId(rawId);
  if (!enquiryId) {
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

  const parsed = createNoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid note text." },
      { status: 400 }
    );
  }

  try {
    const pool = getDbPool();
    const [exists] = await pool.execute<EnquiryExistsRow[]>(
      "SELECT id FROM involtrix_enquiries WHERE id = ? LIMIT 1",
      [enquiryId]
    );
    if (exists.length === 0) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO involtrix_enquiry_notes (enquiry_id, admin_id, admin_name, note_text)
       VALUES (?, ?, ?, ?)`,
      [enquiryId, admin.id, admin.displayName || admin.username, parsed.data.noteText]
    );

    await writeAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: "enquiry_note_added",
      entityType: "enquiry",
      entityId: enquiryId,
      details: `note_id=${result.insertId}`,
      ipAddress: getClientIp(req),
    });

    const [notes] = await pool.execute<NoteRow[]>(
      `SELECT id, admin_name, note_text, created_at
       FROM involtrix_enquiry_notes
       WHERE enquiry_id = ?
       ORDER BY created_at DESC, id DESC`,
      [enquiryId]
    );

    return NextResponse.json(
      {
        success: true,
        notes: notes.map((n) => ({
          id: n.id,
          adminName: n.admin_name,
          noteText: n.note_text,
          createdAt: n.created_at,
        })),
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[involtrix] Add note error:", err);
    return NextResponse.json(
      { error: "Failed to save note." },
      { status: 500 }
    );
  }
}
