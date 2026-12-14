import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="legal-main">
      <div className="legal-card not-found-card">
        <Compass size={42} color="#08296f" />
        <p className="eyebrow">404 / PAGE NOT FOUND</p>
        <h1>This page isn&apos;t on the map.</h1>
        <p>The page may have moved, or the link may be incorrect. Let&apos;s get you back to Horizon Workspaces.</p>
        <Link href="/" className="button button-primary"><ArrowLeft size={17} /> Back to home</Link>
      </div>
    </main>
  );
}
