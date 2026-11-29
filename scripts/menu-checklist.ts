/**
 * Generates docs/MENU-PRICE-CHECKLIST.md from src/content/menu.ts so management
 * can tick off every item and price.  Run:  npm run checklist
 */
import { writeFileSync } from "node:fs";
import { formatPrice, menu, sections, signatureIds } from "../src/content/menu";

const out: string[] = [
  "# Opal Coffee: menu & price verification checklist",
  "",
  `Generated from \`src/content/menu.ts\` (${menu.length} items in ${sections.length} chapters). Prices were transcribed from Opal's printed menu (Menu_2.pdf).`,
  "",
  "**How to use:** tick each line once a manager has confirmed the name, description and price are current. Write any correction next to the line and send it to your web developer. Nothing on the website changes until `src/content/menu.ts` is edited.",
  "",
  "Signed off by: ______________________   Date: ____________",
  "",
];
for (const s of sections) {
  out.push(`## ${s.label}`, "");
  if (s.note) out.push(`> ${s.note}`, "");
  for (const g of s.groups) {
    out.push(`**${g.title}**${g.note ? ` (${g.note})` : ""}`, "");
    for (const it of g.items) {
      const price = it.variants ? it.variants.map((v) => `${v.label} ${formatPrice(v.price)}`).join(" / ") : formatPrice(it.price);
      const flags = [it.photo ? "photo" : "no photo", ...(it.tags ?? []), ...(signatureIds.includes(it.id) ? ["SIGNATURE"] : [])].join(", ");
      out.push(`- [ ] **${it.name}**: ${price}${it.description ? `. ${it.description}` : ""} _(${flags})_`);
    }
    out.push("");
  }
}
out.push("## Dietary labels", "", "- [ ] Confirm every item marked **veg** is vegetarian, and every item marked **spicy** is spicy.", "");
out.push("## Signature dishes", "", `Currently: ${signatureIds.join(", ")}. These come from the \"Signature\" headings on the printed menu. Confirm, or list the dishes management wants featured.`, "");
writeFileSync("docs/MENU-PRICE-CHECKLIST.md", out.join("\n"));
console.log(`Wrote docs/MENU-PRICE-CHECKLIST.md (${menu.length} items)`);
