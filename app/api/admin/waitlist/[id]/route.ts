import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hasWaitlistAdminSession, isSameOriginRequest } from "@/lib/waitlist-admin-auth";
import { isWaitlistStatus } from "@/lib/waitlist-admin-data";

export const runtime = "nodejs";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  if (!(await hasWaitlistAdminSession())) {
    return NextResponse.json({ success: false, error: "Please sign in first." }, { status: 401 });
  }
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ success: false, error: "Request origin could not be verified." }, { status: 403 });
  }

  const { id } = await context.params;
  if (!/^\d{1,18}$/.test(id)) {
    return NextResponse.json({ success: false, error: "Invalid registration ID." }, { status: 400 });
  }

  let body: { status?: unknown };
  try {
    body = await request.json() as { status?: unknown };
  } catch {
    return NextResponse.json({ success: false, error: "Invalid update request." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || !isWaitlistStatus(body.status)) {
    return NextResponse.json({ success: false, error: "Choose a valid registration status." }, { status: 422 });
  }

  try {
    const result = await db.query(
      `UPDATE waitlist_signups
          SET status = $1
        WHERE id = $2
        RETURNING id::text AS id, status`,
      [body.status, id]
    );
    if (!result.rowCount) {
      return NextResponse.json({ success: false, error: "Registration not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true, record: result.rows[0] }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Horizon admin waitlist update error:", error);
    return NextResponse.json({ success: false, error: "Could not update this registration." }, { status: 500 });
  }
}
