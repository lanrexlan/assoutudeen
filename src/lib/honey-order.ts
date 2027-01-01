import { formatLitres, type HoneyPrice } from "@/lib/honey-prices";
import { CONTACT, siteConfig } from "@/lib/sites";
import { formatNaira } from "@/payload/fields/money";

/**
 * WhatsApp order links for the honey shop.
 *
 * Orders are taken on WhatsApp, so the useful thing a "buy" button can do is
 * write the message. The size and its price come from the published list, and
 * the message says transport is extra, so neither side starts from a figure
 * the other has not seen. The greeting is neutral, like the rest of this site.
 */
export function orderMessage(price?: HoneyPrice): string {
  if (!price) return siteConfig.honey.whatsappMessage;

  return [
    "Hello. I would like to order honey.",
    `Size: ${formatLitres(price.litres)} at ${formatNaira(price.kobo)} (transport not included)`,
    "How many: 1",
    "Town: ",
    "Delivery or collection: ",
  ].join("\n");
}

/** The link itself. With no price it opens the general order message. */
export const honeyOrderHref = (price?: HoneyPrice): string =>
  `https://wa.me/${CONTACT.phoneE164}?text=${encodeURIComponent(orderMessage(price))}`;
