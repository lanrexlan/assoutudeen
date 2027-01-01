import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Medallion } from "@/components/ui/ornament";
import { PageHeader, Prose, ProseHeading } from "@/components/ui/prose";
import { Section } from "@/components/ui/section";
import { PriceHighlights } from "@/components/site/price-list";
import { honeyOrderHref } from "@/lib/honey-order";
import { TRANSPORT_NOTE } from "@/lib/honey-prices";
import { getSiteContext } from "@/lib/site-context";

export const metadata: Metadata = {
  title: "Basket",
  description:
    "Orders for Assoutudeen honey are taken on WhatsApp until card checkout is live. Pick a size and the message is written for you.",
};

/**
 * The basket, before there is a basket.
 *
 * The header carries a basket icon because the shop will have one. Until
 * Paystack is wired up with a verified webhook, this page says so plainly and
 * hands the visitor the route that does work, rather than showing an empty
 * basket that can never fill.
 */
export default async function CartPage() {
  const { href } = await getSiteContext("honey");

  return (
    <>
      <PageHeader
        image="honeyHome"
        eyebrow="Basket"
        title="Orders go through WhatsApp"
        standfirst="Card checkout is not live yet. Rather than show you a basket that cannot take your money, here is the route that works — and it is faster anyway."
      />

      <Section band="top" tone="chalk" size="lg">
        <div data-order-page className="mx-auto max-w-2xl">
          <h2 className="text-center font-display text-2xl text-charcoal">
            Pick a size
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-center text-charcoal-muted">
            Tap Order and WhatsApp opens with the size and price written in. Add
            your town and send it.
          </p>
          <PriceHighlights className="mt-6" />
          <p className="mx-auto mt-4 max-w-lg text-center text-sm text-charcoal-muted">
            {TRANSPORT_NOTE}
          </p>
          <div className="mt-6 text-center">
            <Button asChild variant="secondary">
              <Link href={href("/shop")}>See all twelve sizes</Link>
            </Button>
          </div>

          <div className="seal mt-12 bg-chalk-dark p-px shadow-sm">
            <div className="seal bg-white p-8 text-center">
              <Medallion className="mx-auto">
                <ShoppingBag aria-hidden="true" className="size-6" />
              </Medallion>
              <p className="mt-5 font-display text-2xl text-charcoal">
                Something else? Tell us three things
              </p>
              <ul className="mx-auto mt-5 max-w-sm space-y-2 text-start text-charcoal-muted">
                <li>How many litres you want, in whichever sizes.</li>
                <li>Your town.</li>
                <li>Whether you are collecting in Ede or want it delivered.</li>
              </ul>
              <p className="mt-5 text-sm text-charcoal-muted">
                Honey prices are published on the shop page. We add the transport
                fare for your town and send you the total in writing, before
                anything is paid.
              </p>
              <Button asChild variant="donate" size="lg" className="mt-7">
                <a href={honeyOrderHref()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" />
                  Order on WhatsApp
                </a>
              </Button>
            </div>
          </div>

          <Prose className="mx-auto mt-12">
            <ProseHeading>Why not just build the basket now?</ProseHeading>
            <p>
              Because a basket is the easy half. The hard half is making sure an order
              is only ever marked paid when the bank has actually confirmed the payment
              — through a signed webhook, verified on the server, handled so that a
              repeated message cannot count twice. Until that is finished and tested,
              taking card details would be taking a risk with your money, not ours.
            </p>
            <p>
              Transfers are confirmed by a person in the meantime, which is slower and
              entirely reliable.
            </p>
          </Prose>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild variant="secondary">
              <Link href={href("/contact")}>Ask about wholesale</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
