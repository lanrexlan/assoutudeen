/**
 * Verified annual totals, in kobo.
 *
 * These are the published figures from APMF's own annual reports. Read them as
 * "accounted for", not as "raised": the 2025 and 2026 reports are totals of
 * recorded expenditure, while 2023 is what the public appeals brought in. Copy
 * that spans several years has to be true of all of them. The headline
 * total is derived by adding them up rather than written down separately —
 * a hand-typed total is a figure that can silently disagree with its own
 * breakdown, which is exactly the failure a transparency page cannot afford.
 * A test asserts the reconciliation.
 *
 * Do not add a year here until there is a report to back it.
 */

export type YearTotal = {
  year: number;
  totalKobo: number;
  /** True where a full report page exists at /impact/<year>. */
  hasReportPage: boolean;
};

export const YEAR_TOTALS: YearTotal[] = [
  { year: 2019, totalKobo: 56_091_828, hasReportPage: false },
  { year: 2020, totalKobo: 164_075_503, hasReportPage: false },
  { year: 2021, totalKobo: 217_640_098, hasReportPage: false },
  { year: 2022, totalKobo: 261_284_500, hasReportPage: false },
  { year: 2023, totalKobo: 532_350_000, hasReportPage: true },
  { year: 2024, totalKobo: 383_850_000, hasReportPage: true },
  { year: 2025, totalKobo: 548_252_000, hasReportPage: true },
  { year: 2026, totalKobo: 1_439_033_000, hasReportPage: true },
];

export const totalOf = (years: YearTotal[]): number =>
  years.reduce((sum, year) => sum + year.totalKobo, 0);

/** Every year on record, added up. Never type this figure by hand. */
export const VERIFIED_TOTAL_KOBO = totalOf(YEAR_TOTALS);

export const FIRST_YEAR = YEAR_TOTALS[0].year;
export const LAST_YEAR = YEAR_TOTALS[YEAR_TOTALS.length - 1].year;
export const YEARS_COVERED = YEAR_TOTALS.length;

/** "2019 and 2026", for the sentence that follows the total. */
export const YEAR_RANGE = `${FIRST_YEAR} and ${LAST_YEAR}`;

export type ImpactCategory = {
  key: string;
  title: string;
  amountKobo: number;
  detail: string;
};

const naira = (amount: number): number => amount * 100;

/** One person or family helped. Described by need: never a name or a hospital. */
export type ImpactCase = {
  label: string;
  need: string;
  amountKobo: number;
  /** The appeal's target, where it had one. */
  targetKobo?: number;
};

/**
 * 2023, case by case, from the year of public appeals.
 *
 * In kobo like everything else here. These figures used to sit in the page as
 * whole naira and were passed to a formatter that expects kobo, so the page
 * showed every amount a hundred times too small. Tests now hold them to the
 * annual total.
 */
export const CASES_2023: ImpactCase[] = [
  {
    label: "A patient with a brain injury",
    need: "Cerebral angiography",
    amountKobo: naira(1_690_000),
    targetKobo: naira(2_000_000),
  },
  {
    label: "A divorcee with 8 children",
    need: "Empowerment towards financial stability",
    amountKobo: naira(340_000),
    targetKobo: naira(500_000),
  },
  {
    label: "A revert sister",
    need: "Treatment for malaria, ruqyah, shelter and clothing",
    amountKobo: naira(90_000),
  },
  {
    label: "A kidney patient",
    need: "Kidney transplant",
    amountKobo: naira(3_035_000),
    targetKobo: naira(22_000_000),
  },
];

/** Smaller assistances paid from what was left when the 2023 appeals closed. */
export const SURPLUS_2023: { label: string; amountKobo: number }[] = [
  { label: "A vulnerable sister", amountKobo: naira(20_000) },
  { label: "A revert sister", amountKobo: naira(40_000) },
  { label: "A child's leg surgery", amountKobo: naira(20_000) },
  { label: "A caesarean delivery", amountKobo: naira(15_000) },
  { label: "A brother's debts", amountKobo: naira(23_500) },
  { label: "A struggling brother", amountKobo: naira(50_000) },
];

