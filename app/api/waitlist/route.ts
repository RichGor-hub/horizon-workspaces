import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";

type WaitlistPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  country?: unknown;
  location?: unknown;
  intendedUse?: unknown;
  consent?: unknown;
  website?: unknown;
};

type WaitlistStats = {
  totalSignups: number;
  capacity: number | null;
  remainingSlots: number | null;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+()\d\s.-]{7,24}$/;

function configuredCapacity(): number | null {
  const raw = process.env.WAITLIST_CAPACITY?.trim();
  if (!raw) return null;

  const capacity = Number(raw);
  return Number.isSafeInteger(capacity) && capacity > 0 ? capacity : null;
}

async function getWaitlistStats(): Promise<WaitlistStats> {
  const result = await db.query<{ count: string }>(
    `SELECT COUNT(*)::text AS count
       FROM waitlist_signups
      WHERE status <> 'unsubscribed'`
  );
  const totalSignups = Number(result.rows[0]?.count ?? 0);
  const capacity = configuredCapacity();

  return {
    totalSignups,
    capacity,
    remainingSlots: capacity === null ? null : Math.max(0, capacity - totalSignups)
  };
}

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { success: false, error: "The waitlist counter is temporarily unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const stats = await getWaitlistStats();
    return NextResponse.json(
      { success: true, stats },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("Horizon waitlist stats error:", error);
    return NextResponse.json(
      { success: false, error: "The waitlist counter is temporarily unavailable." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function POST(request: Request) {
  let body: WaitlistPayload;
  try {
    body = (await request.json()) as WaitlistPayload;
  } catch {
    return NextResponse.json({ success: false, error: "Please submit the form again." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ success: false, error: "Please submit the form again." }, { status: 400 });
  }

  // Honeypot: return a generic success without persisting bot submissions.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ success: true, message: "Thanks. Your request has been received." }, { status: 201 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const country = typeof body.country === "string" ? body.country.trim() : "Kenya";
  const location = typeof body.location === "string" ? body.location.trim() : "";
  const intendedUse = typeof body.intendedUse === "string" ? body.intendedUse.trim() : "";
  const consent = body.consent === true;

  if (
    name.length > 120 ||
    !emailPattern.test(email) || email.length > 255 ||
    !phonePattern.test(phone) ||
    country.length < 2 || country.length > 100 ||
    location.length < 2 || location.length > 160 ||
    intendedUse.length > 120 ||
    !consent
  ) {
    return NextResponse.json(
      { success: false, error: "Check your email, phone, location and consent, then try again." },
      { status: 422 }
    );
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { success: false, error: "The waitlist is temporarily unavailable. Please try again later." },
      { status: 503 }
    );
  }

  try {
    await db.query(
      `INSERT INTO waitlist_signups
        (name, email, phone, country, location, intended_use, consent, consent_at, source)
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), $8)`,
      [name || null, email, phone, country, location, intendedUse || null, consent, "website"]
    );
  } catch (error) {
    const databaseError = error as { code?: string };
    if (databaseError.code === "23505") {
      let stats: WaitlistStats | undefined;
      try {
        stats = await getWaitlistStats();
      } catch (statsError) {
        console.error("Horizon waitlist stats error:", statsError);
      }

      return NextResponse.json(
        {
          success: false,
          error: "This email is already on the waitlist. You're all set!",
          ...(stats ? { stats } : {})
        },
        { status: 409 }
      );
    }

    console.error("Horizon waitlist database error:", error);
    return NextResponse.json(
      { success: false, error: "We couldn't save your registration right now. Please try again shortly." },
      { status: 500 }
    );
  }

  // A stats failure must not turn a successfully saved registration into a false error.
  let stats: WaitlistStats | undefined;
  try {
    stats = await getWaitlistStats();
  } catch (error) {
    console.error("Horizon waitlist stats error:", error);
  }

  return NextResponse.json(
    {
      success: true,
      message: "You're on the Horizon waitlist. We'll be in touch when early access opens.",
      ...(stats ? { stats } : {})
    },
    { status: 201 }
  );
}
