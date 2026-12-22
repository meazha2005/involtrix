import { NextRequest, NextResponse } from "next/server";

const SESSION_COOKIE_NAME = "involtrix_session";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Lightweight cookie-presence UX redirect for /admin (strict DB session check always runs server-side)
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (pathname === "/admin/login") {
      return NextResponse.next();
    }
    const cookie = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    if (!cookie || !/^[a-f0-9]{64}$/.test(cookie)) {
      const loginUrl = new URL("/admin/login", req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
