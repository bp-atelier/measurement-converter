import type { ComparisonResult } from '../utils/compare';

interface ComparisonBadgeProps {
  comparison: ComparisonResult | null;
}

export function ComparisonBadge({ comparison }: ComparisonBadgeProps) {
  if (!comparison) return null;

  return (
    <div className="comparison-badge" role="note" aria-live="polite">
      <p className="comparison-text">
        <span className="comparison-prefix">Feels like: </span>
        <span className="comparison-value">{comparison.text}</span>
      </p>
    </div>
  );
}
