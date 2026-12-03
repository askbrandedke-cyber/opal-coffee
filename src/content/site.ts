/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  OPAL COFFEE — CENTRAL BUSINESS CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 *  The single place to update business facts. Anything set to `null` is
 *  UNCONFIRMED and is hidden (or shown as "to be confirmed") on the website.
 *  Nothing is invented to fill a gap. See docs/MANAGEMENT-CHECKLIST.md.
 *
 *  ✅ Confirmed by Opal management (latest brief, Dec 2026):
 *     Business name OPAL COFFEE LIMITED · address "Astrol Petrol Station, Ngong
 *     Town, First Floor" (confirmed by the owner, Dec 2026) · phone & WhatsApp 0712 644 444 · hours daily
 *     6:00 AM – 10:00 PM · Glovo & Bolt Food store links · halal cuisine ·
 *     menu & prices (Opal's printed menu) · map pin: plus code 6GCRMM26+674
 *  ❓ Waiting for management:
 *     holiday hours · Google review link · email · Instagram/Facebook/TikTok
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
  slogan: "Great Taste. Great Moments. Great Offers!",
  tagline: "The Perfect Cup.",
  description:
    "Opal Coffee is a coffee shop and halal restaurant at Astrol Petrol Station in Ngong Town: specialty coffee, breakfast, full meals, celebration cakes, events, meetings and outside catering. Open daily 6 AM – 10 PM.",
  location: {
    displayAddress: "Astrol Petrol Station, Ngong Town, First Floor",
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
  // Confirmed: daily 6:00 AM – 10:00 PM (Africa/Nairobi). Per day: { open, close } | "closed" | null.
  hours: {
    Monday: { open: "06:00", close: "22:00" },
    Tuesday: { open: "06:00", close: "22:00" },
    Wednesday: { open: "06:00", close: "22:00" },
    Thursday: { open: "06:00", close: "22:00" },
    Friday: { open: "06:00", close: "22:00" },
    Saturday: { open: "06:00", close: "22:00" },
    Sunday: { open: "06:00", close: "22:00" },
  },
  holidayHours: [],
  // Official Opal Coffee storefronts (confirmed by management). Env vars can override.
  delivery: {
    glovo: env(process.env.NEXT_PUBLIC_GLOVO_URL) ?? "https://glovo.go.link/open?link_type=store&store_id=598032&adjust_t=s321jkn",
    boltFood: env(process.env.NEXT_PUBLIC_BOLT_FOOD_URL) ?? "https://food.bolt.eu/en/320/p/5032610-opal-coffee?utm_source=share_provider&utm_medium=product&utm_content=menu_header",
  },
  currency: "KES",
};

/** Phone as Kenyans dial it: "0712 644 444". */
export const phoneLocal = siteConfig.phone ? siteConfig.phone.replace(/^\+254\s?/, "0") : null;
export const hoursKnown = DAYS.some((d) => siteConfig.hours[d] !== null);
/** "Daily 6:00 am – 10:00 pm" when every day matches, else null. */
export const hoursLine = (() => {
  const first = siteConfig.hours.Monday;
  if (!first || first === "closed") return null;
  const same = DAYS.every((d) => { const h = siteConfig.hours[d]; return h && h !== "closed" && h.open === first.open && h.close === first.close; });
  return same ? `Daily ${fmtTime(first.open)} – ${fmtTime(first.close)}` : null;
})();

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

export type NavItem = { href: string; label: string; children?: { href: string; label: string; note?: string }[] };

/** Services drop-down (each item lands on the matching section). */
export const serviceLinks = [
  { href: "/services#catering", label: "Outside Catering", note: "Corporate, private & family events" },
  { href: "/events#birthday", label: "Birthday Celebrations", note: "Great food, coffee & cake" },
  { href: "/events#baby-shower", label: "Baby Showers", note: "Warm, elegant gatherings" },
  { href: "/events#occasions", label: "Private Events", note: "Graduations, anniversaries & more" },
  { href: "/services#cakes", label: "Customised Cakes", note: "Order 24 hours ahead" },
  { href: "/services#meetings", label: "Meetings & Workspaces", note: "Coffee meetings & work sessions" },
];

export const navigation: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/offers", label: "Weekly Offers" },
  { href: "/services", label: "Our Services", children: serviceLinks },
  { href: "/events", label: "Events & Celebrations" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

/** Opening state in Africa/Nairobi (UTC+3, no daylight saving). */
export function nairobiNow(at = Date.now()) {
  const d = new Date(at + 3 * 3600_000);
  const day = DAYS[(d.getUTCDay() + 6) % 7];
  const minutes = d.getUTCHours() * 60 + d.getUTCMinutes();
  return { date: d.toISOString().slice(0, 10), day, minutes, iso: d.toISOString().slice(0, 16) };
}

export function openState(at = Date.now()) {
  const { day, minutes } = nairobiNow(at);
  const h = siteConfig.hours[day];
  if (!h || h === "closed") return { known: h === "closed", open: false, label: h === "closed" ? "Closed today" : null };
  const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  const o = toMin(h.open), c = toMin(h.close);
  if (minutes >= o && minutes < c) return { known: true, open: true, label: `Open now · until ${fmtTime(h.close)}` };
  return { known: true, open: false, label: minutes < o ? `Closed · opens ${fmtTime(h.open)}` : `Closed · opens ${fmtTime(h.open)} tomorrow` };
}
