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
  const clamped = Math.max(-40, Math.min(200, celsius));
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
  const t = Math.min(1, (clamped - 25) / 175);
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

function TemperatureScrubber({
  sourceUnit,
  numericValue,
  onValueChange,
}: TactileScrubberProps) {
  const currentValue = numericValue ?? 0;
  const currentC = toBase(currentValue, sourceUnit.id);
  const minC = -40;
  const maxC = 220;
  const clampedC = Math.max(minC, Math.min(maxC, currentC));
  const percent = ((clampedC - minC) / (maxC - minC)) * 100;
  const badgeColor = tempToColor(currentC);

  return (
    <div className="scrubber-card" aria-label="Temperature gauge">
      <div className="scrubber-header">
        <span className="scrubber-title">Thermometer</span>
        <span
          className="temp-pill-readout"
          style={{ backgroundColor: badgeColor }}
        >
          {cleanDecimal(currentC)} °C
        </span>
      </div>

      <div className="thermo-track-wrap">
        <input
          id="temperature-scrubber"
          type="range"
          min={minC}
          max={maxC}
          step={1}
          value={clampedC}
          style={{ ['--thermo-pct' as string]: `${percent.toFixed(1)}%` }}
          onChange={(e) => {
            const nextC = Number(e.target.value);
            const converted = fromBase(nextC, sourceUnit.id);
            onValueChange(cleanDecimal(converted));
          }}
          className="tactile-range thermo-range"
          aria-label="Adjust temperature with thermometer slider"
        />
        <div className="scrubber-scale-labels" aria-hidden="true">
          <span>-40°C</span>
          <span>0°C</span>
          <span>22°C</span>
          <span>100°C</span>
          <span>220°C</span>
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
  const currentValue = numericValue ?? 0;
  const [baseMax] = useState<number>(() => niceMax(currentValue));
  const maxVal = Math.abs(currentValue) > baseMax ? niceMax(currentValue) : baseMax;
  const step = maxVal <= 10 ? 0.1 : maxVal <= 100 ? 0.5 : maxVal <= 1000 ? 1 : 10;
  const clampedValue = Math.max(0, Math.min(maxVal, currentValue));

  return (
    <div className="scrubber-card" aria-label="Tactile ruler slider">
      <div className="scrubber-header">
        <span className="scrubber-title">Tactile ruler</span>
        <span className="scrubber-range-label">
          0 – {maxVal.toLocaleString('en-US')} {sourceUnit.symbol}
        </span>
      </div>

      <div className="ruler-track-wrap">
        <input
          id="value-scrubber"
          type="range"
          min={0}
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
