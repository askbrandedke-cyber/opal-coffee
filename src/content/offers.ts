/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SPECIAL OFFERS: management-approved promotions only
 * ─────────────────────────────────────────────────────────────────────────────
 *  Add an offer by copying the example below. Offers show on the home page
 *  between `start` and `end` (inclusive) and disappear by themselves after
 *  `end`. Never publish a discount Opal has not approved.
 *
 *  {
 *    id: "weekend-breakfast",
 *    category: "Weekend special",           // Breakfast offer · Meal combo · Coffee promotion · Weekend special · Seasonal · Event
 *    title: "Weekend Breakfast",
 *    description: "Opal Breakfast with a single hot drink, Saturday and Sunday mornings.",
 *    price: 900,                             // KES, or null if there is no single price
 *    image: menuPhotos.opalBreakfast,        // an Opal photo from content/menu.ts (or media("/images/…", "alt"))
 *    start: "2026-12-01",                    // YYYY-MM-DD
 *    end: "2026-12-31",
 *  },
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { Media } from "./media";

export type Offer = {
  id: string;
  category: string;
  title: string;
  description: string;
  price: number | null;
  image: Media;
  start: string;
  end: string;
};

export const offers: Offer[] = [];

/** Offers running on a given day (YYYY-MM-DD). */
export function activeOffers(today: string) {
  return offers.filter((o) => o.start <= today && today <= o.end);
}
