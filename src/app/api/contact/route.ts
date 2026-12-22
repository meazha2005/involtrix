import { NextRequest, NextResponse } from "next/server";
import { contactEnquirySchema } from "@/lib/validation";
import { getDbPool } from "@/lib/db";
import {
  checkRateLimit,
  generateReferenceCode,
  getClientIp,
  getUserAgent,
  verifySameOrigin,
} from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json(
      { error: "Forbidden cross-origin request." },
      { status: 403 }
    );
  }

  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { error: "Unsupported content type. Expected application/json." },
      { status: 415 }
    );
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(`contact:${ip}`, 6, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many submissions. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = contactEnquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Silent honeypot success so bots cannot detect filtering
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json(
      {
        success: true,
        referenceCode: generateReferenceCode(),
        message:
          "Your enquiry has been received. Our engineering team will respond shortly.",
      },
      { status: 201 }
    );
  }

  try {
    const pool = getDbPool();
    const referenceCode = generateReferenceCode();

    await pool.execute(
      `INSERT INTO involtrix_enquiries
         (reference_code, full_name, email, phone, company, service_interest, budget_range, timeline, subject, message, status, priority, source_page, ip_address, user_agent)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', 'normal', 'contact', ?, ?)`,
      [
        referenceCode,
        data.fullName,
        data.email,
        data.phone || null,
        data.company || null,
        data.service,
        data.budgetRange || null,
        data.timeline || null,
        data.subject,
        data.message,
        ip.slice(0, 45),
        getUserAgent(req),
      ]
    );

    return NextResponse.json(
      {
        success: true,
        referenceCode,
        message:
          "Enquiry submitted successfully. Our hardware engineering team typically responds within 1 business day.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[involtrix] Contact enquiry insert failed:", err);
    return NextResponse.json(
      {
        error:
          "We could not save your enquiry right now due to a temporary server issue. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
