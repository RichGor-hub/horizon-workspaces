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

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+()\d\s.-]{7,24}$/;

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
    (name.length > 120) ||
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

    return NextResponse.json(
      { success: true, message: "You're on the Horizon waitlist. We'll be in touch when early access opens." },
      { status: 201 }
    );
  } catch (error) {
    const databaseError = error as { code?: string };
    if (databaseError.code === "23505") {
      return NextResponse.json(
        { success: false, error: "This email is already on the waitlist. You're all set!" },
        { status: 409 }
      );
    }

    console.error("Horizon waitlist database error:", error);
    return NextResponse.json(
      { success: false, error: "We couldn't save your registration right now. Please try again shortly." },
      { status: 500 }
    );
  }
}
