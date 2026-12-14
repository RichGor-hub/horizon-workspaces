"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

type FormStatus = { kind: "success" | "error"; message: string } | null;

export function WaitlistForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<FormStatus>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      country: String(data.get("country") || "Kenya").trim(),
      location: String(data.get("location") || "").trim(),
      intendedUse: String(data.get("intendedUse") || "").trim(),
      consent: data.get("consent") === "on",
      website: String(data.get("website") || "")
    };

    setPending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json() as { success?: boolean; message?: string; error?: string };
      if (response.status === 409) {
        setStatus({ kind: "success", message: result.error || "This email is already on the waitlist. You're all set!" });
        form.reset();
        trackEvent("waitlist_signup", { status: "already_registered" });
        return;
      }
      if (!response.ok || !result.success) {
        throw new Error(result.error || "We couldn't add you to the waitlist. Please try again.");
      }
      setStatus({ kind: "success", message: result.message || "You're on the list. We'll be in touch when early access opens." });
      form.reset();
      trackEvent("waitlist_signup", { status: "success" });
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again."
      });
      trackEvent("waitlist_signup", { status: "error" });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="waitlist-form" onSubmit={submit}>
      <div className="waitlist-form-grid">
        <label>
          <span>Name <small>(optional)</small></span>
          <input name="name" type="text" autoComplete="name" maxLength={120} placeholder="Your name" />
        </label>
        <label>
          <span>Email address</span>
          <input name="email" type="email" autoComplete="email" maxLength={255} placeholder="you@example.com" required />
        </label>
        <label>
          <span>Phone number</span>
          <input name="phone" type="tel" autoComplete="tel" minLength={7} maxLength={24} placeholder="+254 7XX XXX XXX" required />
        </label>
        <label>
          <span>Country</span>
          <input name="country" type="text" autoComplete="country-name" maxLength={100} defaultValue="Kenya" required />
        </label>
        <label>
          <span>City / County / Town</span>
          <input name="location" type="text" autoComplete="address-level2" maxLength={160} placeholder="e.g. Nairobi, Nyeri, Mombasa" required />
        </label>
        <label>
          <span>What best describes your hustle? <small>(optional)</small></span>
          <select name="intendedUse" defaultValue="">
            <option value="">Choose one</option>
            <option value="Remote employment">Remote employment</option>
            <option value="Freelancing">Freelancing</option>
            <option value="Virtual assistance">Virtual assistance</option>
            <option value="Software development">Software development</option>
            <option value="Digital marketing">Digital marketing</option>
            <option value="Online business">Online business</option>
            <option value="Other">Other</option>
          </select>
        </label>
      </div>
      <label className="waitlist-honeypot" aria-hidden="true">
        Website<input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="waitlist-consent">
        <input name="consent" type="checkbox" required />
        <span>I agree that Horizon Workspaces may use these details to contact me about the waitlist and service updates. Read the <a href="/privacy" target="_blank" rel="noreferrer">Privacy Notice</a>.</span>
      </label>
      <button className="button button-gold waitlist-submit" type="submit" disabled={pending}>
        {pending ? "Adding you to the list..." : "Join the Horizon Waitlist"}
        {pending ? <LoaderCircle className="spin" size={18} /> : <ArrowRight size={18} />}
      </button>
      {status && <p className={status.kind === "success" ? "waitlist-status success" : "waitlist-status error"} role="status" aria-live="polite">
        {status.kind === "success" && <CheckCircle2 size={18} />}{status.message}
      </p>}
      <p className="waitlist-form-note">No payment is required to join. We do not collect your precise GPS location.</p>
    </form>
  );
}
