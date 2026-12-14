"use client";

import type { ReactNode } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { WHATSAPP_HREF } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export function WhatsAppCTA({
  children,
  className = "",
  placement,
  icon = "message"
}: {
  children: ReactNode;
  className?: string;
  placement: string;
  icon?: "message" | "arrow";
}) {
  return (
    <a className={className} href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { placement })}>
      {children}
      {icon === "message" ? <MessageCircle size={18} /> : <ArrowUpRight size={18} />}
    </a>
  );
}
