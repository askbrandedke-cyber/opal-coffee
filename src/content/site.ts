/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  OPAL COFFEE — CENTRAL BUSINESS CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 *  The single place to update business facts. Anything set to `null` is
 *  UNCONFIRMED and is hidden (or shown as "to be confirmed") on the website.
 *  Nothing is invented to fill a gap. See docs/MANAGEMENT-CHECKLIST.md.
 *
 *  ✅ Confirmed by Opal management:
 *     Business name OPAL COFFEE LIMITED · address (Astrol Petrol Station, Ngong
 *     Town, First Floor, Kajiado County) · phone & WhatsApp 0712 644 444 ·
 *     menu & prices (Opal's printed menu) · plus code 6GCRMM26+674
 *  ❓ Waiting for management:
 *     opening hours · holiday hours · Glovo / Bolt Food links · Google review
 *     link · email · Instagram/Facebook/TikTok
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
export type Day = (typeof DAYS)[number];
/** `null` = not yet confirmed. `"closed"` = closed all day. Times are 24h "HH:MM". */
export type DayHours = { open: string; close: string } | "closed" | null;

export type SiteConfig = {
  name: string;
  legalName: string;
  /** Official line printed on Opal's branded plates. */
  slogan: string;
  /** Campaign headline used on the website (marketing direction, not official). */
  tagline: string;
  description: string;
  location: {
    displayAddress: string;
    streetAddress: string;
    floor: string;
    locality: string;
    region: string;
    country: string;
    countryCode: string;
    nearbyLandmark: string | null;
    /** Google Open Location Code (plus code). */
    plusCode: string;
    plusCodeShort: string;
    lat: number;
    lng: number;
  };
  phone: string | null; // international format, e.g. "+254 712 644 444"
  whatsapp: string | null; // digits only, international format, e.g. "254712644444"
  email: string | null;
  instagramUrl: string | null;
  facebookUrl: string | null;
  tiktokUrl: string | null;
  /** The "Write a review" link from Opal's Google Business Profile. */
  googleReviewsUrl: string | null;
  /** Opening hours for each day of the week (edit here only — every page reads this). */
  hours: Record<Day, DayHours>;
  /** e.g. "Christmas Day: 10:00 – 16:00". Leave empty when there is nothing to announce. */
  holidayHours: string[];
  /** Official delivery-platform store links. Buttons stay hidden until a link is set. */
  delivery: { glovo: string | null; boltFood: string | null };
  currency: "KES";
};

const env = (v: string | undefined) => (v && v.trim() ? v.trim() : null);

export const siteConfig: SiteConfig = {
  name: "Opal Coffee",
  legalName: "Opal Coffee Limited",
  slogan: "The Perfect Cup.",
  tagline: "Great Taste. Great Moments. Great Offers!",
  description:
    "Opal Coffee is a coffee shop and restaurant in Ngong Town, on the first floor of Astrol Petrol Station: fresh coffee, breakfast, full meals, pizza, cakes, events and outside catering.",
  location: {
    displayAddress: "Astrol Petrol Station, First Floor, Ngong Town, Kajiado County, Kenya",
    streetAddress: "Astrol Petrol Station, First Floor",
    floor: "First Floor",
    locality: "Ngong Town",
    region: "Kajiado County",
    country: "Kenya",
    countryCode: "KE",
    nearbyLandmark: "Zambia Stage",
    plusCode: "6GCRMM26+674",
    plusCodeShort: "MM26+674 Ngong",
    // Decoded from plus code 6GCRMM26+674 (centre of the 3m × 3m cell).
    lat: -1.3494875,
    lng: 36.6607031,
  },
  phone: "+254 712 644 444",
  whatsapp: env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)?.replace(/\D/g, "") ?? "254712644444",
  email: null,
  instagramUrl: null,
  facebookUrl: null,
  tiktokUrl: null,
  googleReviewsUrl: env(process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL),
  // ⚠️ Not yet confirmed: replace each null with { open: "07:00", close: "21:00" } or "closed".
  hours: {
    Monday: null,
    Tuesday: null,
    Wednesday: null,
    Thursday: null,
    Friday: null,
    Saturday: null,
    Sunday: null,
  },
  holidayHours: [],
  delivery: {
    glovo: env(process.env.NEXT_PUBLIC_GLOVO_URL),
    boltFood: env(process.env.NEXT_PUBLIC_BOLT_FOOD_URL),
  },
  currency: "KES",
};

/** Phone as Kenyans dial it: "0712 644 444". */
export const phoneLocal = siteConfig.phone ? siteConfig.phone.replace(/^\+254\s?/, "0") : null;
export const hoursKnown = DAYS.some((d) => siteConfig.hours[d] !== null);

/** "07:00" → "7:00 am" */
export function fmtTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hh = h % 12 || 12;
  return `${hh}:${String(m).padStart(2, "0")} ${suffix}`;
}

/* ── Derived helpers ─────────────────────────────────────────────────────── */

const { lat, lng } = siteConfig.location;

/**
 * Directions go to the exact coordinates of the Ngong location (decoded from
 * the plus code) — never to a name search, which could resolve to the other
 * Astrol station on Lenana Road.
 */
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;
export const mapsPlaceUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
export const plusCodeUrl = `https://plus.codes/${encodeURIComponent(siteConfig.location.plusCode)}`;

export function mapsEmbedUrl() {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;
  if (key) {
    return `https://www.google.com/maps/embed/v1/place?key=${key}&q=${lat},${lng}&zoom=17`;
  }
  // Keyless embed fallback (standard Google Maps share-embed format).
  return `https://maps.google.com/maps?q=${lat},${lng}&z=17&output=embed`;
}

export function whatsappUrl(message?: string) {
  if (!siteConfig.whatsapp) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${siteConfig.whatsapp}${text}`;
}

export function telUrl() {
  return siteConfig.phone ? `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}` : null;
}

export const socialLinks = (
  [
    ["Instagram", siteConfig.instagramUrl],
    ["Facebook", siteConfig.facebookUrl],
    ["TikTok", siteConfig.tiktokUrl],
  ] as const
)
  .filter(([, url]) => Boolean(url))
  .map(([label, url]) => ({ label, url: url as string }));

/** Shows designed placeholders for missing content (reviews, venue photos). Never enable in production. */
export const showPlaceholders = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true";

export function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return process.env.NODE_ENV === "production" ? "https://opal-coffee.vercel.app" : "http://localhost:3000";
}

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/events", label: "Events" },
  { href: "/story", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/visit", label: "Visit" },
] as const;
