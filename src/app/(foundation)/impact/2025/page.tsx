import type { Metadata } from "next";
import { ImpactReport, yearTotalKobo } from "@/components/site/impact-report";
import { CATEGORIES_2025, OVERHEADS } from "@/lib/impact";
import { formatNaira } from "@/payload/fields/money";

export const metadata: Metadata = {
  title: "Impact 2025",
  description: `The 2025 annual report: ${formatNaira(yearTotalKobo(2025))} spent, reported by category, overheads included.`,
};

/** Figures from the foundation's own 2025 report, which is a report of spending. */
export default function Impact2025Page() {
  const overheads = OVERHEADS[2025];

  return (
    <ImpactReport
      year={2025}
      standfirst="What the foundation spent in 2025 and what it went on, by category and to the naira."
      totalTitle="Spent, and accounted for"
      totalNote="The categories below add up to this figure exactly."
      categoriesTitle="Seven categories, nobody named"
      categories={CATEGORIES_2025}
      runningCosts={
        overheads
          ? `${formatNaira(overheads.operationalKobo)} went on transport, fuel and event logistics, and ${formatNaira(overheads.gadgetsKobo)} on microphones and phones. Both are included in the total above.`
          : undefined
      }
    />
  );
}
