import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";

export const metadata: Metadata = { title: "Privacy Notice" };

export default function PrivacyPage() {
  return (
    <LegalLayout eyebrow="YOUR INFORMATION" title="Privacy notice" updated="14 December 2026">
      <p>This is a starter privacy notice. Before launch, the business owner must verify the data controller details, retention periods, processors, lawful basis and operational practices, and publish its full business contact details.</p>
      <h2>Information collected</h2>
      <p>The waitlist form collects your email address, phone number, country and city, county or town. Your name and intended use are optional. The website also retains a consent record and the time you submitted the form. Existing enquiry submissions may include your name, email, phone number and message.</p>
      <p>Location is entered manually by you. The waitlist does not request browser geolocation or collect precise GPS coordinates. The website does not ask for passwords, one-time codes, identity documents or payment PINs.</p>
      <h2>How information is used</h2>
      <p>Waitlist details are intended to manage early-access interest, understand demand by location and contact you about launch timing, service availability and relevant setup information. Enquiry details are used to respond to the enquiry. Waitlist registration does not create a paid subscription or guarantee service availability.</p>
      <h2>Sharing and security</h2>
      <p>Details should only be accessible to authorised people who need them to operate the waitlist or respond to you, and technology providers required to host the website and database. The business must configure appropriate access controls, backups and processor agreements before launch.</p>
      <h2>Retention and your requests</h2>
      <p>The business must set and publish a documented retention period. You can contact the business using the approved contact details published on this website to request access to, correction of or deletion of information you submitted, subject to applicable legal requirements. You may also ask to stop receiving waitlist updates.</p>
      <h2>Cookies and analytics</h2>
      <p>Google Analytics tracking is disabled unless a measurement ID is configured. If analytics or other non-essential tracking is enabled, the business must review applicable notice and consent requirements before launch.</p>
      <h2>Contact</h2>
      <p>Use the waitlist form on the home page to register your interest. Add the business identity, privacy contact details, retention periods and processor information before publishing this notice as final.</p>
    </LegalLayout>
  );
}
