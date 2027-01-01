import Link from "next/link";
import {
  Fuel,
  Gem,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  HeartPulse,
  LifeBuoy,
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
import { YEAR_TOTALS, totalOf, type ImpactCategory } from "@/lib/impact";
import { getSiteContext } from "@/lib/site-context";
import { cn } from "@/lib/utils";
import { formatNaira } from "@/payload/fields/money";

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
  crisis: LifeBuoy,
};

/** One year's published total, in kobo. */
export const yearTotalKobo = (year: number): number =>
  totalOf(YEAR_TOTALS.filter((y) => y.year === year));

/**
 * A year reported by category: the total, where it went, and the running
 * costs. The total comes from YEAR_TOTALS and tests hold the categories to it,
 * so a report page cannot disagree with the figure quoted everywhere else.
 */
export async function ImpactReport({
  year,
  standfirst,
  totalTitle,
  totalNote,
  categoriesTitle,
  categories,
  highlights,
  runningCosts,
}: {
  year: number;
  standfirst: string;
  totalTitle: string;
  totalNote: string;
  categoriesTitle: string;
  categories: ImpactCategory[];
  highlights?: string[];
  /** One sentence on overheads, for the years that broke them out. */
  runningCosts?: string;
}) {
  const { href } = await getSiteContext("foundation");
  const totalKobo = yearTotalKobo(year);
  /* Four cards read better as two pairs than as three and a straggler. */
  const inPairs = categories.length === 4;

  return (
    <>
      <PageHeader
        image="ourWork"
        eyebrow="Impact report"
        title={String(year)}
        standfirst={standfirst}
      />

      <Section band="top" bloom tone="ink" size="lg" ornament>
        <SectionHeading
          tone="dark"
          kicker={`January to December ${year}`}
          title={totalTitle}
          standfirst={totalNote}
        />
        <p className="reveal mt-8 text-center font-display text-4xl leading-none text-apricot sm:mt-12 sm:text-6xl">
          {formatNaira(totalKobo)}
        </p>
        <LanternRule tone="dark" className="mt-10" />
      </Section>

      <Section band="top" tone="chalk" size="lg" ornament>
        <SectionHeading
          kicker="Where it went"
          title={categoriesTitle}
          standfirst={
            runningCosts
              ? "This year is reported by category. Running costs are listed alongside everything else."
              : "This year is reported by category."
          }
        />
        <ul
          className={cn(
            "mx-auto mt-8 flex list-none flex-wrap justify-center gap-6 sm:mt-12",
            inPairs && "max-w-4xl",
          )}
        >
          {categories.map((category) => {
            const Icon = ICONS[category.key] ?? Gem;
            return (
              <li
                key={category.key}
                className={cn(
                  "w-full sm:w-[calc((100%-1.5rem)/2)]",
                  !inPairs && "lg:w-[calc((100%-3rem)/3)]",
                )}
              >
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
                      {((category.amountKobo / totalKobo) * 100).toFixed(1)}% of the
                      total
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
        {highlights?.length || runningCosts ? (
          <Prose className="mx-auto mb-10">
            {highlights?.length ? (
              <>
                <ProseHeading>Highlights</ProseHeading>
                <ul>
                  {highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </>
            ) : null}

            {runningCosts ? (
              <>
                <ProseHeading>What it cost to run</ProseHeading>
                <p>{runningCosts}</p>
              </>
            ) : null}
          </Prose>
        ) : null}

        <div className="flex flex-wrap justify-center gap-3">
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
