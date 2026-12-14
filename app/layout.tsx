import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Manrope } from "next/font/google";

import "./globals.css";
import { AnalyticsProvider } from "@/components/analytics-provider";
import { GA_MEASUREMENT_ID, SITE_URL } from "@/lib/site-config";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Horizon Workspaces | Join the UK Workspace Waitlist in Kenya",
    template: "%s | Horizon Workspaces",
  },
  description:
    "Join the Horizon Workspaces waitlist for early access to a UK-hosted computer, remotely accessible from Kenya using your own supported device.",
  applicationName: "Horizon Workspaces",
  keywords: [
    "UK computer access Kenya",
    "remote UK computer from Kenya",
    "UK-based remote desktop Kenya",
    "remote computer access services Kenya",
    "Horizon Workspaces",
  ],
  openGraph: {
    title: "Horizon Workspaces | Hustle Yako Haina Boundaries",
    description:
      "Hustle yako haina boundaries. Join the waitlist for remote access to a UK-hosted computer from Kenya.",
    type: "website",
    locale: "en_KE",
    siteName: "Horizon Workspaces",
    ...(SITE_URL ? { url: SITE_URL } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Horizon Workspaces",
    description:
      "Hustle Yako Haina Boundaries. Upgrade Your Workspace.",
  },
  ...(SITE_URL
    ? {
        metadataBase: new URL(SITE_URL),
        alternates: { canonical: "/" },
      }
    : {}),
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071B55",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-KE">
      <body className={manrope.className}>
        {children}
        <AnalyticsProvider measurementId={GA_MEASUREMENT_ID} />
      </body>
    </html>
  );
}