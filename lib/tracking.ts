"use client";

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

export function getUtmParams(): UtmParams {
  if (typeof window === "undefined") return {};
  const sp = new URLSearchParams(window.location.search);
  const keys: (keyof UtmParams)[] = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "fbclid",
  ];
  const out: UtmParams = {};
  for (const k of keys) {
    const val = sp.get(k);
    if (val) out[k] = val;
  }
  return out;
}

export function trackLeadConversion(params: {
  interest?: string;
  visit?: string;
  source?: string;
}) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.fbq === "function") {
      window.fbq("track", "Lead", {
        content_name: "Arihant Nagar Plot Enquiry",
        content_category: params.interest || "Plot Enquiry",
        visit_preference: params.visit || "Not specified",
      });
    }
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", {
        event_category: "Lead Form",
        event_label: params.source || "landing_page",
        interest: params.interest || "",
        visit_preference: params.visit || "",
      });
    }
  } catch {
    // Ignore tracking failures
  }
}

export function trackContactClick(channel: "call" | "whatsapp", location: string) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.fbq === "function") {
      window.fbq("track", "Contact", {
        content_name: `Arihant Nagar ${channel}`,
        content_category: location,
      });
    }
    if (typeof window.gtag === "function") {
      window.gtag("event", `click_${channel}`, {
        event_category: "Contact",
        event_label: location,
      });
    }
  } catch {
    // Ignore tracking failures
  }
}
