"use client";

import { useEffect } from "react";

type W = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };

/** Sends a GA4-style event through gtag when present, otherwise through the GTM dataLayer. */
export function track(event: string, params: Record<string, unknown> = {}) {
  const w = window as W;
  if (typeof w.gtag === "function") w.gtag("event", event, params);
  else (w.dataLayer = w.dataLayer ?? []).push({ event, ...params });
}

/**
 * Delegated click tracking for the main conversion actions. It adds no markup and no visual change:
 * WhatsApp, phone and email clicks, plus the inquiry form's success event (dispatched by InquiryForm).
 */
export function ConversionTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const where = window.location.pathname;
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) track("whatsapp_click", { page_path: where });
      else if (href.startsWith("tel:")) track("phone_click", { page_path: where });
      else if (href.startsWith("mailto:")) track("email_click", { page_path: where });
    };
    const onLead = (e: Event) => track("generate_lead", { page_path: window.location.pathname, form_type: (e as CustomEvent).detail?.type });
    document.addEventListener("click", onClick, { capture: true });
    window.addEventListener("flyzan:lead", onLead);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("flyzan:lead", onLead);
    };
  }, []);
  return null;
}
