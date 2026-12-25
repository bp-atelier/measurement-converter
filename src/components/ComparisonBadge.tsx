import type { ComparisonResult } from '../utils/compare';

interface ComparisonBadgeProps {
  comparison: ComparisonResult | null;
  includeFun: boolean;
  onToggleFun: () => void;
}

export function ComparisonBadge({
  comparison,
  includeFun,
  onToggleFun,
}: ComparisonBadgeProps) {
  if (!comparison) return null;

  return (
    <div className="comparison-badge" role="note" aria-live="polite">
      <p className="comparison-text">
        <span className="comparison-prefix">Feels like: </span>
        <span className="comparison-value">{comparison.text}</span>
      </p>

      <button
        id="fun-units-toggle"
        type="button"
        className={`fun-toggle-pill ${includeFun ? 'is-active' : ''}`}
        onClick={onToggleFun}
        aria-pressed={includeFun}
        title={includeFun ? 'Hide playful fun objects' : 'Include playful fun objects'}
      >
        <span aria-hidden="true">✨</span>
        <span>Fun</span>
      </button>
    </div>
  );
}
