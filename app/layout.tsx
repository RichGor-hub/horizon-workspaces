import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { AnalyticsProvider } from "@/components/analytics-provider";
import { GA_MEASUREMENT_ID, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { default: "Horizon Workspaces | UK-Based Remote Computer Access in Kenya", template: "%s | Horizon Workspaces" },
  description: "Access a computer hosted in the UK from your own supported device in Kenya. Discover Horizon Workspaces and the KES 2,500 monthly plan.",
  applicationName: "Horizon Workspaces",
  keywords: [
    "UK computer access Kenya",
    "remote UK computer from Kenya",
    "UK-based remote desktop Kenya",
    "remote computer access services Kenya",
    "Horizon Workspaces"
  ],
  openGraph: {
    title: "Horizon Workspaces | Your Global Workspace, Right Here in Kenya",
    description: "Remote access to a computer hosted in the United Kingdom, from your own supported device in Kenya.",
    type: "website",
    locale: "en_KE",
    siteName: "Horizon Workspaces",
    ...(SITE_URL ? { url: SITE_URL } : {})
  },
  twitter: { card: "summary_large_image", title: "Horizon Workspaces", description: "Your Global Workspace, Right Here in Kenya." },
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL), alternates: { canonical: "/" } } : {}),
  robots: { index: true, follow: true }
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#071B55" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-KE">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
        <AnalyticsProvider measurementId={GA_MEASUREMENT_ID} />
      </body>
    </html>
  );
}
