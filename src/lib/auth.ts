import type { RowDataPacket } from "mysql2/promise";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { getDbPool } from "./db";
import {
  generateOpaqueToken,
  getClientIp,
  getUserAgent,
  sha256Hex,
  shouldUseSecureCookie,
} from "./security";

export const SESSION_COOKIE_NAME = "involtrix_session";
export const SESSION_TTL_HOURS = 24;

export interface AuthenticatedAdmin {
  id: number;
  username: string;
  displayName: string;
  role: "superadmin" | "manager";
  sessionId: number;
}

interface SessionAdminRow extends RowDataPacket {
  session_id: number;
  admin_id: number;
  username: string;
  display_name: string;
  role: "superadmin" | "manager";
  is_active: number;
  expires_at: Date;
}

async function lookupSession(
  rawToken: string | undefined
): Promise<AuthenticatedAdmin | null> {
  if (!rawToken || !/^[a-f0-9]{64}$/.test(rawToken)) {
    return null;
  }

  const tokenHash = sha256Hex(rawToken);
  const pool = getDbPool();

  const [rows] = await pool.execute<SessionAdminRow[]>(
    `SELECT
       s.id AS session_id,
       s.expires_at,
       a.id AS admin_id,
       a.username,
       a.display_name,
       a.role,
       a.is_active
     FROM involtrix_sessions s
     INNER JOIN involtrix_admins a ON a.id = s.admin_id
     WHERE s.token_hash = ?
       AND s.expires_at > UTC_TIMESTAMP()
       AND a.is_active = 1
     LIMIT 1`,
    [tokenHash]
  );

  const row = rows[0];
  if (!row) return null;

  return {
    id: row.admin_id,
    username: row.username,
    displayName: row.display_name,
    role: row.role,
    sessionId: row.session_id,
  };
}

export async function getAdminFromRequest(
  req: NextRequest
): Promise<AuthenticatedAdmin | null> {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  return lookupSession(token);
}

export async function getAdminFromCookies(): Promise<AuthenticatedAdmin | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    return await lookupSession(token);
  } catch {
    return null;
  }
}

export async function createAdminSession(
  adminId: number,
  req: NextRequest
): Promise<{
  cookieOptions: {
    name: string;
    value: string;
    httpOnly: boolean;
    sameSite: "lax";
    secure: boolean;
    path: string;
    maxAge: number;
  };
}> {
  const rawToken = generateOpaqueToken();
  const tokenHash = sha256Hex(rawToken);
  const maxAgeSeconds = SESSION_TTL_HOURS * 60 * 60;
  const pool = getDbPool();

  await pool.execute(
    "DELETE FROM involtrix_sessions WHERE expires_at <= UTC_TIMESTAMP()"
  );

  await pool.execute(
    `INSERT INTO involtrix_sessions (token_hash, admin_id, ip_address, user_agent, expires_at)
     VALUES (?, ?, ?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL ? HOUR))`,
    [
      tokenHash,
      adminId,
      getClientIp(req).slice(0, 64),
      getUserAgent(req),
      SESSION_TTL_HOURS,
    ]
  );

  return {
    cookieOptions: {
      name: SESSION_COOKIE_NAME,
      value: rawToken,
      httpOnly: true,
      sameSite: "lax",
      secure: shouldUseSecureCookie(req),
      path: "/",
      maxAge: maxAgeSeconds,
    },
  };
}

export async function revokeAdminSession(req: NextRequest): Promise<void> {
  const rawToken = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken || !/^[a-f0-9]{64}$/.test(rawToken)) return;

  const tokenHash = sha256Hex(rawToken);
  const pool = getDbPool();
  await pool.execute("DELETE FROM involtrix_sessions WHERE token_hash = ?", [
    tokenHash,
  ]);
}

export async function writeAuditLog(params: {
  adminId: number | null;
  adminUsername?: string;
  action: string;
  entityType?: string | null;
  entityId?: number | null;
  details?: string | null;
  ipAddress?: string | null;
}): Promise<void> {
  try {
    const pool = getDbPool();
    await pool.execute(
      `INSERT INTO involtrix_audit_logs
         (admin_id, admin_username, action, entity_type, entity_id, details, ip_address)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        params.adminId,
        (params.adminUsername ?? "system").slice(0, 60),
        params.action.slice(0, 80),
        params.entityType ? params.entityType.slice(0, 40) : null,
        params.entityId ?? null,
        params.details ? params.details.slice(0, 255) : null,
        params.ipAddress ? params.ipAddress.slice(0, 45) : null,
      ]
    );
  } catch (err) {
    console.error("[involtrix] Failed to write audit log:", err);
  }
}
