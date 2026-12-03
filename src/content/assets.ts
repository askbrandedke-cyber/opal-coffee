/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  OPAL ASSET MANIFEST: which photograph goes where
 * ─────────────────────────────────────────────────────────────────────────────
 *  New photos live in /public/images/opal/<folder>/<name>.webp
 *    branding · interior · outdoor · coffee · food · offers · events · cakes · meetings
 *  (Older dish photos stay in /images/menu, /images/photos, /images/cutouts, /images/stage.)
 *
 *  Each SLOT below names a place on the website. A slot is filled when its file
 *  exists in image-dims.json (run `python3 scripts/process-images.py`, which
 *  writes the WebP + size). Until then `assetOrNull()` returns null and the
 *  section uses its documented fallback, so the live site never shows a broken
 *  image or a placeholder box.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import dims from "./image-dims.json";
import { media, type Media } from "./media";

const table = dims as unknown as Record<string, [number, number]>;

export const SLOTS = {
  "branding/logo": { alt: "Opal Coffee logo: orange coffee cup with bean, OPAL COFFEE in green, The Perfect Cup.", usedFor: "Header, footer, share image", status: "awaiting original file (SVG or PNG)" },
  "interior/booths": { alt: "Grey booth seating and wood tables along the panelled wall at Opal Coffee", usedFor: "Home hero, About, Gallery: Our Interior" },
  "interior/dining-room": { alt: "Opal Coffee dining room with upholstered armchairs and pendant lights", usedFor: "Meetings section, Gallery" },
  "interior/counter": { alt: "The Opal Coffee counter with the logo, display fridge and coffee machine", usedFor: "About, Location section, Gallery" },
  "interior/window-table": { alt: "Table for four by the glass doors leading to the terrace", usedFor: "Gallery" },
  "outdoor/terrace": { alt: "Opal Coffee's covered terrace with bistro chairs, planters and green turf", usedFor: "Location section, Gallery: Outdoor Seating" },
  "meetings/work-session": { alt: "A guest working at a table in the Opal Coffee dining room", usedFor: "Meetings & Workspaces (needs the guest's permission)" },
  "offers/chicken-cheese-burger-combo": { alt: "Chicken cheese burger with fries and a milkshake", usedFor: "Monday offer card" },
  "offers/beef-cheese-burger-combo": { alt: "Beef cheese burger with fries and a milkshake", usedFor: "Monday offer card" },
  "food/sizzling-chicken": { alt: "Sizzling chicken platter", usedFor: "Food gallery (not an offer until approved)" },
  "food/sizzling-beef": { alt: "Sizzling beef platter", usedFor: "Food gallery (not an offer until approved)" },
  "food/steak-and-eggs": { alt: "Steak and eggs", usedFor: "Food gallery (not an offer until approved)" },
  "food/chicken-breast-and-eggs": { alt: "Chicken breast and eggs", usedFor: "Food gallery (not an offer until approved)" },
  "food/chicken-strips-and-fries": { alt: "Chicken strips and fries", usedFor: "Food gallery (not an offer until approved)" },
  "cakes/celebration-cake": { alt: "A customised celebration cake from Opal Coffee", usedFor: "Customised Cakes service" },
  "events/celebration": { alt: "A celebration hosted at Opal Coffee", usedFor: "Events & Celebrations (needs guests' permission)" },
} as const satisfies Record<string, { alt: string; usedFor: string; status?: string }>;

export type Slot = keyof typeof SLOTS;

export function assetOrNull(slot: Slot): Media | null {
  const src = `/images/opal/${slot}.webp`;
  return table[src] ? media(src, SLOTS[slot].alt) : null;
}

/** First filled slot from a list, else the fallback photo. */
export function firstAsset(slots: Slot[], fallback: Media): Media {
  for (const s of slots) {
    const m = assetOrNull(s);
    if (m) return m;
  }
  return fallback;
}
