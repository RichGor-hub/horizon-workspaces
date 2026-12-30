import { NextResponse } from "next/server";
import {
  createWaitlistAdminSessionToken,
  isSameOriginRequest,
  isWaitlistAdminConfigured,
  verifyWaitlistAdminPassword,
  WAITLIST_ADMIN_COOKIE,
  WAITLIST_ADMIN_SESSION_SECONDS
} from "@/lib/waitlist-admin-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ success: false, error: "Request origin could not be verified." }, { status: 403 });
  }

  if (!isWaitlistAdminConfigured()) {
    return NextResponse.json(
      { success: false, error: "Admin access has not been configured. Set the two waitlist admin secrets in Render." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  let body: { password?: unknown };
  try {
    body = await request.json() as { password?: unknown };
  } catch {
    return NextResponse.json({ success: false, error: "Enter your admin password and try again." }, { status: 400 });
  }

  const password = body && typeof body === "object" && typeof body.password === "string" ? body.password : "";
  if (!password || password.length > 1024 || !verifyWaitlistAdminPassword(password)) {
    return NextResponse.json(
      { success: false, error: "The admin password is incorrect." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const token = createWaitlistAdminSessionToken();
  if (!token) {
    return NextResponse.json({ success: false, error: "Admin access is not configured." }, { status: 503 });
  }

  const response = NextResponse.json({ success: true }, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set(WAITLIST_ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: WAITLIST_ADMIN_SESSION_SECONDS
  });
  return response;
}
