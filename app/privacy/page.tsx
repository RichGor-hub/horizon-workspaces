import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";

export const metadata: Metadata = { title: "Privacy Notice" };

export default function PrivacyPage() {
  return (
    <LegalLayout eyebrow="YOUR INFORMATION" title="Privacy notice" updated="13 December 2026">
      <p>This is a starter privacy notice. The business owner must verify the data controller details, retention periods, processors and operational practices before collecting live customer information.</p>
      <h2>Information collected</h2>
      <p>The enquiry form asks for your name, email address, phone number, message and consent to use those details to respond. The website does not ask for passwords, one-time codes, identity documents or payment PINs.</p>
      <h2>How information is used</h2>
      <p>Enquiry details are intended to help the team respond, explain the service, assess basic device compatibility and maintain a record of customer communications. Form submissions are stored in the Horizon Workspaces PostgreSQL database when configured.</p>
      <h2>Sharing and security</h2>
      <p>Enquiry details should only be accessible to authorised people who need them to respond or operate the service, and technology providers required to host the website and database. The business must configure appropriate access controls and backups before launch.</p>
      <h2>Retention and your requests</h2>
      <p>The business must set and publish a documented retention period. You can use the website contact form to request access to, correction of or deletion of information you submitted, subject to applicable legal requirements.</p>
      <h2>Cookies and analytics</h2>
      <p>Google Analytics tracking is disabled unless a measurement ID is configured. If analytics or other non-essential tracking is enabled, the business must review applicable notice and consent requirements before launch.</p>
      <h2>Contact</h2>
      <p>Use the contact form on the home page to ask a privacy question. Add the business identity, privacy contact details, retention periods and processor information before publishing this notice as final.</p>
    </LegalLayout>
  );
}
