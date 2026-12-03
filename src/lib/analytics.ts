/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ANALYTICS EVENTS (privacy-first, off until configured)
 * ─────────────────────────────────────────────────────────────────────────────
 *  Nothing is sent anywhere until BOTH are true:
 *    1. NEXT_PUBLIC_GA_MEASUREMENT_ID is set (Google Analytics 4, e.g. G-XXXX), and
 *    2. the visitor accepts analytics in the consent bar.
 *  Events are always pushed to window.dataLayer (harmless without a tag), so a
 *  Google Tag Manager container can also be attached later.
 *
 *  Events (name → params)
 *    order_link_click     { platform: "glovo" | "bolt_food" }   a click to an external store, NOT a completed order
 *    whatsapp_click       { context }
 *    phone_click          { context }
 *    directions_click     { context }
 *    offer_view           { offer_id }                          card scrolled into view (once per page)
 *    offer_click          { offer_id, action }
 *    enquiry_submit       { service, result: "sent" | "not_configured" | "error" }
 *    enquiry_whatsapp     { service }                           enquiry sent via WhatsApp instead
 *  Link clicks are captured automatically (see AnalyticsProvider) from the href.
 * ─────────────────────────────────────────────────────────────────────────────
 */
type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
export const CONSENT_KEY = "opal-analytics-consent";

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  if (window.gtag) window.gtag("event", event, params);
  if (process.env.NODE_ENV !== "production") console.debug("[analytics]", event, params);
}

/** Classify an outbound link into an analytics event. */
export function eventForHref(href: string): [string, Params] | null {
  if (/glovo/i.test(href)) return ["order_link_click", { platform: "glovo" }];
  if (/food\.bolt\.eu/i.test(href)) return ["order_link_click", { platform: "bolt_food" }];
  if (href.startsWith("https://wa.me/")) return ["whatsapp_click", {}];
  if (href.startsWith("tel:")) return ["phone_click", {}];
  if (/google\.[a-z.]+\/maps\/dir/i.test(href)) return ["directions_click", {}];
  return null;
}
