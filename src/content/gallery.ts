/**
 * Gallery content. Opal's own photography only (no stock or AI images).
 * Venue photos are added through the asset manifest (content/assets.ts): once a
 * file exists for a slot it appears here automatically. Categories without
 * photos are hidden, so the public gallery never shows empty placeholders.
 */
import { photo, stage, cutout, type Media } from "./media";
import { assetOrNull, type Slot } from "./assets";

export type GalleryCategory =
  | "Our Interior"
  | "Coffee & Beverages"
  | "Food Experience"
  | "Meetings & Workspaces"
  | "Outdoor Seating"
  | "Celebrations"
  | "Live Entertainment";

export type GalleryItem = Media & { id: string; category: GalleryCategory; caption: string; tone?: "dark" | "light" };

const g = (id: string, category: GalleryCategory, m: Media, caption: string): GalleryItem => ({ id, category, caption, ...m });

/** Photos from the asset manifest (added automatically once their files exist). */
const slot = (id: string, category: GalleryCategory, s: Slot, caption: string): GalleryItem[] => {
  const m = assetOrNull(s);
  return m ? [g(id, category, m, caption)] : [];
};

export const gallery: GalleryItem[] = [
  ...slot("interior-booths", "Our Interior", "interior/booths", "Booth seating"),
  ...slot("interior-dining", "Our Interior", "interior/dining-room", "The dining room"),
  ...slot("interior-counter", "Our Interior", "interior/counter", "The Opal counter"),
  ...slot("interior-window", "Our Interior", "interior/window-table", "By the terrace doors"),
  ...slot("terrace", "Outdoor Seating", "outdoor/terrace", "The terrace"),
  ...slot("work-session", "Meetings & Workspaces", "meetings/work-session", "Working at Opal"),
  ...slot("celebration", "Celebrations", "events/celebration", "Celebrating at Opal"),
  ...slot("steak-eggs", "Food Experience", "food/steak-and-eggs", "Steak & eggs with a cappuccino"),
  ...slot("chicken-eggs", "Food Experience", "food/chicken-breast-and-eggs", "Chicken breast & eggs with a latte"),
  ...slot("chicken-strips", "Food Experience", "food/chicken-strips-and-fries", "Chicken strips & fries"),
  ...slot("cheese-burger", "Food Experience", "offers/beef-cheese-burger-combo", "Cheese burger & shake"),
  ...slot("chicken-burger", "Food Experience", "offers/chicken-cheese-burger-combo", "Chicken cheese burger & shake"),
  g("latte", "Coffee & Beverages", stage("latte", "Café latte with heart latte art"), "Café latte, heart on top"),
  g("pancakes", "Food Experience", photo("pancake-stack-2", "Pancake stack with chocolate drizzle and mint"), "Pancake stack"),
  g("wings", "Food Experience", photo("sesame-wings-macro", "Glazed sesame wings close-up"), "Sticky sesame wings"),
  g("mojitos", "Coffee & Beverages", stage("mojito-lineup", "Four mojitos in a row: berry, classic mint, blue and strawberry"), "The mojito line-up"),
  g("black-forest", "Food Experience", photo("black-forest-cake-detail", "Black Forest cake with cherries and chocolate curls"), "Black Forest cake"),
  g("ugali", "Food Experience", photo("ugali-stew", "Ugali with beef stew and sukuma"), "Ugali, beef stew & sukuma"),
  g("croissant", "Food Experience", photo("croissant", "Golden croissant"), "Butter croissant"),
  g("pizza", "Food Experience", photo("pizza-macro-3", "Close-up of sausage and beef pizza"), "Sausage & beef pizza"),
  g("caramel", "Food Experience", photo("caramel-layer-cake", "Caramel layer cake slice"), "Caramel layer cake"),
  g("latte-croissant", "Coffee & Beverages", stage("latte-croissant", "Latte with a croissant"), "Latte & croissant"),
  g("beef", "Food Experience", photo("beef-fries-kachumbari-2", "Seared beef with fries and kachumbari"), "Beef, fries & kachumbari"),
  g("stew-rice", "Food Experience", photo("stew-rice-greens-2", "Beef stew with yellow rice and greens"), "Stew with golden rice"),
  g("passion", "Food Experience", photo("passion-cake-slice", "Passion fruit cake slice"), "Passion fruit cake"),
  g("chicken", "Food Experience", photo("quarter-chicken-2", "Glazed roast chicken with fries and kachumbari"), "Roast quarter chicken"),
  g("croissant-tea", "Coffee & Beverages", photo("croissant-and-tea", "Croissant with a glass mug of milky tea"), "Tea & a croissant"),
  g("pancake-syrup", "Food Experience", photo("pancake-syrup", "Pancake with syrup"), "Pancake & syrup"),
  g("loaded", "Food Experience", photo("loaded-fries-2", "Loaded fries with chicken and sauces"), "Loaded chicken fries"),
  g("stirfry", "Food Experience", photo("beef-stirfry-rice-3", "Beef stir-fry with yellow rice"), "Beef stir-fry & pilau rice"),
  g("pastry", "Food Experience", photo("pastry-turnover-macro", "Flaky pastry layers"), "Flaky pastry"),
  g("mushroom", "Food Experience", photo("chicken-mushroom-2", "Chicken in creamy mushroom sauce"), "Creamy mushroom chicken"),
  g("spiced", "Food Experience", photo("spiced-chicken-rice-2", "Spiced chicken over tomato rice"), "Spiced chicken & rice"),
  g("stew", "Food Experience", photo("beef-stew-macro", "Beef stew close-up"), "Beef stew"),
  g("breakfast", "Food Experience", cutout("full-breakfast", "Full breakfast plate"), "Full breakfast"),
  g("crumbed", "Food Experience", photo("crumbed-chicken-2", "Crumbed chicken with fries and coleslaw"), "Crumbed chicken"),
  g("pizza-whole", "Food Experience", photo("pizza-wide", "Whole pizza on a wooden paddle"), "Pizza night"),
  g("puff", "Food Experience", photo("puff-pastry-2", "Puff pastry"), "Puff pastry"),
  g("ugali-wide", "Food Experience", photo("ugali-stew-wide-2", "Ugali and beef stew"), "Ugali & stew"),
];

export const galleryCategories: GalleryCategory[] = [
  "Our Interior", "Coffee & Beverages", "Food Experience", "Meetings & Workspaces", "Outdoor Seating", "Celebrations", "Live Entertainment",
];
