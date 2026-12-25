import rawComparisons from '../data/comparisons.json';
import type { CategoryId } from '../data/units';

export interface ComparisonItem {
  id: string;
  label: string;
  plural: string;
  value: number;
  unit: string;
  emoji: string;
  fun: boolean;
  note?: string;
}

export interface ComparisonResult {
  item: ComparisonItem;
  /** Ratio of baseValue / item.value for non-temperature categories, or null for temperature. */
  ratio: number | null;
  /** Human-readable display phrase ready for the UI. */
  text: string;
}

const COMPARISONS = rawComparisons as Partial<Record<CategoryId, ComparisonItem[]>>;

/**
 * Picks the best-matching real-world comparison object for a given category and base value.
 * - For weight, length, volume: picks the item whose ratio (baseValue / item.value) is closest to 1.
 * - For temperature: picks the item with the smallest |baseValue - item.value|.
 */
export function pickBestComparison(
  category: CategoryId,
  baseValue: number,
  includeFun = true,
): ComparisonResult | null {
  if (!Number.isFinite(baseValue)) return null;

  const pool = (COMPARISONS[category] ?? []).filter((item) => includeFun || !item.fun);
  if (pool.length === 0) return null;

  if (category === 'temperature') {
    let best = pool[0];
    let bestDiff = Math.abs(baseValue - best.value);

    for (let i = 1; i < pool.length; i++) {
      const diff = Math.abs(baseValue - pool[i].value);
      if (diff < bestDiff) {
        best = pool[i];
        bestDiff = diff;
      }
    }

    const noteSuffix = best.note ? ` — ${best.note}` : '';
    return {
      item: best,
      ratio: null,
      text: `${best.emoji} ${best.label}${noteSuffix}`,
    };
  }

  const absBase = Math.abs(baseValue);
  if (absBase === 0) return null;

  let best = pool[0];
  let bestScore = Number.POSITIVE_INFINITY;

  for (const item of pool) {
    const ratio = absBase / item.value;
    // Log-distance keeps 0.5x and 2x symmetrically close to 1x
    const score = Math.abs(Math.log(ratio));
    if (score < bestScore) {
      best = item;
      bestScore = score;
    }
  }

  const rawRatio = absBase / best.value;
  const roundedRatio =
    rawRatio >= 10 ? Math.round(rawRatio) : Math.round(rawRatio * 10) / 10;
  const displayRatio = roundedRatio.toLocaleString('en-US', {
    maximumFractionDigits: rawRatio >= 10 ? 0 : 1,
  });
  const noun = roundedRatio === 1 ? best.label : best.plural;

  return {
    item: best,
    ratio: rawRatio,
    text: `≈ ${displayRatio} ${noun} ${best.emoji}`,
  };
}
