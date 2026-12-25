import type { UnitDefinition } from '../data/units';
import { convert, formatNumber } from '../utils/convert';

interface MultiUnitGridProps {
  units: UnitDefinition[];
  sourceUnit: UnitDefinition;
  targetUnit: UnitDefinition;
  numericValue: number | null;
  onPromoteTarget: (unitId: string) => void;
}

export function MultiUnitGrid({
  units,
  sourceUnit,
  targetUnit,
  numericValue,
  onPromoteTarget,
}: MultiUnitGridProps) {
  const otherUnits = units.filter((u) => u.id !== sourceUnit.id);
  if (otherUnits.length === 0) return null;

  return (
    <section className="multi-unit-section" aria-label="All units in category">
      <div className="multi-unit-header">
        <h2 className="multi-unit-title">All {otherUnits.length + 1} units</h2>
        <span className="multi-unit-hint">Tap any card to set as target</span>
      </div>

      <div className="multi-unit-grid">
        {otherUnits.map((unit) => {
          const isTarget = unit.id === targetUnit.id;
          const display =
            numericValue === null
              ? '—'
              : formatNumber(convert(numericValue, sourceUnit.id, unit.id));

          return (
            <button
              key={unit.id}
              id={`multi-unit-card-${unit.id}`}
              type="button"
              className={`multi-unit-card ${isTarget ? 'is-target' : ''}`}
              onClick={() => onPromoteTarget(unit.id)}
              aria-pressed={isTarget}
              title={`Set ${unit.name} as target unit`}
            >
              <span className="multi-unit-card-top">
                <span className="multi-unit-emoji" aria-hidden="true">
                  {unit.emoji}
                </span>
                <span className="multi-unit-symbol">{unit.symbol}</span>
              </span>
              <span className="multi-unit-value">{display}</span>
              <span className="multi-unit-name">{unit.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