/** 2024 by category, from the foundation's own report (docs/11). */
export const CATEGORIES_2024: ImpactCategory[] = [
  {
    key: "outreach",
    title: "Public dawah outreach",
    amountKobo: naira(1_488_050),
    detail: "Monthly empowerment programmes, August to December.",
  },
  {
    key: "orphans",
    title: "Orphan support and education",
    amountKobo: naira(1_116_950),
    detail:
      "₦80,000 a month for feeding, books and welfare, and ₦156,950 in school fees. Four children in secondary school.",
  },
  {
    key: "medical",
    title: "Emergency medical assistance",
    amountKobo: naira(786_100),
    detail: "Hospital bills, a caesarean delivery and urgent health crises.",
  },
  {
    key: "crisis",
    title: "Emergency crisis support",
    amountKobo: naira(447_400),
    detail: "Debt relief, and support for vulnerable members and a revert sister.",
  },
];

/** 2025 by category, from the foundation's own report (docs/11). */
export const CATEGORIES_2025: ImpactCategory[] = [
  {
    key: "empowerment",
    title: "Empowerment and equipment",
    amountKobo: naira(1_795_100),
    detail: "A grinding machine, a sewing machine, start-up equipment and training.",
  },
  {
    key: "orphans",
    title: "Orphan support and education",
    amountKobo: naira(1_630_300),
    detail: "Feeding, school and madrasah fees, and welfare.",
  },
  {
    key: "medical",
    title: "Medical assistance and relief",
    amountKobo: naira(954_000),
    detail: "Emergency hospital bills and accident relief.",
  },
  {
    key: "operations",
    title: "Operations and logistics",
    amountKobo: naira(410_820),
    detail: "Transport, fuel and event logistics.",
  },
  {
    key: "outreach",
    title: "Public outreach",
    amountKobo: naira(322_300),
    detail: "Ramadan iftar, tents and community outreach.",
  },
  {
    key: "equipment",
    title: "Gadgets and infrastructure",
    amountKobo: naira(275_000),
    detail: "Microphones and phones.",
  },
  {
    key: "lectures",
    title: "Lectures and training",
    amountKobo: naira(95_000),
    detail: "Guest lecturers for the fiqh classes and the empowerment programmes.",
  },
];

/**
 * 2026 by category, compiled from the twelve monthly expenditure reports.
 *
 * Two monthly reports were added up wrongly when first circulated: May was
 * ₦1,000 short, and September left out ₦143,000 for tents, chairs and tables.
 * The items were confirmed as correct, so this follows the items. A test holds
 * the categories to the annual figure above.
 *
 * Categories only. The monthly reports mention diagnoses; those stay out.
 */
export const CATEGORIES_2026: ImpactCategory[] = [
  {
    key: "public-health",
    title: "Public health solicitation",
    amountKobo: 806_386_000,
    detail:
      "Support given through our public health solicitations in October and December.",
  },
  {
    key: "medical",
    title: "Medical assistance and relief",
    amountKobo: 238_827_000,
    detail:
      "Hospital bills, treatment and healthcare support for vulnerable members, in every month of the year.",
  },
  {
    key: "orphans",
    title: "Orphan support and education",
    amountKobo: 194_800_000,
    detail:
      "Monthly feeding, school and madrasah fees, BECE exams, books and graduation certificates.",
  },
  {
    key: "operations",
    title: "Operations and logistics",
    amountKobo: 55_440_000,
    detail: "Transport, data, fuel and other running costs.",
  },
  {
    key: "outreach",
    title: "Outreach and empowerment programmes",
    amountKobo: 52_405_000,
    detail:
      "Tents, chairs, tables, food, banners, security and hosting for the April and September programmes.",
  },
  {
    key: "empowerment",
    title: "Empowerment and equipment",
    amountKobo: 42_700_000,
    detail: "Empowerment materials, including tiling and sewing machines.",
  },
  {
    key: "equipment",
    title: "Gadgets and infrastructure",
    amountKobo: 27_900_000,
    detail: "Speaker repairs and new speakers.",
  },
  {
    key: "lectures",
    title: "Lectures and training",
    amountKobo: 10_500_000,
    detail: "Guest lecturers for the fiqh classes and the empowerment programmes.",
  },
  {
    key: "reverts",
    title: "Support for reverts",
    amountKobo: 10_075_000,
    detail: "Hijab funds for revert sisters.",
  },
];

/** Overheads by year, published rather than buried (CLAUDE.md). */
export const OVERHEADS: Partial<
  Record<number, { operationalKobo: number; gadgetsKobo: number }>
> = {
  2025: { operationalKobo: 41_082_000, gadgetsKobo: 27_500_000 },
  2026: { operationalKobo: 55_440_000, gadgetsKobo: 27_900_000 },
};
