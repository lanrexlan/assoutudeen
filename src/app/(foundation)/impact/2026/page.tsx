import type { Metadata } from "next";
import { ImpactReport, yearTotalKobo } from "@/components/site/impact-report";
import { CATEGORIES_2026, OVERHEADS } from "@/lib/impact";
import { formatNaira } from "@/payload/fields/money";

export const metadata: Metadata = {
  title: "Impact 2026",
  description: `The 2026 annual report: ${formatNaira(yearTotalKobo(2026))} spent, reported by category, overheads included.`,
};

/** Each of these is borne out by the twelve monthly reports. */
const HIGHLIGHTS = [
  "The orphans in our care were fed in every month of the year, and their school and madrasah fees were paid.",
  "Medical support was given in every month of the year.",
  "The September empowerment programme handed over tiling and sewing machines.",
  "Revert sisters were supported with hijab funds.",
];

export default function Impact2026Page() {
  const overheads = OVERHEADS[2026];

  return (
    <ImpactReport
      year={2026}
      standfirst="What the foundation spent in 2026 and what it went on, by category and to the naira."
      totalTitle="Spent, and accounted for"
      totalNote="Compiled from the twelve monthly expenditure reports. The categories below add up to this figure exactly."
      categoriesTitle="Nine categories, nobody named"
      categories={CATEGORIES_2026}
      highlights={HIGHLIGHTS}
      runningCosts={
        overheads
          ? `${formatNaira(overheads.operationalKobo)} went on transport, data, fuel and other running costs, and ${formatNaira(overheads.gadgetsKobo)} on speakers. Both are included in the total above.`
          : undefined
      }
    />
  );
}
