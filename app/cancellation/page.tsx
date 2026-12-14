import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";

export const metadata: Metadata = { title: "Subscription and Cancellation Policy" };

export default function CancellationPage() {
  return (
    <LegalLayout eyebrow="SUBSCRIPTION DETAILS" title="Subscription and cancellation policy" updated="14 December 2026">
      <p>This is an interim disclosure, not a final refund promise. Horizon Workspaces has not yet supplied its approved cancellation window, renewal process or refund rules. The business must approve these details before accepting subscription payments.</p>
      <h2>Monthly plan</h2>
      <p>The website currently advertises a plan at KES 2,500 per month. Before payment, ask the team to confirm the service period, start date, renewal method and exactly what the plan includes.</p>
      <h2>How to request cancellation</h2>
      <p>Use the official business contact channel provided during onboarding to submit a cancellation request. Include the phone number or email address associated with your subscription. Do not send account passwords or payment PINs. The public waitlist form is for launch updates and is not a subscription support channel.</p>
      <h2>Refunds and unused time</h2>
      <p>The applicable refund rules and treatment of unused subscription time must be confirmed in writing by Horizon Workspaces before payment. This draft does not promise a refund or establish a cancellation deadline.</p>
      <h2>Before this policy goes live</h2>
      <p>Publish a clear cancellation cut-off, refund eligibility, processing method, renewal rules and a monitored support contact. Customers should receive these terms before they pay.</p>
    </LegalLayout>
  );
}
