/**
 * Gallery content. Opal's own photography only (no stock or AI images).
 *
 * To add a photo: put the optimised file in /public/images/gallery/<category>/,
 * add its size to content/image-dims.json, then add a line below, e.g.
 *   g("terrace", "Restaurant interior", media("/images/gallery/interior/terrace.webp", "Window seats on the first floor"), "Window seats"),
 * Categories without photos show a "photos coming soon" panel.
 * See docs/PHOTOS.md for the full checklist.
 */
import { photo, stage, cutout, type Media } from "./media";

export type GalleryCategory =
  | "Food & meals"
  | "Coffee & beverages"
  | "Restaurant interior"
  | "Restaurant exterior"
  | "Staff & hospitality"
  | "Events & celebrations"
  | "Behind the scenes";

export type GalleryItem = Media & { id: string; category: GalleryCategory; caption: string; tone?: "dark" | "light" };

const g = (id: string, category: GalleryCategory, m: Media, caption: string): GalleryItem => ({ id, category, caption, ...m });

export const gallery: GalleryItem[] = [
  g("latte", "Coffee & beverages", stage("latte", "Café latte with heart latte art"), "Café latte, heart on top"),
  g("pancakes", "Food & meals", photo("pancake-stack-2", "Pancake stack with chocolate drizzle and mint"), "Pancake stack"),
  g("wings", "Food & meals", photo("sesame-wings-macro", "Glazed sesame wings close-up"), "Sticky sesame wings"),
  g("mojitos", "Coffee & beverages", stage("mojito-lineup", "Four mojitos in a row: berry, classic mint, blue and strawberry"), "The mojito line-up"),
  g("black-forest", "Food & meals", photo("black-forest-cake-detail", "Black Forest cake with cherries and chocolate curls"), "Black Forest cake"),
  g("ugali", "Food & meals", photo("ugali-stew", "Ugali with beef stew and sukuma"), "Ugali, beef stew & sukuma"),
  g("croissant", "Food & meals", photo("croissant", "Golden croissant"), "Butter croissant"),
  g("pizza", "Food & meals", photo("pizza-macro-3", "Close-up of sausage and beef pizza"), "Sausage & beef pizza"),
  g("caramel", "Food & meals", photo("caramel-layer-cake", "Caramel layer cake slice"), "Caramel layer cake"),
  g("latte-croissant", "Coffee & beverages", stage("latte-croissant", "Latte with a croissant"), "Latte & croissant"),
  g("beef", "Food & meals", photo("beef-fries-kachumbari-2", "Seared beef with fries and kachumbari"), "Beef, fries & kachumbari"),
  g("stew-rice", "Food & meals", photo("stew-rice-greens-2", "Beef stew with yellow rice and greens"), "Stew with golden rice"),
  g("passion", "Food & meals", photo("passion-cake-slice", "Passion fruit cake slice"), "Passion fruit cake"),
  g("chicken", "Food & meals", photo("quarter-chicken-2", "Glazed roast chicken with fries and kachumbari"), "Roast quarter chicken"),
  g("croissant-tea", "Coffee & beverages", photo("croissant-and-tea", "Croissant with a glass mug of milky tea"), "Tea & a croissant"),
  g("pancake-syrup", "Food & meals", photo("pancake-syrup", "Pancake with syrup"), "Pancake & syrup"),
  g("loaded", "Food & meals", photo("loaded-fries-2", "Loaded fries with chicken and sauces"), "Loaded chicken fries"),
  g("stirfry", "Food & meals", photo("beef-stirfry-rice-3", "Beef stir-fry with yellow rice"), "Beef stir-fry & pilau rice"),
  g("pastry", "Food & meals", photo("pastry-turnover-macro", "Flaky pastry layers"), "Flaky pastry"),
  g("mushroom", "Food & meals", photo("chicken-mushroom-2", "Chicken in creamy mushroom sauce"), "Creamy mushroom chicken"),
  g("spiced", "Food & meals", photo("spiced-chicken-rice-2", "Spiced chicken over tomato rice"), "Spiced chicken & rice"),
  g("stew", "Food & meals", photo("beef-stew-macro", "Beef stew close-up"), "Beef stew"),
  g("breakfast", "Food & meals", cutout("full-breakfast", "Full breakfast plate"), "Full breakfast"),
  g("crumbed", "Food & meals", photo("crumbed-chicken-2", "Crumbed chicken with fries and coleslaw"), "Crumbed chicken"),
  g("pizza-whole", "Food & meals", photo("pizza-wide", "Whole pizza on a wooden paddle"), "Pizza night"),
  g("puff", "Food & meals", photo("puff-pastry-2", "Puff pastry"), "Puff pastry"),
  g("ugali-wide", "Food & meals", photo("ugali-stew-wide-2", "Ugali and beef stew"), "Ugali & stew"),
];

export const galleryCategories: GalleryCategory[] = [
  "Food & meals", "Coffee & beverages", "Restaurant interior", "Restaurant exterior",
  "Staff & hospitality", "Events & celebrations", "Behind the scenes",
];

/** What each category is waiting for (shown while it has no photos). */
export const galleryWanted: Partial<Record<GalleryCategory, string>> = {
  "Restaurant interior": "Seating, the counter, the coffee bar and the view from the first floor.",
  "Restaurant exterior": "The entrance and signage at Astrol Petrol Station, Ngong Town.",
  "Staff & hospitality": "The Opal team at work, with their permission.",
  "Events & celebrations": "Birthdays, showers and gatherings hosted at Opal (with guests' permission).",
  "Behind the scenes": "The kitchen, baking and latte art in the making.",
};
