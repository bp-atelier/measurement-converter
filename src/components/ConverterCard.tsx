import { useRef } from 'react';
import type { UnitDefinition } from '../data/units';
import { useRollingNumber } from '../hooks/useRollingNumber';
import { formatNumber } from '../utils/convert';

interface ConverterCardProps {
  inputValue: string;
  onInputChange: (nextValue: string) => void;
  sourceUnit: UnitDefinition;
  targetUnit: UnitDefinition;
  convertedValue: number | null;
  onOpenSourcePicker: () => void;
  onOpenTargetPicker: () => void;
  onSwapUnits: () => void;
  swapCount: number;
  showMultipliers?: boolean;
  onScaleInput?: (multiplier: number) => void;
  isMasked?: boolean;
}

const MULTIPLIERS = [0.5, 2, 3];

export function ConverterCard({
  inputValue,
  onInputChange,
  sourceUnit,
  targetUnit,
  convertedValue,
  onOpenSourcePicker,
  onOpenTargetPicker,
  onSwapUnits,
  swapCount,
  showMultipliers = false,
  onScaleInput,
  isMasked = false,
}: ConverterCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const safeTarget = convertedValue ?? 0;
  const rollingValue = useRollingNumber(safeTarget, 220);
  const shimmerKey = `${sourceUnit.id}-${targetUnit.id}-${convertedValue ?? 'empty'}`;

  // Match displayed decimal precision to target so integer conversions never flash 4 extra decimals mid-roll
  const targetIsInteger =
    convertedValue !== null && Math.abs(convertedValue - Math.round(convertedValue)) < 1e-6;
  const displayedNumber =
    convertedValue === null
      ? '—'
      : targetIsInteger
        ? formatNumber(Math.round(rollingValue), 0)
        : formatNumber(rollingValue, Math.abs(convertedValue) >= 1000 ? 2 : 4);

  const handleClear = () => {
    onInputChange('');
    // Keep the keyboard open if already open, or bring it up if closed on mobile
    inputRef.current?.focus();
  };

  return (
    <section className="converter-card" aria-label="Unit converter">
      {/* Source zone */}
      <div className="converter-zone source-zone">
        <div className="zone-header">
          <label htmlFor="source-value-input" className="zone-label">
            From
          </label>
          <button
            id="source-unit-pill"
            type="button"
            className="unit-pill"
            onClick={onOpenSourcePicker}
            aria-label={`Source unit: ${sourceUnit.name} (${sourceUnit.symbol}). Click to change.`}
          >
            <span className="unit-pill-emoji" aria-hidden="true">
              {sourceUnit.emoji}
            </span>
            <span className="unit-pill-name">{sourceUnit.name}</span>
            <span className="unit-pill-symbol">{sourceUnit.symbol}</span>
            <span className="unit-pill-chevron" aria-hidden="true">
              ▾
            </span>
          </button>
        </div>

        <div className="source-input-wrap">
          <input
            ref={inputRef}
            id="source-value-input"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            className="source-input"
            placeholder="0"
            value={inputValue}
            onChange={(e) => {
              const next = e.target.value;
              if (/^-?\d*\.?\d*$/.test(next) || next === '') {
                onInputChange(next);
              }
            }}
            aria-label={`Enter value in ${sourceUnit.plural}`}
          />
          {inputValue !== '' && (
            <button
              id="clear-input-btn"
              type="button"
              className="clear-btn"
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleClear}
              aria-label="Clear input value"
              title="Clear"
            >
              ×
            </button>
          )}
          <span className="input-unit-tag" aria-hidden="true">
            {sourceUnit.symbol}
          </span>
        </div>

        {showMultipliers && onScaleInput && (
          <div className="multiplier-row" role="group" aria-label="Recipe scale multipliers">
            <span className="multiplier-label">Scale</span>
            {MULTIPLIERS.map((factor) => (
              <button
                key={factor}
                id={`multiplier-btn-${String(factor).replace('.', '_')}`}
                type="button"
                className="multiplier-pill"
                onClick={() => onScaleInput(factor)}
              >
                ×{factor}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Swap divider */}
      <div className="swap-row">
        <div className="swap-line" aria-hidden="true" />
        <button
          id="swap-units-btn"
          type="button"
          className="swap-btn"
          onClick={onSwapUnits}
          aria-label={`Swap ${sourceUnit.name} and ${targetUnit.name}`}
          title="Swap units"
        >
          <span
            className="swap-icon"
            style={{ transform: `rotate(${swapCount * 180}deg)` }}
            aria-hidden="true"
          >
            ⇄
          </span>
        </button>
        <div className="swap-line" aria-hidden="true" />
      </div>

      {/* Target output zone */}
      <div className={`converter-zone output-zone ${isMasked ? 'is-masked' : ''}`}>
        {convertedValue !== null && !isMasked && (
          <span key={shimmerKey} className="shimmer-overlay" aria-hidden="true" />
        )}
        <div className="zone-header">
          <span className="zone-label">{isMasked ? 'Hidden' : 'Equals'}</span>
          <button
            id="target-unit-pill"
            type="button"
            className="unit-pill"
            onClick={onOpenTargetPicker}
            aria-label={`Target unit: ${targetUnit.name} (${targetUnit.symbol}). Click to change.`}
          >
            <span className="unit-pill-emoji" aria-hidden="true">
              {targetUnit.emoji}
            </span>
            <span className="unit-pill-name">{targetUnit.name}</span>
            <span className="unit-pill-symbol">{targetUnit.symbol}</span>
            <span className="unit-pill-chevron" aria-hidden="true">
              ▾
            </span>
          </button>
        </div>

        <div className="output-display" role="status" aria-live="polite" aria-atomic="true">
          <span
            className={`output-number ${convertedValue === null ? 'is-empty' : ''} ${
              isMasked ? 'is-blurred' : ''
            }`}
          >
            {isMasked ? '???' : displayedNumber}
          </span>
          <span className="output-unit-symbol">{targetUnit.symbol}</span>
        </div>
      </div>
    </section>
  );
}
