import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <LegalLayout eyebrow="SERVICE INFORMATION" title="Terms of service" updated="13 December 2026">
      <p>This is a draft service disclosure. The business must add its legal identity and approve the final terms, acceptable-use rules, support arrangements and payment terms before accepting subscriptions.</p>
      <h2>What the service provides</h2>
      <p>Horizon Workspaces provides remote access to a computer hosted in the United Kingdom. Customers connect from their own supported devices and operate the remote desktop and compatible applications made available on the host.</p>
      <h2>Compatibility and availability</h2>
      <p>Device compatibility, computer specifications, installed applications, connection requirements, usage limits, support hours and availability must be confirmed with the team before payment. Do not assume a feature or service level that has not been expressly confirmed.</p>
      <h2>Price and subscription</h2>
      <p>The website advertises a monthly plan at KES 2,500. Confirm the current price, inclusions, subscription period, renewal arrangements and any additional charges before payment. No payment is collected by this website.</p>
      <h2>Third-party rules</h2>
      <p>You remain responsible for lawful use of the remote computer and compliance with the terms of employers, clients, websites, software providers and third-party services. Horizon does not promise that a particular website, job application or platform will permit remote-computer access.</p>
      <h2>No employment or immigration promise</h2>
      <p>Remote access to a UK-hosted computer does not give you UK residence, immigration status, work authorisation or guaranteed employment eligibility. Horizon does not provide immigration services, work permits, employment placement or job guarantees.</p>
      <h2>Before subscribing</h2>
      <p>Ask the team to confirm the available setup and all material subscription terms in writing. The final terms must include the business contact information, cancellation and refund rules, support process and any use restrictions.</p>
    </LegalLayout>
  );
}
