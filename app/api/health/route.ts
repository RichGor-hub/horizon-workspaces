import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { status: "error", database: "not_configured" },
      { status: 503 }
    );
  }

  try {
    const result = await db.query(
      "SELECT to_regclass('public.contact_leads') AS leads_table, to_regclass('public.waitlist_signups') AS waitlist_table"
    );

    if (!result.rows[0]?.leads_table || !result.rows[0]?.waitlist_table) {
      return NextResponse.json(
        { status: "error", database: "connected", schema: "not_ready" },
        { status: 503 }
      );
    }

    return NextResponse.json({
      status: "ok",
      database: "connected",
      schema: "ready"
    });
  } catch (error) {
    console.error("Horizon health check failed:", error);
    return NextResponse.json(
      { status: "error", database: "unavailable" },
      { status: 503 }
    );
  }
}
