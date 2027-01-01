import { describe, expect, it } from "vitest";
import {
  HONEY_PRICES,
  describePrice,
  formatVolume,
  honeyPrice,
  sizesForTier,
  type Keg,
} from "@/lib/honey-prices";

/**
 * These are the prices customers are quoted. A transcription slip here bills a
 * real person the wrong amount, so the list is checked against the figures the
 * Enterprise supplied rather than trusted to have been typed correctly.
 */

/** The list of 1 October 2026 exactly as it was given to us, in whole naira. */
const SINGLE: [ml: number, naira: number][] = [
  [100, 2_000],
  [200, 4_000],
  [1000, 11_000],
  [2500, 24_000],
];

const KEGS: [litres: number, big: number, small: number][] = [
  [5, 40_000, 38_000],
  [10, 80_000, 76_000],
  [20, 160_000, 152_000],
  [25, 200_000, 190_000],
  [50, 400_000, 380_000],
  [100, 800_000, 760_000],
  [200, 1_600_000, 1_520_000],
  [300, 2_360_000, 2_280_000],
  [500, 3_960_000, 3_800_000],
  [1000, 8_000_000, 7_600_000],
];

describe("honey prices", () => {
  it("matches the supplied list, to the naira", () => {
    const supplied: [number, Keg | undefined, number][] = [
      ...SINGLE.map(([ml, n]): [number, undefined, number] => [ml, undefined, n]),
      ...KEGS.flatMap(([l, big, small]): [number, Keg, number][] => [
        [l * 1000, "big", big],
        [l * 1000, "small", small],
      ]),
    ];

    expect(HONEY_PRICES.map((p) => [p.ml, p.keg, p.kobo])).toEqual(
      supplied.map(([ml, keg, n]) => [ml, keg, n * 100]),
    );
  });

  it("holds every price as an integer number of kobo", () => {
    for (const price of HONEY_PRICES) {
      expect(Number.isInteger(price.kobo)).toBe(true);
    }
  });

  it("always charges less for the small keg than the big one", () => {
    for (const [litres] of KEGS) {
      expect(honeyPrice(litres * 1000, "small").kobo).toBeLessThan(
        honeyPrice(litres * 1000, "big").kobo,
      );
    }
  });

  it("puts every price in exactly one tier, each keg pair kept together", () => {
    const sizes = (["retail", "wholesale", "distributor"] as const).flatMap(
      sizesForTier,
    );
    expect(sizes.flat()).toEqual(HONEY_PRICES);
    expect(sizes).toHaveLength(SINGLE.length + KEGS.length);
    for (const size of sizes) {
      expect(size.map((p) => p.keg)).toEqual(
        size[0].ml < 5000 ? [undefined] : ["big", "small"],
      );
    }
  });

  it("refuses to quote a size that is not on the list", () => {
    expect(() => honeyPrice(3000)).toThrow();
    expect(() => honeyPrice(5000)).toThrow();
  });

  it("writes sizes the way people say them", () => {
    expect(formatVolume(100)).toBe("100ml");
    expect(formatVolume(1000)).toBe("1 litre");
    expect(formatVolume(2500)).toBe("2.5 litres");
    expect(formatVolume(1_000_000)).toBe("1,000 litres");
    expect(describePrice(honeyPrice(5000, "small"))).toBe("5 litres, small keg");
  });
});
