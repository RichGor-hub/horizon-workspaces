import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const WAITLIST_ADMIN_COOKIE = "horizon_waitlist_admin";
export const WAITLIST_ADMIN_SESSION_SECONDS = 8 * 60 * 60;

function getSessionSecret(): string | null {
  const secret = process.env.WAITLIST_ADMIN_SESSION_SECRET;
  return secret && Buffer.byteLength(secret, "utf8") >= 32 ? secret : null;
}

export function isWaitlistAdminConfigured(): boolean {
  const password = process.env.WAITLIST_ADMIN_PASSWORD;
  return Boolean(password && password.length >= 16 && getSessionSecret());
}

export function verifyWaitlistAdminPassword(candidate: string): boolean {
  const expected = process.env.WAITLIST_ADMIN_PASSWORD;
  if (!expected || expected.length < 16 || !getSessionSecret()) return false;

  const candidateDigest = createHash("sha256").update(candidate, "utf8").digest();
  const expectedDigest = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(candidateDigest, expectedDigest);
}

export function createWaitlistAdminSessionToken(): string | null {
  const secret = getSessionSecret();
  if (!secret) return null;

  const expiresAt = Math.floor(Date.now() / 1000) + WAITLIST_ADMIN_SESSION_SECONDS;
  const nonce = randomBytes(24).toString("base64url");
  const payload = `${expiresAt}.${nonce}`;
  const signature = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function verifyWaitlistAdminSessionToken(token: string | undefined): boolean {
  const secret = getSessionSecret();
  if (!secret || !token) return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const expiresAt = Number(parts[0]);
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= now || expiresAt > now + WAITLIST_ADMIN_SESSION_SECONDS + 60) {
    return false;
  }

  const payload = `${parts[0]}.${parts[1]}`;
  const expected = Buffer.from(
    createHmac("sha256", secret).update(payload).digest("base64url"),
    "base64url"
  );
  const supplied = Buffer.from(parts[2], "base64url");
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}

export async function hasWaitlistAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  return verifyWaitlistAdminSessionToken(cookieStore.get(WAITLIST_ADMIN_COOKIE)?.value);
}

export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  // Render terminates TLS before forwarding the request to the Node service.
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const expectedOrigin = forwardedProto && forwardedHost
    ? `${forwardedProto}://${forwardedHost}`
    : new URL(request.url).origin;

  return origin === expectedOrigin;
}
