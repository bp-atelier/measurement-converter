import { UNIT_MAP, type CategoryId } from '../data/units';

export interface RecentPair {
  id: string;
  category: CategoryId;
  sourceUnitId: string;
  targetUnitId: string;
}

interface RecentPairsProps {
  pairs: RecentPair[];
  activeKey: string;
  onSelectPair: (pair: RecentPair) => void;
}

export function RecentPairs({ pairs, activeKey, onSelectPair }: RecentPairsProps) {
  if (pairs.length === 0) return null;

  return (
    <section className="recent-pairs-section" aria-label="Recent conversions">
      <span className="recent-pairs-label">Recent</span>
      <div className="recent-pairs-row">
        {pairs.map((pair) => {
          const source = UNIT_MAP[pair.sourceUnitId];
          const target = UNIT_MAP[pair.targetUnitId];
          if (!source || !target) return null;
          const isActive = pair.id === activeKey;

          return (
            <button
              key={pair.id}
              id={`recent-pair-${pair.sourceUnitId}-${pair.targetUnitId}`}
              type="button"
              className={`recent-chip ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelectPair(pair)}
              title={`Switch to ${source.name} → ${target.name}`}
            >
              <span>{source.symbol}</span>
              <span className="recent-arrow" aria-hidden="true">
                →
              </span>
              <span>{target.symbol}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
