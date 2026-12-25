import { useState } from 'react';
import type { CategoryId, UnitDefinition } from '../data/units';
import { fromBase, toBase } from '../utils/convert';

interface TactileScrubberProps {
  category: CategoryId;
  sourceUnit: UnitDefinition;
  numericValue: number | null;
  onValueChange: (nextRaw: string) => void;
}

function niceMax(value: number): number {
  const abs = Math.abs(value);
  if (abs <= 1) return 5;
  if (abs <= 5) return 10;
  if (abs <= 20) return 50;
  if (abs <= 50) return 100;
  if (abs <= 150) return 300;
  if (abs <= 500) return 1000;
  if (abs <= 2000) return 5000;
  const magnitude = Math.pow(10, Math.floor(Math.log10(abs)));
  return Math.ceil((abs * 2) / magnitude) * magnitude;
}

function cleanDecimal(num: number): string {
  if (!Number.isFinite(num)) return '0';
  const rounded = Math.round(num * 100) / 100;
  return String(rounded);
}

/** Smoothly maps a Celsius temperature to a cool-blue -> mint -> warm-coral CSS color. */
function tempToColor(celsius: number): string {
  const clamped = Math.max(-40, Math.min(220, celsius));
  if (clamped <= 0) {
    const t = (clamped + 40) / 40;
    const h = 216 - t * 14;
    const s = 92 - t * 6;
    const l = 70 + t * 8;
    return `hsl(${h.toFixed(0)} ${s.toFixed(0)}% ${l.toFixed(0)}%)`;
  }
  if (clamped <= 25) {
    const t = clamped / 25;
    const h = 202 - t * 145;
    const s = 82;
    const l = 74;
    return `hsl(${h.toFixed(0)} ${s.toFixed(0)}% ${l.toFixed(0)}%)`;
  }
  const t = Math.min(1, (clamped - 25) / 195);
  const h = 57 - t * 49;
  const s = 88 + t * 6;
  const l = 75 - t * 8;
  return `hsl(${h.toFixed(0)} ${s.toFixed(0)}% ${l.toFixed(0)}%)`;
}

export function TactileScrubber(props: TactileScrubberProps) {
  if (props.category === 'temperature') {
    return <TemperatureScrubber {...props} />;
  }
  return (
    <RulerScrubber
      key={`${props.category}:${props.sourceUnit.id}`}
      {...props}
    />
  );
}

const THERMO_MIN_C = -40;
const THERMO_MAX_C = 220;
const THERMO_MILESTONES_C = [-40, 0, 100, 220];

function TemperatureScrubber({
  sourceUnit,
  numericValue,
  onValueChange,
}: TactileScrubberProps) {
  const currentValue = numericValue ?? 0;
  const currentC = toBase(currentValue, sourceUnit.id);
  const clampedC = Math.max(THERMO_MIN_C, Math.min(THERMO_MAX_C, currentC));
  const badgeColor = tempToColor(currentC);
  const readoutValue = fromBase(currentC, sourceUnit.id);

  const unitLabel = sourceUnit.symbol;
  const pct = (c: number) =>
    ((c - THERMO_MIN_C) / (THERMO_MAX_C - THERMO_MIN_C)) * 100;

  return (
    <div className="scrubber-card" aria-label="Temperature gauge">
      <div className="scrubber-header">
        <span className="scrubber-title">Thermometer</span>
        <span
          id="thermo-readout-pill"
          className="temp-pill-readout"
          style={{ backgroundColor: badgeColor }}
        >
          {cleanDecimal(readoutValue)} {unitLabel}
        </span>
      </div>

      <div className="thermo-track-wrap">
        <input
          id="temperature-scrubber"
          type="range"
          min={THERMO_MIN_C}
          max={THERMO_MAX_C}
          step={1}
          value={clampedC}
          onChange={(e) => {
            const nextC = Number(e.target.value);
            const converted = fromBase(nextC, sourceUnit.id);
            // Round nicely to whole unit for clean thermometer steps
            onValueChange(String(Math.round(converted)));
          }}
          className="tactile-range thermo-range"
          aria-label={`Adjust temperature in ${sourceUnit.name}`}
        />

        {/* Proportional tick marks aligned directly with the range track */}
        <div className="thermo-ticks" aria-hidden="true">
          {THERMO_MILESTONES_C.map((mC) => (
            <span
              key={mC}
              className="thermo-tick"
              style={{ left: `${pct(mC).toFixed(2)}%` }}
            />
          ))}
        </div>

        {/* Exact proportional milestone labels in the active source unit */}
        <div className="thermo-scale-labels" aria-hidden="true">
          {THERMO_MILESTONES_C.map((mC, idx) => {
            const converted = Math.round(fromBase(mC, sourceUnit.id));
            const alignClass =
              idx === 0
                ? 'align-start'
                : idx === THERMO_MILESTONES_C.length - 1
                  ? 'align-end'
                  : 'align-center';
            return (
              <span
                key={mC}
                className={`thermo-milestone-label ${alignClass}`}
                style={{ left: `${pct(mC).toFixed(2)}%` }}
              >
                {converted}
                {unitLabel}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function RulerScrubber({
  sourceUnit,
  numericValue,
  onValueChange,
}: TactileScrubberProps) {
  const currentValue = numericValue ?? 1;
  const [baseMax] = useState<number>(() => niceMax(currentValue));
  const maxVal = Math.abs(currentValue) > baseMax ? niceMax(currentValue) : baseMax;
  const minVal = 1;
  const step = maxVal <= 10 ? 0.5 : maxVal <= 100 ? 1 : maxVal <= 1000 ? 1 : 10;
  const clampedValue = Math.max(minVal, Math.min(maxVal, currentValue));

  return (
    <div className="scrubber-card" aria-label="Tactile ruler slider">
      <div className="scrubber-header">
        <span className="scrubber-title">Tactile ruler</span>
        <span id="ruler-range-label" className="scrubber-range-label">
          {minVal} – {maxVal.toLocaleString('en-US')} {sourceUnit.symbol}
        </span>
      </div>

      <div className="ruler-track-wrap">
        <input
          id="value-scrubber"
          type="range"
          min={minVal}
          max={maxVal}
          step={step}
          value={clampedValue}
          onChange={(e) => onValueChange(cleanDecimal(Number(e.target.value)))}
          className="tactile-range ruler-range"
          aria-label={`Scale value in ${sourceUnit.plural}`}
        />
        <div className="ruler-ticks" aria-hidden="true">
          {Array.from({ length: 11 }).map((_, idx) => (
            <span
              key={idx}
              className={`ruler-tick ${idx % 5 === 0 ? 'is-major' : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
