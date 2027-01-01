import { describe, expect, it } from "vitest";
import {
  CASES_2023,
  CATEGORIES_2024,
  CATEGORIES_2025,
  CATEGORIES_2026,
  OVERHEADS,
  SURPLUS_2023,
  VERIFIED_TOTAL_KOBO,
  YEAR_TOTALS,
  YEAR_RANGE,
  totalOf,
} from "@/lib/impact";
import { formatKobo } from "@/payload/fields/money";

/**
 * The published total and its breakdown must agree exactly. Everything else on
 * the accountability pages rests on that: a charity whose own figures do not
 * add up has nothing left to stand on.
 */

describe("impact figures", () => {
  it("reconciles to the naira", () => {
    expect(VERIFIED_TOTAL_KOBO).toBe(totalOf(YEAR_TOTALS));
  });

  it("adds up to the published eight-year figure", () => {
    // 560,918.28 + 1,640,755.03 + 2,176,400.98 + 2,612,845.00
    //   + 5,323,500 + 3,838,500 + 5,482,520 + 14,390,330
    expect(VERIFIED_TOTAL_KOBO).toBe(3_602_576_929);
    expect(formatKobo(VERIFIED_TOTAL_KOBO)).toBe("₦36,025,769.29");
  });

  it("holds every amount as an integer number of kobo", () => {
    // Floats would round a naira away somewhere and nobody would notice.
    for (const year of YEAR_TOTALS) {
      expect(Number.isInteger(year.totalKobo)).toBe(true);
    }
    expect(Number.isInteger(VERIFIED_TOTAL_KOBO)).toBe(true);
  });

  it("runs in order, with no year repeated or missing", () => {
    const years = YEAR_TOTALS.map((y) => y.year);
    expect(years).toEqual([...years].sort((a, b) => a - b));
    expect(new Set(years).size).toBe(years.length);

    for (let i = 1; i < years.length; i += 1) {
      expect(years[i] - years[i - 1]).toBe(1);
    }
  });

  it("describes the range it actually covers", () => {
    expect(YEAR_RANGE).toBe("2019 and 2026");
  });

  it("only claims a report page where one exists", () => {
    // 2019-2022 are figures on record; the written reports are 2023 onward.
    const withPages = YEAR_TOTALS.filter((y) => y.hasReportPage).map((y) => y.year);
    expect(withPages).toEqual([2023, 2024, 2025, 2026]);
  });

  it("breaks 2026 into categories that add up to its total", () => {
    const sum = CATEGORIES_2026.reduce((t, c) => t + c.amountKobo, 0);
    const year = YEAR_TOTALS.find((y) => y.year === 2026);
    expect(sum).toBe(year?.totalKobo);
    expect(formatKobo(sum)).toBe("₦14,390,330.00");
  });

  it("breaks 2023, 2024 and 2025 down to exactly their totals", () => {
    const sum = (items: { amountKobo: number }[]) =>
      items.reduce((t, item) => t + item.amountKobo, 0);

    expect(formatKobo(sum([...CASES_2023, ...SURPLUS_2023]))).toBe("₦5,323,500.00");
    expect(formatKobo(sum(CATEGORIES_2024))).toBe("₦3,838,500.00");
    expect(formatKobo(sum(CATEGORIES_2025))).toBe("₦5,482,520.00");

    const total = (year: number) =>
      YEAR_TOTALS.find((y) => y.year === year)?.totalKobo;
    expect(sum([...CASES_2023, ...SURPLUS_2023])).toBe(total(2023));
    expect(sum(CATEGORIES_2024)).toBe(total(2024));
    expect(sum(CATEGORIES_2025)).toBe(total(2025));
  });

  it("quotes the same 2025 overheads in both places", () => {
    const amount = (key: string) =>
      CATEGORIES_2025.find((c) => c.key === key)?.amountKobo;
    expect(OVERHEADS[2025]?.operationalKobo).toBe(amount("operations"));
    expect(OVERHEADS[2025]?.gadgetsKobo).toBe(amount("equipment"));
  });

  it("quotes the same 2026 overheads in both places", () => {
    const amount = (key: string) =>
      CATEGORIES_2026.find((c) => c.key === key)?.amountKobo;
    expect(OVERHEADS[2026]?.operationalKobo).toBe(amount("operations"));
    expect(OVERHEADS[2026]?.gadgetsKobo).toBe(amount("equipment"));
  });
});
