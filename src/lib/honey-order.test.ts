import { describe, expect, it } from "vitest";
import { honeyOrderHref, orderMessage } from "@/lib/honey-order";
import { HONEY_PRICES, describePrice, honeyPrice } from "@/lib/honey-prices";
import { CONTACT } from "@/lib/sites";
import { formatNaira } from "@/payload/fields/money";

/**
 * A customer taps one of these and sends it. If the size or the price in the
 * message disagrees with the row they tapped, the order starts with an
 * argument, so every size on the list is checked.
 */

const textOf = (href: string): string => new URL(href).searchParams.get("text") ?? "";

describe("honey order links", () => {
  it("writes the size and price of every row on the list", () => {
    for (const price of HONEY_PRICES) {
      const href = honeyOrderHref(price);
      expect(href.startsWith(`https://wa.me/${CONTACT.phoneE164}?text=`)).toBe(true);
      expect(textOf(href)).toContain(
        `Size: ${describePrice(price)}, at ${formatNaira(price.kobo)} (transport not included)`,
      );
    }
  });

  it("reads as a message someone would send", () => {
    expect(orderMessage(honeyPrice(5000, "big"))).toBe(
      "Hello. I would like to order honey.\nSize: 5 litres, big keg, at ₦40,000 (transport not included)\nHow many: 1\nTown: \nDelivery or collection: ",
    );
    expect(orderMessage(honeyPrice(1000))).toContain("Size: 1 litre, at ₦11,000 (");
  });

  it("never sends the same message for a big keg and a small one", () => {
    const messages = new Set(HONEY_PRICES.map(orderMessage));
    expect(messages.size).toBe(HONEY_PRICES.length);
  });

  it("greets neutrally, because not every customer is Muslim", () => {
    for (const price of [undefined, ...HONEY_PRICES]) {
      expect(orderMessage(price)).toMatch(/^Hello\./);
      expect(orderMessage(price)).not.toMatch(/salaam|salam/i);
    }
  });
});
