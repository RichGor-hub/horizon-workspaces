import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
  consent?: unknown;
  website?: unknown;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+()\d\s.-]{7,24}$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Please submit the form again." }, { status: 400 });
  }

  // Honeypot: silently discard bot submissions without storing them.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ success: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const consent = body.consent === true;

  if (
    name.length < 2 || name.length > 120 ||
    !emailPattern.test(email) || email.length > 255 ||
    !phonePattern.test(phone) ||
    message.length < 10 || message.length > 3000 ||
    !consent
  ) {
    return NextResponse.json(
      { error: "Check your details and consent, then try again." },
      { status: 422 }
    );
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "The enquiry form is not connected yet. Please contact the team on WhatsApp." },
      { status: 503 }
    );
  }

  try {
    await db.query(
      "INSERT INTO contact_leads (name, email, phone, message, consent, source) VALUES ($1, $2, $3, $4, $5, $6)",
      [name, email, phone, message, consent, "website"]
    );
    return NextResponse.json(
      { success: true, message: "Thanks. Your enquiry has been received." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Horizon contact form database error:", error);
    return NextResponse.json(
      { error: "We could not save your enquiry right now. Please try WhatsApp instead." },
      { status: 500 }
    );
  }
}
