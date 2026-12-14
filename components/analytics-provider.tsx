"use client";

import { useEffect, useState } from "react";

type ConsentChoice = "pending" | "granted" | "denied";

export function AnalyticsProvider({ measurementId }: { measurementId: string }) {
  const [choice, setChoice] = useState<ConsentChoice>("pending");
  const [ready, setReady] = useState(false);

  useEffect(() => {
  const saved = window.localStorage.getItem("horizon-analytics-consent");

  const timer = window.setTimeout(() => {
    if (saved === "granted" || saved === "denied") {
      setChoice(saved);
    }

    setReady(true);
  }, 0);

  return () => window.clearTimeout(timer);
}, []);

  useEffect(() => {
    if (!measurementId || choice !== "granted" || document.querySelector("[data-horizon-ga]")) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = (...args: unknown[]) => { window.dataLayer?.push(args); };
    window.gtag("js", new Date());
    window.gtag("config", measurementId, { anonymize_ip: true });

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
    script.dataset.horizonGa = "true";
    document.head.appendChild(script);
  }, [choice, measurementId]);

  function choose(value: Exclude<ConsentChoice, "pending">) {
    window.localStorage.setItem("horizon-analytics-consent", value);
    setChoice(value);
  }

  if (!measurementId || !ready || choice !== "pending") return null;

  return (
    <aside className="cookie-consent" role="dialog" aria-label="Analytics preferences">
      <div>
        <strong>Help us improve Horizon</strong>
        <p>With your permission, we use Google Analytics to understand website visits and improve the experience. The waitlist form works even when analytics is disabled.</p>
        <a href="/privacy">Read the privacy notice</a>
      </div>
      <div className="cookie-actions">
        <button type="button" className="cookie-reject" onClick={() => choose("denied")}>Reject analytics</button>
        <button type="button" className="cookie-accept" onClick={() => choose("granted")}>Allow analytics</button>
      </div>
    </aside>
  );
}
