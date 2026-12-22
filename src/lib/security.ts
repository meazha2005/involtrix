import crypto from "node:crypto";
import type { NextRequest } from "next/server";

interface RateBucket {
  count: number;
  resetAt: number;
}

declare global {
  // eslint-disable-next-line no-var
  var __involtrixRateLimitStore: Map<string, RateBucket> | undefined;
}

const rateStore =
  globalThis.__involtrixRateLimitStore ??
  (globalThis.__involtrixRateLimitStore = new Map<string, RateBucket>());

// Periodically prune expired buckets to avoid unbounded growth
function pruneRateStore(now: number) {
  if (rateStore.size < 2000) return;
  for (const [key, bucket] of rateStore.entries()) {
    if (bucket.resetAt <= now) {
      rateStore.delete(key);
    }
  }
}

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const now = Date.now();
  pruneRateStore(now);

  const existing = rateStore.get(key);
  if (!existing || existing.resetAt <= now) {
    rateStore.set(key, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - 1),
      retryAfterSeconds: Math.ceil(windowMs / 1000),
    };
  }

  existing.count += 1;
  if (existing.count > maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - existing.count),
    retryAfterSeconds: Math.ceil((existing.resetAt - now) / 1000),
  };
}

export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim().slice(0, 64);
  return "unknown";
}

export function getUserAgent(req: NextRequest): string {
  return (req.headers.get("user-agent") ?? "unknown").slice(0, 250);
}

/**
 * Verifies same-origin for state-changing requests (CSRF defense-in-depth alongside SameSite=Lax).
 */
export function verifySameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  const referer = req.headers.get("referer");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");

  if (!origin && !referer) {
    // Allow non-browser or direct server-to-server calls without Origin/Referer only
    // if they are not simple cross-site form submits (API routes enforce JSON content-type).
    return true;
  }

  if (!host) return false;

  const expectedHosts = new Set([
    host.toLowerCase(),
    host.split(":")[0]?.toLowerCase() ?? "",
  ]);

  const checkUrlHost = (raw: string): boolean => {
    try {
      const parsed = new URL(raw);
      return (
        expectedHosts.has(parsed.host.toLowerCase()) ||
        (parsed.port === "" && expectedHosts.has(parsed.hostname.toLowerCase()))
      );
    } catch {
      return false;
    }
  };

  if (origin) return checkUrlHost(origin);
  if (referer) return checkUrlHost(referer);
  return false;
}

export function shouldUseSecureCookie(req: NextRequest): boolean {
  const proto = req.headers.get("x-forwarded-proto");
  if (proto) {
    return proto.split(",")[0]?.trim().toLowerCase() === "https";
  }
  return req.url.toLowerCase().startsWith("https://");
}

export function sha256Hex(value: string): string {
  const pepper = process.env.SESSION_SECRET ?? "";
  return crypto.createHash("sha256").update(`${value}:${pepper}`).digest("hex");
}

export function generateOpaqueToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

export function generateReferenceCode(): string {
  const year = new Date().getUTCFullYear();
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `IVX-${year}-${suffix}`;
}

/**
 * Neutralizes spreadsheet formula injection when exporting user-supplied text to CSV.
 */
export function csvEscape(raw: unknown): string {
  const str = raw === null || raw === undefined ? "" : String(raw);
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  const escaped = safe.replace(/"/g, '""');
  return `"${escaped}"`;
}
