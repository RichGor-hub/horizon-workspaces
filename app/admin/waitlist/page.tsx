import type { Metadata } from "next";
import { WaitlistAdmin } from "@/components/waitlist-admin";
import { hasWaitlistAdminSession } from "@/lib/waitlist-admin-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Waitlist Admin | Horizon Workspaces",
  robots: { index: false, follow: false }
};

export default async function WaitlistAdminPage() {
  const authenticated = await hasWaitlistAdminSession();
  return <WaitlistAdmin initialAuthenticated={authenticated} />;
}
