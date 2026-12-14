"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const links = [
  ["Home", "/"],
  ["How it works", "/#how-it-works"],
  ["Why Horizon", "/#why-horizon"],
  ["Use cases", "/#use-cases"],
  ["Pricing", "/#pricing"],
  ["FAQs", "/#faqs"],
  ["Join waitlist", "/#waitlist"]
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
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <Link className="button button-nav" href="/#waitlist"
          onClick={() => trackEvent("waitlist_cta_click", { placement: "header" })}>
          Join waitlist <ArrowUpRight size={16} />
        </Link>
        <button className="mobile-menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <nav id="mobile-navigation" className={open ? "mobile-nav is-open" : "mobile-nav"} aria-label="Mobile navigation">
        {links.map(([label, href]) => <Link key={href} href={href} onClick={close}>{label}</Link>)}
        <Link className="mobile-nav-cta" href="/#waitlist"
          onClick={() => { trackEvent("waitlist_cta_click", { placement: "mobile_navigation" }); close(); }}>
          Join waitlist <ArrowUpRight size={16} />
        </Link>
      </nav>
    </header>
  );
}
