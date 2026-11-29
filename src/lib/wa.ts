/**
 * Prefilled WhatsApp messages. Every message is a REQUEST: the Opal team
 * confirms availability, totals and delivery/collection before anything is final.
 */
import { formatPrice, type MenuItem } from "@/content/menu";
import { whatsappUrl } from "@/content/site";

const CONFIRM = "Please confirm availability and delivery or collection options.";

export const waGeneral = () => whatsappUrl("Hello Opal Coffee, I have a question.");
export const waOrder = () => whatsappUrl(`Hello Opal Coffee, I would like to place an order.\n\n${CONFIRM}`);

/** One menu item, in the format Opal management asked for. */
export function waItem(item: MenuItem, variant?: string, qty = 1) {
  const v = item.variants?.find((x) => x.label === variant) ?? item.variants?.[0];
  const unit = v?.price ?? item.price;
  return whatsappUrl(
    [
      "Hello Opal Coffee, I would like to place an order.",
      "",
      `Item: ${item.name}${v ? ` (${v.label})` : ""}`,
      `Quantity: ${qty}`,
      `Price: ${formatPrice(unit)}${qty > 1 ? ` each (${formatPrice(unit * qty)} total)` : ""}`,
      "",
      CONFIRM,
    ].join("\n"),
  );
}

export function waOffer(title: string) {
  return whatsappUrl(`Hello Opal Coffee, I'm interested in your offer: "${title}".\n\nIs it available today?`);
}

export function waEvent(type?: string) {
  return whatsappUrl(
    `Hello Opal Coffee, I'd like to plan ${type ? `a ${type.toLowerCase()}` : "an event"} at Opal.\n\nDate:\nNumber of guests:\n\nPlease share the options available.`,
  );
}

export function waCatering() {
  return whatsappUrl("Hello Opal Coffee, I'd like to enquire about outside catering.\n\nEvent type:\nDate:\nLocation:\nNumber of guests:");
}
