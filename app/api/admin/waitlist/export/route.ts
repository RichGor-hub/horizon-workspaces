import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hasWaitlistAdminSession } from "@/lib/waitlist-admin-auth";
import { getWaitlistFilters } from "@/lib/waitlist-admin-data";

export const runtime = "nodejs";

function csvCell(value: unknown): string {
  let text = value instanceof Date ? value.toISOString() : String(value ?? "");
  // Neutralise spreadsheet formulas in user-supplied fields when the CSV is opened in Excel/Sheets.
  if (/^[\s]*[=+@\-]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  if (!(await hasWaitlistAdminSession())) {
    return NextResponse.json({ success: false, error: "Please sign in to export waitlist registrations." }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }

  try {
    const filters = getWaitlistFilters(new URL(request.url));
    const result = await db.query(
      `SELECT id, name, email, phone, country, location,
              intended_use, consent, status, source, created_at
         FROM waitlist_signups
         ${filters.where}
        ORDER BY created_at DESC, id DESC
        LIMIT 5001`,
      filters.values
    );
    if (result.rows.length > 5000) {
      return NextResponse.json({ success: false, error: "This export exceeds 5,000 rows. Apply a status filter and export in smaller batches." }, { status: 413 });
    }

    const headings = ["ID", "Name", "Email", "Phone", "Country", "Location", "Intended use", "Consent", "Status", "Source", "Registered at"];
    const lines = [headings, ...result.rows.map((row) => [
      row.id, row.name, row.email, row.phone, row.country, row.location,
      row.intended_use, row.consent, row.status, row.source, row.created_at
    ])].map((values) => values.map(csvCell).join(","));
    const date = new Date().toISOString().slice(0, 10);

    return new NextResponse(`\uFEFF${lines.join("\r\n")}`, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="horizon-waitlist-${date}.csv"`,
        "Cache-Control": "no-store, max-age=0",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch (error) {
    console.error("Horizon admin waitlist export error:", error);
    return NextResponse.json({ success: false, error: "Could not export waitlist registrations." }, { status: 500 });
  }
}
