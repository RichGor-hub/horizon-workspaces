"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

type FormStatus = { kind: "success" | "error"; message: string } | null;

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<FormStatus>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      message: String(data.get("message") || ""),
      consent: data.get("consent") === "on",
      website: String(data.get("website") || "")
    };

    setPending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json() as { success?: boolean; message?: string; error?: string };
      if (!response.ok || !result.success) throw new Error(result.error || "We couldn't send your enquiry.");
      setStatus({ kind: "success", message: result.message || "Thanks. Your enquiry has been received." });
      form.reset();
      trackEvent("contact_form_submission", { status: "success" });
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try WhatsApp instead."
      });
      trackEvent("contact_form_submission", { status: "error" });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <label><span>Your name</span><input name="name" type="text" autoComplete="name" minLength={2} maxLength={120} placeholder="e.g. Wanjiku Kamau" required /></label>
        <label><span>Email address</span><input name="email" type="email" autoComplete="email" maxLength={255} placeholder="you@example.com" required /></label>
      </div>
      <label><span>Phone number / WhatsApp</span><input name="phone" type="tel" autoComplete="tel" minLength={7} maxLength={24} placeholder="+254 7XX XXX XXX" required /></label>
      <label><span>What would you like help with?</span><textarea name="message" rows={4} minLength={10} maxLength={3000} placeholder="Tell us about your device and the workspace you need..." required /></label>
      <label className="honeypot" aria-hidden="true">Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      <label className="consent-row"><input name="consent" type="checkbox" required /><span>I agree that Horizon Workspaces may use these details to respond to my enquiry. Read the <a href="/privacy" target="_blank" rel="noreferrer">Privacy Notice</a>.</span></label>
      <button className="button button-primary form-submit" type="submit" disabled={pending}>
        {pending ? "Sending enquiry..." : "Send my enquiry"}
        {pending ? <LoaderCircle className="spin" size={18} /> : <ArrowRight size={18} />}
      </button>
      {status && <p className={status.kind === "success" ? "form-status success" : "form-status error"} role="status" aria-live="polite">
        {status.kind === "success" && <CheckCircle2 size={18} />}{status.message}
      </p>}
      <p className="form-note">Your details are used to respond to this enquiry. Never include passwords, one-time codes or payment PINs.</p>
    </form>
  );
}
