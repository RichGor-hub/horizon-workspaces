"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { WHATSAPP_HREF } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

const links = [
  ["Home", "/"],
  ["How it works", "/#how-it-works"],
  ["Why Horizon", "/#why-horizon"],
  ["Use cases", "/#use-cases"],
  ["Pricing", "/#pricing"],
  ["FAQs", "/#faqs"],
  ["Contact", "/#contact"]
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link href="/" className="brand" aria-label="Horizon Workspaces home" onClick={close}>
          <span className="brand-mark" aria-hidden="true"><span className="brand-globe" /><span className="brand-screen" /></span>
          <span className="brand-copy"><strong>HORIZON</strong><small>WORKSPACES</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="button button-nav" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer"
          onClick={() => trackEvent("get_started_click", { placement: "header" })}>
          Get started <ArrowUpRight size={16} />
        </a>
        <button className="mobile-menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <nav id="mobile-navigation" className={open ? "mobile-nav is-open" : "mobile-nav"} aria-label="Mobile navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={close}>{label}</a>)}
        <a className="mobile-nav-cta" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer"
          onClick={() => { trackEvent("get_started_click", { placement: "mobile_navigation" }); close(); }}>
          Get started <ArrowUpRight size={16} />
        </a>
      </nav>
    </header>
  );
}
