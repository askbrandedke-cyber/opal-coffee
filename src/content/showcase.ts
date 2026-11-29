/**
 * Home-page "Signature Drinks" showcase. Each slide sits on the exact backdrop
 * colour it was photographed on, so the photo blends seamlessly into the stage.
 * Names and prices match Opal's printed menu (content/menu.ts).
 */
import { media, stage, type Media } from "./media";

export type ShowcaseDrink = {
  id: string;
  menuId: string;
  index: string;
  kind: string;
  name: string;
  line: string;
  notes: string[];
  image: Media;
  stage: string; // exact photographed backdrop
  accent: string;
  aspect: "square" | "portrait";
};

export const showcase: ShowcaseDrink[] = [
  {
    id: "latte", menuId: "caffe-latte", index: "01", kind: "Hot · KES 300 single / 400 double", name: "Caffe Latte",
    line: "Silky steamed milk, a shot of espresso, and a heart on top.",
    notes: ["Tall glass", "Latte art", "Single or double"],
    image: stage("latte", "Caffe latte with heart latte art in a tall glass on an Opal Coffee saucer"),
    stage: "#8D6238", accent: "#F3D9B1", aspect: "square",
  },
  {
    id: "cappuccino", menuId: "cappuccino", index: "02", kind: "Hot · KES 250 single / 300 double", name: "Cappuccino",
    line: "Espresso under a deep, velvety cap of foam, poured to a rosetta.",
    notes: ["Rosetta art", "Velvet foam", "Single or double"],
    image: media("/images/menu/cappuccino-cutout.webp", "Cappuccino with rosetta latte art on a white saucer"),
    stage: "#F7941D", accent: "#FFF1DC", aspect: "portrait",
  },
  {
    id: "latte-croissant", menuId: "plain-croissant", index: "03", kind: "Latte KES 300 · Croissant KES 200", name: "Latte & Croissant",
    line: "The quiet-morning classic: a warm latte and a flaky, golden croissant.",
    notes: ["Coffee + pastry", "Morning favourite"],
    image: stage("latte-croissant", "Latte and croissant on an Opal Coffee plate"),
    stage: "#016C38", accent: "#F7C873", aspect: "square",
  },
  {
    id: "mojitos", menuId: "mojito", index: "04", kind: "Iced · Mojito · KES 350", name: "Mojitos",
    line: "Kiwi, strawberry, passion or blueberry, muddled with mint and lime over crushed ice.",
    notes: ["Four flavours", "Fresh mint", "Crushed ice"],
    image: stage("mojito-lineup", "Four Opal mojitos in red, green, blue and orange with mint and lime"),
    stage: "#006A37", accent: "#FF6B8B", aspect: "square",
  },
];
