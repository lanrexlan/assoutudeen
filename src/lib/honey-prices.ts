/**
 * The Assoutudeen Honey Enterprise price list, in kobo.
 *
 * Supplied by the Enterprise. Every figure here is theirs — do not interpolate
 * a size that is not on the list, and do not "tidy" a price. The 300 and 500
 * litre big-keg prices sit ₦40,000 under the keg rate while 1000 litres does
 * not; that is how the list was supplied, so that is how it is published.
 *
 * Kobo as integers, per CLAUDE.md. Naira floats round a naira away somewhere
 * and nobody notices until a customer does.
 *
 * There is no per-litre figure on purpose. Neither keg holds a full 5 litres
 * (see KEG_NOTE), so dividing a keg price by its nominal litres would
 * advertise a rate nobody is actually getting.
 *
 * Prices EXCLUDE transport, which depends on distance from Ede and is quoted
 * with the order. Both caveats travel with the prices wherever they are shown.
 */

export const PRICE_LIST_TITLE =
  "List of Honey Prices at Assoutudeen Farms (October 1st, 2026)";

export type PriceTier = "retail" | "wholesale" | "distributor";

/** From 5 litres up, every size is sold in big or small kegs at two prices. */
export type Keg = "big" | "small";

export type HoneyPrice = {
  /** Millilitres, so 100ml and 2.5 litres are both whole numbers. */
  ml: number;
  /** Price in kobo. Integer. */
  kobo: number;
  tier: PriceTier;
  /** Absent below 5 litres, where there is one price per size. */
  keg?: Keg;
  /** The Enterprise's own remark against a price. */
  remark?: string;
};

const naira = (amount: number): number => amount * 100;

const single = (ml: number, amount: number, remark?: string): HoneyPrice => ({
  ml,
  kobo: naira(amount),
  tier: "retail",
  remark,
});

const kegs = (
  litres: number,
  tier: PriceTier,
  big: number,
  small: number,
): HoneyPrice[] => [
  { ml: litres * 1000, kobo: naira(big), tier, keg: "big" },
  { ml: litres * 1000, kobo: naira(small), tier, keg: "small" },
];

export const HONEY_PRICES: HoneyPrice[] = [
  single(100, 2_000, "Retail"),
  single(200, 4_000),
  single(1000, 11_000, "Control price"),
  single(2500, 24_000),
  ...kegs(5, "retail", 40_000, 38_000),
  ...kegs(10, "wholesale", 80_000, 76_000),
  ...kegs(20, "wholesale", 160_000, 152_000),
  ...kegs(25, "wholesale", 200_000, 190_000),
  ...kegs(50, "wholesale", 400_000, 380_000),
  ...kegs(100, "distributor", 800_000, 760_000),
  ...kegs(200, "distributor", 1_600_000, 1_520_000),
  ...kegs(300, "distributor", 2_360_000, 2_280_000),
  ...kegs(500, "distributor", 3_960_000, 3_800_000),
  ...kegs(1000, "distributor", 8_000_000, 7_600_000),
];

/** Throws rather than guessing, so a page cannot quote a size we do not sell. */
export function honeyPrice(ml: number, keg?: Keg): HoneyPrice {
  const price = HONEY_PRICES.find((p) => p.ml === ml && p.keg === keg);
  if (!price) throw new Error(`No honey price for ${ml}ml ${keg ?? ""}`);
  return price;
}

/** The prices in a tier, grouped by size: one entry, or a big and a small. */
export function sizesForTier(tier: PriceTier): HoneyPrice[][] {
  const sizes = new Map<number, HoneyPrice[]>();
  for (const price of HONEY_PRICES.filter((p) => p.tier === tier)) {
    sizes.set(price.ml, [...(sizes.get(price.ml) ?? []), price]);
  }
  return [...sizes.values()];
}

/** "100ml", "1 litre", "2.5 litres", "1,000 litres". */
export function formatVolume(ml: number): string {
  if (ml < 1000) return `${ml}ml`;
  return ml === 1000 ? "1 litre" : `${(ml / 1000).toLocaleString("en-NG")} litres`;
}

export const KEG_LABELS: Record<Keg, string> = {
  big: "Big keg",
  small: "Small keg",
};

/** "5 litres, big keg" — the size as a customer would say it in an order. */
export const describePrice = ({ ml, keg }: HoneyPrice): string =>
  keg ? `${formatVolume(ml)}, ${keg} keg` : formatVolume(ml);

export const TIER_LABELS: Record<PriceTier, { title: string; blurb: string }> = {
  retail: {
    title: "For the kitchen",
    blurb:
      "The sizes most households order. Five litres is also the smallest order that counts towards an ambassador's code.",
  },
  wholesale: {
    title: "For shops and resale",
    blurb: "For shops, masjids and resellers, in big or small kegs.",
  },
  distributor: {
    title: "For distributors",
    blurb:
      "Tell us how much you move and how often, and we will plan the run with you.",
  },
};

/** What the two kegs are, in the Enterprise's terms and nothing beyond them. */
export const KEG_NOTE =
  "Big means a 5-litre keg with the normal quantity. Small means a 5-litre keg that is not up to 5 litres. Neither keg is up to a full 5 litres.";

export const TRANSPORT_NOTE =
  "All prices exclude transport. The fare depends on your location, and it is paid together with the order unless we agree otherwise.";

/** Who is selling, as it is printed at the foot of the Enterprise's list. */
export const SELLER_NOTE =
  "Assoutudeen Honey Enterprise (AHE), 25 Agbọnran junction, Olowobida Agip area, Ede, Osun State.";
