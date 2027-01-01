import { MapPin, MessageCircle, Scale, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { honeyOrderHref } from "@/lib/honey-order";
import {
  KEG_LABELS,
  KEG_NOTE,
  SELLER_NOTE,
  TIER_LABELS,
  TRANSPORT_NOTE,
  describePrice,
  formatVolume,
  honeyPrice,
  sizesForTier,
  type HoneyPrice,
  type PriceTier,
} from "@/lib/honey-prices";
import { formatNaira } from "@/payload/fields/money";
import { cn } from "@/lib/utils";

/**
 * The published price list.
 *
 * A price list is the single thing a shop page cannot do without: a visitor who
 * has to ask what honey costs mostly does not ask.
 *
 * Every price carries its own order button, big and small kegs included. It
 * opens WhatsApp with the size, keg and price already written, so the customer
 * adds a town and sends.
 *
 * The keg and transport caveats are part of these components rather than
 * something each page remembers to add, so a price never appears without them.
 */

const TIER_ORDER: PriceTier[] = ["retail", "wholesale", "distributor"];

function OrderButton({ price, className }: { price: HoneyPrice; className?: string }) {
  return (
    <Button
      asChild
      variant="donate"
      size="sm"
      className={cn("shadow-none max-[359px]:[&_svg]:hidden", className)}
    >
      <a
        href={honeyOrderHref(price)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Order ${describePrice(price)} on WhatsApp`}
      >
        <MessageCircle aria-hidden="true" />
        Order
      </a>
    </Button>
  );
}

/** One size: a single row, or a big and a small keg under one size heading. */
function SizeRows({ prices }: { prices: HoneyPrice[] }) {
  return prices.map((price, index) => {
    const detail = price.keg ? KEG_LABELS[price.keg] : price.remark;
    const lastOfSize = index === prices.length - 1;

    return (
      <tr
        key={price.keg ?? "single"}
        className={cn(lastOfSize && "border-b border-chalk-dark")}
      >
        {index === 0 ? (
          <th
            scope={prices.length > 1 ? "rowgroup" : "row"}
            rowSpan={prices.length}
            className="py-3 pe-3 text-start font-display text-lg font-normal text-charcoal sm:pe-4"
          >
            {formatVolume(price.ml)}
          </th>
        ) : null}
        <td className="hidden py-3 pe-4 text-start text-sm text-charcoal-muted sm:table-cell">
          {detail}
        </td>
        <td className="py-3 pe-3 text-end font-semibold tabular-nums text-charcoal sm:pe-4">
          {formatNaira(price.kobo)}
          {/* On a phone the keg sits under the price, which leaves the width of
              a whole column for the button. */}
          {detail ? (
            <span className="block text-xs font-normal text-charcoal-muted sm:hidden">
              {detail}
            </span>
          ) : null}
        </td>
        <td className="py-2 text-end">
          <OrderButton price={price} />
        </td>
      </tr>
    );
  });
}

export function PriceList({ className }: { className?: string }) {
  return (
    <div data-order-page className={cn("space-y-8", className)}>
      {TIER_ORDER.map((tier) => {
        const { title, blurb } = TIER_LABELS[tier];
        return (
          <div key={tier} className="reveal">
            <h3 className="font-display text-xl text-charcoal">{title}</h3>
            <p className="mt-1 max-w-prose text-sm leading-relaxed text-charcoal-muted">
              {blurb}
            </p>

            {/* Narrow phones: the table scrolls rather than the page. */}
            <div className="mt-4 overflow-x-auto rounded-lg border border-chalk-dark bg-white px-4 sm:px-5">
              <table className="w-full border-collapse text-start">
                <caption className="sr-only">
                  {title} — honey prices by size and keg, excluding transport
                </caption>
                <thead>
                  <tr className="border-b border-chalk-dark">
                    <th
                      scope="col"
                      className="py-3 pe-4 text-start text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-muted"
                    >
                      Size
                    </th>
                    <th
                      scope="col"
                      className="hidden py-3 pe-4 text-start text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-muted sm:table-cell"
                    >
                      Type
                    </th>
                    <th
                      scope="col"
                      className="py-3 pe-3 text-end text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-muted sm:pe-4"
                    >
                      Price
                    </th>
                    <th scope="col" className="py-3">
                      <span className="sr-only">Order on WhatsApp</span>
                    </th>
                  </tr>
                </thead>
                {sizesForTier(tier).map((prices) => (
                  <tbody key={prices[0].ml} className="last:[&>tr:last-child]:border-0">
                    <SizeRows prices={prices} />
                  </tbody>
                ))}
              </table>
            </div>
          </div>
        );
      })}

      <ul className="max-w-prose list-none space-y-3 rounded-lg border border-apricot-dark bg-apricot/15 p-4 text-sm leading-relaxed text-charcoal">
        {[
          { icon: Scale, text: KEG_NOTE },
          { icon: Truck, text: TRANSPORT_NOTE },
          { icon: MapPin, text: SELLER_NOTE },
        ].map(({ icon: Icon, text }) => (
          <li key={text} className="flex gap-3">
            <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The three headline sizes, for pages that want a taste rather than the table. */
export function PriceHighlights({ className }: { className?: string }) {
  const headline = [
    honeyPrice(1000),
    honeyPrice(5000, "big"),
    honeyPrice(5000, "small"),
  ];

  /* Rows on a phone, cards from the small breakpoint up. Stacked cards spent
     most of a 390px screen on three numbers; side by side they read at a
     glance, but there is no width for that until the layout turns. */
  return (
    <div className={className}>
      <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
        {headline.map((price) => (
          <li
            key={describePrice(price)}
            className="reveal flex items-center justify-between gap-3 rounded-lg border border-chalk-dark bg-white px-4 py-4 sm:block sm:px-5 sm:py-5 sm:text-center"
          >
            <p className="whitespace-nowrap font-display text-lg text-charcoal">
              {formatVolume(price.ml)}
            </p>
            <p className="ms-auto text-end sm:mt-2 sm:text-center">
              {/* apricot-dark, not the honey site's plain apricot --site-primary:
                  #E0A06A on white is about 2:1, which fails even the large-text
                  rule (CLAUDE.md). A price is the one number on the page that
                  everyone has to be able to read. */}
              <span className="block font-display text-xl font-semibold tabular-nums text-apricot-dark sm:text-2xl">
                {formatNaira(price.kobo)}
              </span>
              <span className="block text-xs tabular-nums text-charcoal-muted sm:mt-1 sm:text-sm">
                {price.keg ? KEG_LABELS[price.keg] : price.remark}
              </span>
            </p>
            <OrderButton price={price} className="shrink-0 sm:mt-4" />
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-charcoal-muted">
        {KEG_NOTE} {TRANSPORT_NOTE}
      </p>
    </div>
  );
}
