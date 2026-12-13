export interface PriceRange { min: number; max: number; openEnded?: boolean }

/** Indian digit grouping, e.g. 150000 -> ₹1,50,000 */
export const formatINR = (n: number): string => '₹' + n.toLocaleString('en-IN')

/**
 * Indicative price = midpoint of the configured range.
 * Closed ranges use the exact midpoint (₹6,999–₹8,999 -> ₹7,999).
 * Open-ended ranges ("₹54,999–₹99,999+") are rounded to the nearest ₹1,000, because the true upper bound is unknown.
 */
export function indicativePrice({ min, max, openEnded }: PriceRange): number {
  const mid = (min + max) / 2
  return openEnded ? Math.round(mid / 1000) * 1000 : Math.round(mid)
}
