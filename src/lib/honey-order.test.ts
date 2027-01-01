import { describe, expect, it } from "vitest";
import { honeyOrderHref, orderMessage } from "@/lib/honey-order";
import { HONEY_PRICES, formatLitres } from "@/lib/honey-prices";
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
        `Size: ${formatLitres(price.litres)} at ${formatNaira(price.kobo)} (transport not included)`,
      );
    }
  });

  it("reads as a message someone would send", () => {
    const five = HONEY_PRICES.find((p) => p.litres === 5);
    expect(orderMessage(five)).toBe(
      "Hello. I would like to order honey.\nSize: 5 litres at ₦40,000 (transport not included)\nHow many: 1\nTown: \nDelivery or collection: ",
    );
  });

  it("greets neutrally, because not every customer is Muslim", () => {
    for (const price of [undefined, ...HONEY_PRICES]) {
      expect(orderMessage(price)).toMatch(/^Hello\./);
      expect(orderMessage(price)).not.toMatch(/salaam|salam/i);
    }
  });
});
