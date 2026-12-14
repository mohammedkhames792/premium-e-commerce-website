import type { Review } from "@/types";

/**
 * Builds a deterministic star distribution (index 0 => 1 star ... index 4 => 5 stars)
 * whose mean approximates the product's average rating.
 */
export const buildDistribution = (rating: number, total: number): number[] => {
  const target = Math.min(4.95, Math.max(3.2, rating));
  const meanFor = (k: number) => {
    let num = 0;
    let den = 0;
    for (let s = 1; s <= 5; s++) {
      const w = Math.exp(-k * (5 - s));
      num += s * w;
      den += w;
    }
    return num / den;
  };
  let lo = 0;
  let hi = 8;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (meanFor(mid) < target) lo = mid;
    else hi = mid;
  }
  const weights = [1, 2, 3, 4, 5].map((s) => Math.exp(-lo * (5 - s)));
  const sum = weights.reduce((a, b) => a + b, 0);
  const counts = weights.map((w) => Math.round((w / sum) * total));
  const drift = total - counts.reduce((a, b) => a + b, 0);
  counts[4] += drift;
  return counts;
};

export const mergeDistribution = (base: number[], local: Review[]): number[] => {
  const next = [...base];
  local.forEach((r) => {
    next[r.rating - 1] += 1;
  });
  return next;
};


