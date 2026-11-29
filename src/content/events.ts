/**
 * Events & outside catering content. Photos are Opal's own food photography
 * (no stock images). Replace them with real event photos from Opal when
 * available: drop the files in /public/images/events and update `image`.
 */
import { media, photo, stage, type Media } from "./media";

export type EventType = { id: string; title: string; text: string; image: Media };

const m = (name: string, alt: string) => media(`/images/menu/${name}.webp`, alt);

export const eventTypes: EventType[] = [
  { id: "birthday", title: "Birthday celebrations", text: "Cake, coffee and a table for everyone. Tell us the numbers and we'll set it up.", image: photo("black-forest-cake-detail", "Black forest cake with cherries and chocolate curls from Opal's kitchen") },
  { id: "baby-shower", title: "Baby showers", text: "A relaxed, pretty space for the guests of honour, with sweet bites and drinks.", image: photo("caramel-layer-cake", "Slice of caramel layer cake on an Opal plate") },
  { id: "bridal-shower", title: "Bridal showers", text: "Mocktails, cakes and good company, ahead of the big day.", image: stage("mojito-lineup", "Four Opal mojitos in red, green, blue and orange") },
  { id: "corporate", title: "Corporate meetings", text: "Coffee, breakfast and lunch for your team, client or board meeting.", image: stage("latte-croissant", "Latte with a croissant on an Opal plate") },
  { id: "private", title: "Small private gatherings", text: "Catch-ups, reunions and get-togethers with food made to share.", image: m("platter-3", "Opal family platter with chicken, sausage, rice, chapati and fruit") },
  { id: "group-dining", title: "Group dining", text: "Family platters, pizza and wings for tables of friends and family.", image: photo("pizza-wide", "Whole pizza on a wooden paddle at Opal") },
  { id: "anniversary", title: "Anniversary celebrations", text: "Mark the date with a meal, dessert and a quiet table for two or more.", image: photo("passion-cake-slice", "Slice of passion fruit cake from Opal") },
];

export const cateringFor = ["Corporate functions", "Office meetings", "Private parties", "Family celebrations", "Small and large gatherings"];

export const cateringImage = m("platter-cutout", "Opal sharing platter with beef, pilau, chapati, wings and fruit");
