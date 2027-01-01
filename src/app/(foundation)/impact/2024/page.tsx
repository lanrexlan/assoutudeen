import type { Metadata } from "next";
import { ImpactReport, yearTotalKobo } from "@/components/site/impact-report";
import { CATEGORIES_2024 } from "@/lib/impact";
import { formatNaira } from "@/payload/fields/money";

export const metadata: Metadata = {
  title: "Impact 2024",
  description: `The 2024 annual report: ${formatNaira(yearTotalKobo(2024))} raised, reported by category.`,
};

/** The foundation confirmed that the 2024 total is what was raised. */
export default function Impact2024Page() {
  return (
    <ImpactReport
      year={2024}
      standfirst="What the foundation raised in 2024 and what it was for, by category and to the naira."
      totalTitle="Raised, and accounted for"
      totalNote="The categories below add up to this figure exactly."
      categoriesTitle="Four categories, nobody named"
      categories={CATEGORIES_2024}
      highlights={[
        "Orphan support grew from three children to four, all four of them in secondary school.",
      ]}
    />
  );
}
