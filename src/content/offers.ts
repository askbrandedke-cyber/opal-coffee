/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  WEEKLY OFFERS: the single place to manage promotions (no UI code changes)
 * ─────────────────────────────────────────────────────────────────────────────
 *  Field guide
 *    id            unique, lowercase-with-dashes
 *    name          dish / combo name as approved
 *    description   one or two sentences
 *    price         KES (number)
 *    originalPrice optional KES "was" price, only if approved
 *    image         an Opal photo via assets.ts / media(), or null (the card then
 *                  uses a typographic design; no broken placeholder is shown)
 *    days          ["Monday"] for a weekly offer, [] for every day
 *    start / end   "YYYY-MM-DD" (inclusive), or null for open-ended
 *    featured      true = shown on the home page
 *    active        false = hidden everywhere without deleting it
 *    terms         optional small print
 *    campaign      optional group heading (e.g. "Make Mondays delicious.")
 *
 *  Scheduling uses Africa/Nairobi time. Expired or inactive offers are hidden
 *  automatically. Weekly offers show "Available every Monday" on other days and
 *  "Available today" on the day itself.
 *
 *  Source of the current offers: "Opal Coffee weekly specials 2.pdf" (approved
 *  posters, Dec 2026). The "This week's specials" have no end date on the poster:
 *  set `end` (or `active: false`) when the week's specials change.
 *  Sizzling Chicken and Sizzling Beef are NOT offers until an approved poster or
 *  price is supplied.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { DAYS, type Day } from "./site";
import { assetOrNull } from "./assets";
import type { Media } from "./media";

export type Offer = {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: Media | null;
  days: Day[];
  start: string | null;
  end: string | null;
  featured: boolean;
  active: boolean;
  terms?: string;
  campaign?: string;
  /** Overrides the automatic availability label, e.g. "This week's special". */
  badge?: string;
  menuItemId?: string;
};

/** Applies to every in-store offer unless management confirms otherwise. */
export const PLATFORM_NOTE = "In-store offer at Opal Coffee. Not confirmed for Glovo or Bolt Food orders.";

export const offers: Offer[] = [
  {
    id: "weekly-steak-and-eggs",
    name: "Steak & Eggs",
    description: "Steak, sunny-side-up eggs and spiced potatoes, served with a single hot beverage.",
    price: 880,
    image: assetOrNull("food/steak-and-eggs"),
    days: [],
    start: null,
    end: null,
    featured: true,
    active: true,
    badge: "This week's special",
    campaign: "Great food. Great value.",
    terms: PLATFORM_NOTE,
  },
  {
    id: "weekly-chicken-breast-and-eggs",
    name: "Chicken Breast & Eggs",
    description: "Grilled chicken breast, eggs and spiced potatoes, served with a single hot beverage.",
    price: 900,
    image: assetOrNull("food/chicken-breast-and-eggs"),
    days: [],
    start: null,
    end: null,
    featured: true,
    active: true,
    badge: "This week's special",
    campaign: "Great food. Great value.",
    terms: PLATFORM_NOTE,
  },
  {
    id: "weekly-chicken-strips-and-fries",
    name: "Chicken Strips & Fries",
    description: "Crispy chicken strips with fries and a 350ml soda.",
    price: 640,
    image: assetOrNull("food/chicken-strips-and-fries"),
    days: [],
    start: null,
    end: null,
    featured: true,
    active: true,
    badge: "This week's special",
    campaign: "Great food. Great value.",
    terms: PLATFORM_NOTE,
  },
  {
    id: "monday-chicken-cheese-burger-combo",
    name: "Chicken Cheese Burger Combo",
    description: "Grilled chicken cheeseburger with fries or wedges and a milkshake.",
    price: 950,
    image: assetOrNull("offers/chicken-cheese-burger-combo"),
    days: ["Monday"],
    start: null,
    end: null,
    featured: true,
    active: true,
    campaign: "Make Mondays delicious.",
    terms: PLATFORM_NOTE,
    menuItemId: "chicken-cheese-burger",
  },
  {
    id: "monday-cheese-burger-combo",
    name: "Cheese Burger Combo",
    description: "Juicy beef cheeseburger with fries or wedges and a milkshake.",
    price: 950,
    image: assetOrNull("offers/beef-cheese-burger-combo"),
    days: ["Monday"],
    start: null,
    end: null,
    featured: true,
    active: true,
    campaign: "Make Mondays delicious.",
    terms: PLATFORM_NOTE,
    menuItemId: "cheese-burger",
  },
];

export type OfferStatus = { live: boolean; today: boolean; label: string };

/** Is the offer within its dates, and is today one of its days? (Nairobi date + weekday) */
export function offerStatus(o: Offer, date: string, day: Day): OfferStatus {
  const inRange = o.active && (!o.start || o.start <= date) && (!o.end || date <= o.end);
  const everyDay = o.days.length === 0 || o.days.length === 7;
  const today = inRange && (everyDay || o.days.includes(day));
  const dayList = everyDay ? "every day" : `every ${o.days.join(" & ")}`;
  const label = !inRange ? "Not currently running" : o.badge ?? (today && !everyDay ? "Available today" : `Available ${dayList}`);
  return { live: inRange, today, label };
}

const rank = ({ offer, status }: { offer: Offer; status: OfferStatus }) =>
  status.today ? (offer.days.length && offer.days.length < 7 ? 2 : 1) : 0;

/** Offers within their dates (recurring ones included on other days, flagged by status). */
export function currentOffers(date: string, day: Day, featuredOnly = false) {
  return offers
    .filter((o) => (!featuredOnly || o.featured))
    .map((o) => ({ offer: o, status: offerStatus(o, date, day) }))
    .filter((x) => x.status.live)
    // Day-specific offers running today first, then everyday specials, then other days' offers.
    .sort((a, b) => rank(b) - rank(a));
}

export const offerDays = DAYS;
