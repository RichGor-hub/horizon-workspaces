import type { ReactNode } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export function LegalLayout({ eyebrow, title, updated, children }: {
  eyebrow: string; title: string; updated: string; children: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className="legal-main">
        <article className="legal-card">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="legal-draft">BUSINESS REVIEW REQUIRED BEFORE LAUNCH</p>
          <p>Last updated: {updated}</p>
          {children}
          <Link href="/" className="legal-back">← Back to Horizon Workspaces</Link>
        </article>
      </main>
    </>
  );
}
