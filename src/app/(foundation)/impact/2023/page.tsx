import type { Metadata } from "next";
import Link from "next/link";
import { yearTotalKobo } from "@/components/site/impact-report";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { PageHeader, Prose, ProseHeading } from "@/components/ui/prose";
import { Section } from "@/components/ui/section";
import { CASES_2023, SURPLUS_2023 } from "@/lib/impact";
import { getSiteContext } from "@/lib/site-context";
import { formatNaira } from "@/payload/fields/money";

const TOTAL_KOBO = yearTotalKobo(2023);
const sum = (items: { amountKobo: number }[]): number =>
  items.reduce((total, item) => total + item.amountKobo, 0);
const CASES_KOBO = sum(CASES_2023);
const SURPLUS_KOBO = sum(SURPLUS_2023);

export const metadata: Metadata = {
  title: "Impact 2023",
  description: `The 2023 annual report: ${formatNaira(TOTAL_KOBO)} raised, itemised to the naira with nobody named.`,
};

/**
 * The 2023 report, kept as the record of the earlier public-appeals model.
 *
 * Nobody is named. The original report named two patients alongside their
 * diagnoses; the foundation had those names removed, and they must not come
 * back here without separate written consent (CLAUDE.md, NDPA 2023).
 */
export default async function Impact2023Page() {
  const { href } = await getSiteContext("foundation");

  return (
    <>
      <PageHeader
        image="ourWork"
        eyebrow="Impact report"
        title="2023"
        standfirst={`${formatNaira(TOTAL_KOBO)} raised in the year of public appeals, and what each part of it was for.`}
      />

      <Section>
        <Prose>
          <ProseHeading>A note on the model</ProseHeading>
          <p>
            2023 ran on the earlier model: a public appeal for each case,
            followed by a full public accounting. The foundation has since moved
            to the <Link href={href("/empowerment")}>Monthly Empowerment Fund</Link>.
            The people helped that year are described here by their need, not by
            name. The page is kept because it is part of the record, including
            the appeal that closed well short of its target.
          </p>
        </Prose>

        <h2 className="mt-12 font-display text-2xl">The four appeals</h2>
        <ul className="mt-4 grid list-none gap-4 md:grid-cols-2">
          {CASES_2023.map((item) => (
            <li key={item.label}>
              <Card className="h-full">
                <CardTitle>{item.label}</CardTitle>
                <CardDescription className="mt-2">{item.need}</CardDescription>
                <p className="mt-3 text-sm">
                  <strong>{formatNaira(item.amountKobo)}</strong>
                  <span className="text-charcoal-muted">
                    {item.targetKobo
                      ? ` raised of a ${formatNaira(item.targetKobo)} target`
                      : " raised"}
                  </span>
                </p>
              </Card>
            </li>
          ))}
        </ul>

        <h2 className="mt-12 font-display text-2xl">
          Assistances from surplus funds
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-charcoal-muted">
          The remaining {formatNaira(SURPLUS_KOBO)} went to six smaller
          assistances:
        </p>
        <ul className="mt-4 grid list-none gap-2 sm:grid-cols-2">
          {SURPLUS_2023.map((item) => (
            <li
              key={item.label}
              className="flex items-center justify-between gap-4 rounded-md bg-chalk px-4 py-3 text-sm"
            >
              <span className="text-charcoal">{item.label}</span>
              <span className="font-semibold text-charcoal">
                {formatNaira(item.amountKobo)}
              </span>
            </li>
          ))}
        </ul>

        <Prose className="mt-12">
          <ProseHeading>It reconciles</ProseHeading>
          <p>
            The four appeals total {formatNaira(CASES_KOBO)}. With the{" "}
            {formatNaira(SURPLUS_KOBO)} of surplus assistances that is exactly{" "}
            {formatNaira(TOTAL_KOBO)}, the published figure, to the naira. Bank
            statements are available on request.
          </p>
        </Prose>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="primary" size="lg">
            <Link href={href("/empowerment/join")}>Join the monthly fund</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href={href("/impact")}>All reports</Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
