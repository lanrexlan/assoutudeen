import type { Metadata } from "next";
import Link from "next/link";
import {
  Fuel,
  Gem,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  HeartPulse,
  Megaphone,
  Speaker,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { LanternRule } from "@/components/ui/flourish";
import { Medallion } from "@/components/ui/ornament";
import { PageHeader, Prose, ProseHeading } from "@/components/ui/prose";
import { Section, SectionHeading } from "@/components/ui/section";
import { CATEGORIES_2026, OVERHEADS, YEAR_TOTALS, totalOf } from "@/lib/impact";
import { getSiteContext } from "@/lib/site-context";
import { formatNaira } from "@/payload/fields/money";

const TOTAL_KOBO = totalOf(YEAR_TOTALS.filter((y) => y.year === 2026));

export const metadata: Metadata = {
  title: "Impact 2026",
  description: `The 2026 annual report: ${formatNaira(TOTAL_KOBO)} spent, reported by category, overheads included.`,
};

const ICONS: Record<string, LucideIcon> = {
  "public-health": Stethoscope,
  medical: HeartPulse,
  orphans: HandHeart,
  operations: Fuel,
  outreach: Megaphone,
  empowerment: Gem,
  equipment: Speaker,
  lectures: GraduationCap,
  reverts: HeartHandshake,
};

/** Each of these is borne out by the twelve monthly reports. */
const HIGHLIGHTS = [
  "The orphans in our care were fed in every month of the year, and their school and madrasah fees were paid.",
  "Medical support was given in every month of the year.",
  "The September empowerment programme handed over tiling and sewing machines.",
  "Revert sisters were supported with hijab funds.",
];

const share = (kobo: number): string =>
  `${((kobo / TOTAL_KOBO) * 100).toFixed(1)}% of the total`;

export default async function Impact2026Page() {
  const { href } = await getSiteContext("foundation");
  const overheads = OVERHEADS[2026];

  return (
    <>
      <PageHeader
        image="ourWork"
        eyebrow="Impact report"
        title="2026"
        standfirst="What the foundation spent in 2026 and what it went on, by category and to the naira."
      />

      <Section band="top" bloom tone="ink" size="lg" ornament>
        <SectionHeading
          tone="dark"
          kicker="January to December 2026"
          title="Spent, and accounted for"
          standfirst="Compiled from the twelve monthly expenditure reports. The categories below add up to this figure exactly."
        />
        <p className="reveal mt-8 text-center font-display text-4xl leading-none text-apricot sm:mt-12 sm:text-6xl">
          {formatNaira(TOTAL_KOBO)}
        </p>
        <LanternRule tone="dark" className="mt-10" />
      </Section>

      <Section band="top" tone="chalk" size="lg" ornament>
        <SectionHeading
          kicker="Where it went"
          title="Nine categories, nobody named"
          standfirst="This year is reported by category. Running costs are listed alongside everything else."
        />
        <ul className="mt-8 grid list-none gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES_2026.map((category) => {
            const Icon = ICONS[category.key] ?? Gem;
            return (
              <li key={category.key}>
                <Card variant="seal" className="feature-card reveal h-full items-center">
                  <Medallion className="mx-auto">
                    <Icon aria-hidden="true" className="size-6" />
                  </Medallion>
                  <CardTitle>{category.title}</CardTitle>
                  <p>
                    <span className="block font-display text-2xl text-primary-ink">
                      {formatNaira(category.amountKobo)}
                    </span>
                    <span className="block text-xs text-charcoal-muted">
                      {share(category.amountKobo)}
                    </span>
                  </p>
                  <CardDescription>{category.detail}</CardDescription>
                </Card>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section band="top" tone="white" size="lg">
        <Prose className="mx-auto">
          <ProseHeading>Highlights</ProseHeading>
          <ul>
            {HIGHLIGHTS.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>

          {overheads ? (
            <>
              <ProseHeading>What it cost to run</ProseHeading>
              <p>
                {formatNaira(overheads.operationalKobo)} went on transport, data, fuel
                and other running costs, and {formatNaira(overheads.gadgetsKobo)} on
                speakers. Both are included in the total above.
              </p>
            </>
          ) : null}
        </Prose>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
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
