const message =
  "Hi Horizon Workspaces! I'm interested in your UK-based computer access service. Kindly share the details and how I can get started.";

// Keep the confirmed Horizon WhatsApp number as the safe default while allowing
// Render/local environment configuration to override it when needed.
const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "254745303896").replace(/\D/g, "");

export const WHATSAPP_HREF = number
  ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
  : `https://wa.me/?text=${encodeURIComponent(message)}`;

export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
