import { MessageCircle, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { honeyOrderHref } from "@/lib/honey-order";
import {
  HONEY_PRICES,
  TIER_LABELS,
  TRANSPORT_NOTE,
  formatLitres,
  perLitreKobo,
  pricesForTier,
  type HoneyPrice,
  type PriceTier,
} from "@/lib/honey-prices";
import { formatNaira } from "@/payload/fields/money";
import { cn } from "@/lib/utils";

/**
 * The published price list.
 *
 * A price list is the single thing a shop page cannot do without: a visitor who
 * has to ask what honey costs mostly does not ask. The per-litre column is
 * shown alongside because it is the argument for buying more — ₦10,000 for one
 * litre against ₦8,000 a litre from ten up is a case the table makes on its
 * own, without a word of sales copy.
 *
 * Each size carries its own order button. It opens WhatsApp with the size and
 * price already written, so the customer adds a town and sends.
 *
 * The transport caveat is part of the component rather than something each page
 * remembers to add, so a price can never appear anywhere without it.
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
        aria-label={`Order ${formatLitres(price.litres)} on WhatsApp`}
      >
        <MessageCircle aria-hidden="true" />
        Order
      </a>
    </Button>
  );
}

function Row({ price }: { price: HoneyPrice }) {
  const unit = formatNaira(perLitreKobo(price));

  return (
    <tr className="border-b border-chalk-dark last:border-0">
      <th
        scope="row"
        className="py-3 pe-3 text-start font-display text-lg font-normal text-charcoal sm:pe-4"
      >
        {formatLitres(price.litres)}
      </th>
      <td className="py-3 pe-3 text-end font-semibold tabular-nums text-charcoal sm:pe-4">
        {formatNaira(price.kobo)}
        {/* On a phone the rate sits under the price, which leaves the width of
            a whole column for the button. */}
        <span className="block text-xs font-normal text-charcoal-muted sm:hidden">
          {unit} a litre
        </span>
      </td>
      <td className="hidden py-3 pe-4 text-end text-sm tabular-nums text-charcoal-muted sm:table-cell">
        {unit}
        <span className="text-charcoal-faint">/L</span>
      </td>
      <td className="py-2 text-end">
        <OrderButton price={price} />
      </td>
    </tr>
  );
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
                  {title} — honey prices by volume, excluding transport
                </caption>
                <thead>
                  <tr className="border-b border-chalk-dark">
                    <th
                      scope="col"
                      className="py-3 pe-4 text-start text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-muted"
                    >
                      Volume
                    </th>
                    <th
                      scope="col"
                      className="py-3 pe-4 text-end text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-muted"
                    >
                      Price
                    </th>
                    <th
                      scope="col"
                      className="hidden py-3 pe-4 text-end text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-muted sm:table-cell"
                    >
                      Per litre
                    </th>
                    <th scope="col" className="py-3">
                      <span className="sr-only">Order on WhatsApp</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pricesForTier(tier).map((price) => (
                    <Row key={price.litres} price={price} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}

      <p className="flex max-w-prose gap-3 rounded-lg border border-apricot-dark bg-apricot/15 p-4 text-sm leading-relaxed text-charcoal">
        <Truck aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
        <span>{TRANSPORT_NOTE}</span>
      </p>
    </div>
  );
}

/** The three headline sizes, for pages that want a taste rather than the table. */
export function PriceHighlights({ className }: { className?: string }) {
  const headline = HONEY_PRICES.filter((price) =>
    [1, 5, 25].includes(price.litres),
  );

  /* Rows on a phone, cards from the small breakpoint up. Stacked cards spent
     most of a 390px screen on three numbers; side by side they read at a
     glance, but there is no width for that until the layout turns. */
  return (
    <ul className={cn("grid gap-3 sm:grid-cols-3 sm:gap-4", className)}>
      {headline.map((price) => (
        <li
          key={price.litres}
          className="reveal flex items-center justify-between gap-3 rounded-lg border border-chalk-dark bg-white px-4 py-4 sm:block sm:px-5 sm:py-5 sm:text-center"
        >
          <p className="whitespace-nowrap font-display text-lg text-charcoal">
            {formatLitres(price.litres)}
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
              {formatNaira(perLitreKobo(price))} a litre
            </span>
          </p>
          <OrderButton price={price} className="shrink-0 sm:mt-4" />
        </li>
      ))}
    </ul>
  );
}
