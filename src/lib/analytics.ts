/**
 * Lightweight GA4 / dataLayer conversion helpers for phone clicks and lead form requests.
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackPhoneClick(placement: string) {
  if (typeof window === "undefined") return;
  const payload = {
    event: "phone_call_click",
    placement,
    phone_number: "+14808854724",
    page_path: window.location.pathname,
  };
  window.gtag?.("event", "phone_call_click", payload);
  window.dataLayer?.push(payload);
}

export function trackLeadSubmit(source: string, serviceType: string) {
  if (typeof window === "undefined") return;
  const payload = {
    event: "generate_lead",
    lead_source: source,
    service_type: serviceType,
    page_path: window.location.pathname,
  };
  window.gtag?.("event", "generate_lead", payload);
  window.dataLayer?.push(payload);
}
