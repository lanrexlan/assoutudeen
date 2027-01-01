import type { Metadata } from "next";
import { ImpactReport, yearTotalKobo } from "@/components/site/impact-report";
import { CATEGORIES_2024 } from "@/lib/impact";
import { formatNaira } from "@/payload/fields/money";

export const metadata: Metadata = {
  title: "Impact 2024",
  description: `The 2024 annual report: ${formatNaira(yearTotalKobo(2024))} accounted for, reported by category.`,
};

/**
 * "Accounted for", not "raised" or "spent": the foundation's 2024 report gives
 * a total by category without saying which.
 */
export default function Impact2024Page() {
  return (
    <ImpactReport
      year={2024}
      standfirst="What 2024 came to and what it went on, by category and to the naira."
      totalTitle="Accounted for, to the naira"
      totalNote="The categories below add up to this figure exactly."
      categoriesTitle="Four categories, nobody named"
      categories={CATEGORIES_2024}
      highlights={[
        "Orphan support grew from three children to four, all four of them in secondary school.",
      ]}
    />
  );
}
