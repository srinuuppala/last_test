// Lightweight, SSR-safe wrappers around the gtag.js instance loaded in index.html.
type GtagFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
    dataLayer?: unknown[];
  }
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}

/** Fire a GA4 `generate_lead` conversion. `method` = contact_form | whatsapp | call | demo */
export function trackLead(method: string, extra: Record<string, unknown> = {}) {
  trackEvent("generate_lead", { method, ...extra });
}

/**
 * Brochure download. Uses a custom event name (NOT GA4's auto `file_download`)
 * so it never duplicates Enhanced Measurement's file-download tracking.
 */
export function trackBrochure(course: string) {
  trackEvent("brochure_download", { course, file_extension: "pdf" });
}

/** Update Google Consent Mode v2 signals and persist the visitor's choice. */
export function setConsent(granted: boolean) {
  try {
    localStorage.setItem("gt_consent", granted ? "granted" : "denied");
  } catch {
    /* storage may be blocked — consent still applies for this session */
  }
  const v = granted ? "granted" : "denied";
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      ad_storage: v,
      ad_user_data: v,
      ad_personalization: v,
      analytics_storage: v,
    });
    window.gtag("set", "ads_data_redaction", !granted);
  }
}
