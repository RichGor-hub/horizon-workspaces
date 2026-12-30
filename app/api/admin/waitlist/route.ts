import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hasWaitlistAdminSession } from "@/lib/waitlist-admin-auth";
import { getWaitlistFilters } from "@/lib/waitlist-admin-data";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!(await hasWaitlistAdminSession())) {
    return NextResponse.json({ success: false, error: "Please sign in to view waitlist registrations." }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ success: false, error: "The waitlist database is unavailable." }, { status: 503 });
  }

  try {
    const url = new URL(request.url);
    const filters = getWaitlistFilters(url);
    const requestedPage = Number(url.searchParams.get("page") ?? "1");
    const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
    const pageSize = 50;
    const offset = (page - 1) * pageSize;
    const listValues = [...filters.values, pageSize, offset];
    const limitParameter = `$${listValues.length - 1}`;
    const offsetParameter = `$${listValues.length}`;

    const [recordsResult, countResult, summaryResult] = await Promise.all([
      db.query(
        `SELECT id::text AS id, name, email, phone, country, location,
                intended_use AS intended_use, status, source, created_at
           FROM waitlist_signups
           ${filters.where}
          ORDER BY created_at DESC, id DESC
          LIMIT ${limitParameter} OFFSET ${offsetParameter}`,
        listValues
      ),
      db.query<{ total: string }>(
        `SELECT COUNT(*)::text AS total FROM waitlist_signups ${filters.where}`,
        filters.values
      ),
      db.query<{ total: string; pending: string; contacted: string; converted: string; unsubscribed: string }>(
        `SELECT COUNT(*)::text AS total,
                COUNT(*) FILTER (WHERE status = 'pending')::text AS pending,
                COUNT(*) FILTER (WHERE status = 'contacted')::text AS contacted,
                COUNT(*) FILTER (WHERE status = 'converted')::text AS converted,
                COUNT(*) FILTER (WHERE status = 'unsubscribed')::text AS unsubscribed
           FROM waitlist_signups`
      )
    ]);

    const total = Number(countResult.rows[0]?.total ?? 0);
    const summary = summaryResult.rows[0];
    return NextResponse.json(
      {
        success: true,
        records: recordsResult.rows,
        page,
        pageSize,
        total,
        totalPages: Math.max(1, Math.ceil(total / pageSize)),
        summary: {
          total: Number(summary?.total ?? 0),
          pending: Number(summary?.pending ?? 0),
          contacted: Number(summary?.contacted ?? 0),
          converted: Number(summary?.converted ?? 0),
          unsubscribed: Number(summary?.unsubscribed ?? 0)
        },
        filters: { status: filters.status, query: filters.query }
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("Horizon admin waitlist read error:", error);
    return NextResponse.json({ success: false, error: "Could not load waitlist registrations." }, { status: 500, headers: { "Cache-Control": "no-store" } });
  }
}
