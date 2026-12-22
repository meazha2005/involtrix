import type { RowDataPacket } from "mysql2/promise";
import { NextRequest, NextResponse } from "next/server";
import { getAdminFromRequest } from "@/lib/auth";
import { getDbPool } from "@/lib/db";
import { listEnquiriesQuerySchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface EnquiryRow extends RowDataPacket {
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
  notes_count: number;
}

interface CountRow extends RowDataPacket {
  total: number;
}

interface StatsRow extends RowDataPacket {
  total: number;
  new_count: number;
  in_review_count: number;
  quoted_count: number;
  resolved_count: number;
  archived_count: number;
  urgent_count: number;
}

const SORT_MAP: Record<string, string> = {
  newest: "e.created_at DESC, e.id DESC",
  oldest: "e.created_at ASC, e.id ASC",
  priority:
    "FIELD(e.priority, 'urgent', 'high', 'normal', 'low') ASC, e.created_at DESC",
  updated: "e.updated_at DESC, e.id DESC",
};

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
    page: sp.get("page") ?? undefined,
    limit: sp.get("limit") ?? undefined,
    sort: sp.get("sort") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid query parameters." },
      { status: 400 }
    );
  }

  const { status, priority, service, search, page, limit, sort } = parsed.data;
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
      "(e.reference_code LIKE ? ESCAPE '\\\\' OR e.full_name LIKE ? ESCAPE '\\\\' OR e.email LIKE ? ESCAPE '\\\\' OR e.company LIKE ? ESCAPE '\\\\' OR e.subject LIKE ? ESCAPE '\\\\' OR e.message LIKE ? ESCAPE '\\\\')"
    );
    params.push(like, like, like, like, like, like);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const orderBy = SORT_MAP[sort] ?? SORT_MAP.newest;
  // Strictly Zod-validated integers (safe across MySQL 5.7/8.0 & MariaDB)
  const safeLimit = Math.max(1, Math.min(100, Math.trunc(limit)));
  const safeOffset = Math.max(0, (Math.trunc(page) - 1) * safeLimit);

  try {
    const pool = getDbPool();

    const [countRows] = await pool.execute<CountRow[]>(
      `SELECT COUNT(*) AS total FROM involtrix_enquiries e ${whereClause}`,
      params
    );
    const totalFiltered = Number(countRows[0]?.total ?? 0);

    const [rows] = await pool.execute<EnquiryRow[]>(
      `SELECT
         e.id, e.reference_code, e.full_name, e.email, e.phone, e.company,
         e.service_interest, e.budget_range, e.timeline, e.subject, e.message,
         e.status, e.priority, e.responded_at, e.created_at, e.updated_at,
         (SELECT COUNT(*) FROM involtrix_enquiry_notes n WHERE n.enquiry_id = e.id) AS notes_count
       FROM involtrix_enquiries e
       ${whereClause}
       ORDER BY ${orderBy}
       LIMIT ${safeLimit} OFFSET ${safeOffset}`,
      params
    );

    const [statsRows] = await pool.execute<StatsRow[]>(
      `SELECT
         COUNT(*) AS total,
         COALESCE(SUM(status = 'new'), 0) AS new_count,
         COALESCE(SUM(status = 'in_review'), 0) AS in_review_count,
         COALESCE(SUM(status = 'quoted'), 0) AS quoted_count,
         COALESCE(SUM(status = 'resolved'), 0) AS resolved_count,
         COALESCE(SUM(status = 'archived'), 0) AS archived_count,
         COALESCE(SUM(priority = 'urgent' AND status NOT IN ('resolved', 'archived')), 0) AS urgent_count
       FROM involtrix_enquiries`
    );

    const s = statsRows[0];

    return NextResponse.json({
      items: rows.map((r) => ({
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
        notesCount: Number(r.notes_count ?? 0),
        respondedAt: r.responded_at,
        createdAt: r.created_at,
        updatedAt: r.updated_at,
      })),
      pagination: {
        page,
        limit: safeLimit,
        total: totalFiltered,
        totalPages: Math.max(1, Math.ceil(totalFiltered / safeLimit)),
      },
      stats: {
        total: Number(s?.total ?? 0),
        new: Number(s?.new_count ?? 0),
        inReview: Number(s?.in_review_count ?? 0),
        quoted: Number(s?.quoted_count ?? 0),
        resolved: Number(s?.resolved_count ?? 0),
        archived: Number(s?.archived_count ?? 0),
        urgent: Number(s?.urgent_count ?? 0),
      },
    });
  } catch (err) {
    console.error("[involtrix] List enquiries error:", err);
    return NextResponse.json(
      { error: "Failed to load enquiries." },
      { status: 500 }
    );
  }
}
