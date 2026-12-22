import { NextRequest, NextResponse } from "next/server";
import {
  getAdminFromRequest,
  revokeAdminSession,
  SESSION_COOKIE_NAME,
  writeAuditLog,
} from "@/lib/auth";
import {
  getClientIp,
  shouldUseSecureCookie,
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

  try {
    const admin = await getAdminFromRequest(req);
    await revokeAdminSession(req);

    if (admin) {
      await writeAuditLog({
        adminId: admin.id,
        adminUsername: admin.username,
        action: "logout",
        entityType: "admin",
        entityId: admin.id,
        ipAddress: getClientIp(req),
      });
    }
  } catch (err) {
    console.error("[involtrix] Logout error:", err);
  }

  const res = NextResponse.json({ success: true });
  res.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: shouldUseSecureCookie(req),
    path: "/",
    maxAge: 0,
  });
  return res;
}
