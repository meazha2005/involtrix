import bcrypt from "bcryptjs";
import type { RowDataPacket } from "mysql2/promise";
import { NextRequest, NextResponse } from "next/server";
import { createAdminSession, writeAuditLog } from "@/lib/auth";
import { getDbPool } from "@/lib/db";
import {
  checkRateLimit,
  getClientIp,
  verifySameOrigin,
} from "@/lib/security";
import { loginSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MINUTES = 15;
const DUMMY_BCRYPT_HASH =
  "$2a$12$C6UzMDM.H6dfI/f/IKcEe.1sH7.p6y5E1oY8d2/H9w8q6K2zN0X5W";

interface AdminRow extends RowDataPacket {
  id: number;
  username: string;
  password_hash: string;
  display_name: string;
  role: "superadmin" | "manager";
  is_active: number;
}

interface AttemptCountRow extends RowDataPacket {
  attempts: number;
}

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
      { error: "Unsupported content type." },
      { status: 415 }
    );
  }

  const ip = getClientIp(req).slice(0, 45);
  const rate = checkRateLimit(`login:${ip}`, 12, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many login attempts. Please wait ${Math.ceil(rate.retryAfterSeconds / 60)} minute(s).`,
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

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter a valid username and password." },
      { status: 400 }
    );
  }

  const { username, password } = parsed.data;

  try {
    const pool = getDbPool();

    // Persistent DB-backed brute-force lockout using involtrix_login_attempts
    const [attemptRows] = await pool.execute<AttemptCountRow[]>(
      `SELECT COUNT(*) AS attempts
       FROM involtrix_login_attempts
       WHERE ip_address = ?
         AND attempted_at >= DATE_SUB(NOW(), INTERVAL ? MINUTE)`,
      [ip, LOCKOUT_MINUTES]
    );
    if (Number(attemptRows[0]?.attempts ?? 0) >= MAX_FAILED_ATTEMPTS) {
      return NextResponse.json(
        {
          error: `Too many failed sign-in attempts from this network. Please wait ${LOCKOUT_MINUTES} minutes and try again.`,
        },
        { status: 423 }
      );
    }

    const [rows] = await pool.execute<AdminRow[]>(
      `SELECT id, username, password_hash, display_name, role, is_active
       FROM involtrix_admins
       WHERE username = ?
       LIMIT 1`,
      [username]
    );

    const admin = rows[0];
    if (!admin || Number(admin.is_active) !== 1) {
      await bcrypt.compare(password, DUMMY_BCRYPT_HASH);
      await pool.execute(
        "INSERT INTO involtrix_login_attempts (ip_address, username) VALUES (?, ?)",
        [ip, username.slice(0, 60)]
      );
      await writeAuditLog({
        adminId: null,
        adminUsername: username,
        action: "login_failed_unknown_user",
        entityType: "admin",
        ipAddress: ip,
      });
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const passwordOk = await bcrypt.compare(password, admin.password_hash);
    if (!passwordOk) {
      await pool.execute(
        "INSERT INTO involtrix_login_attempts (ip_address, username) VALUES (?, ?)",
        [ip, admin.username.slice(0, 60)]
      );
      await writeAuditLog({
        adminId: admin.id,
        adminUsername: admin.username,
        action: "login_failed",
        entityType: "admin",
        entityId: admin.id,
        ipAddress: ip,
      });
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    // Clear failed attempts for this IP on successful sign-in
    await pool.execute(
      "DELETE FROM involtrix_login_attempts WHERE ip_address = ?",
      [ip]
    );

    await pool.execute(
      `UPDATE involtrix_admins
       SET last_login_at = UTC_TIMESTAMP(),
           last_login_ip = ?
       WHERE id = ?`,
      [ip, admin.id]
    );

    const { cookieOptions } = await createAdminSession(admin.id, req);

    await writeAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: "login_success",
      entityType: "admin",
      entityId: admin.id,
      ipAddress: ip,
    });

    const response = NextResponse.json({
      success: true,
      admin: {
        id: admin.id,
        username: admin.username,
        displayName: admin.display_name,
        role: admin.role,
      },
    });
    response.cookies.set(cookieOptions);
    return response;
  } catch (err) {
    console.error("[involtrix] Admin login error:", err);
    return NextResponse.json(
      { error: "Authentication service is temporarily unavailable." },
      { status: 500 }
    );
  }
}
