import { useMemo, useState } from 'react';
import {
  COOKING_INGREDIENTS,
  NUMBER_BASES,
  SHOE_REGIONS,
  SHOE_SIZE_CHARTS,
  type NumberBaseId,
  type ShoeGender,
  type ShoeRegion,
} from '../data/specialData';
import {
  COOKING_UNITS,
  convertCooking,
  formatNumber,
  formatNumberBase,
  parseNumberBase,
  parseNumericInput,
  type CookingUnitId,
} from '../utils/convert';

/* ==========================================================================
   1. Number Bases & Roman Numerals
   ========================================================================== */

export function NumberBaseCard() {
  const [sourceBase, setSourceBase] = useState<NumberBaseId>('dec');
  const [rawInput, setRawInput] = useState('42');

  const decimalValue = useMemo(
    () => parseNumberBase(rawInput, sourceBase),
    [rawInput, sourceBase],
  );
  const activeDef = NUMBER_BASES.find((b) => b.id === sourceBase) ?? NUMBER_BASES[0];

  return (
    <section className="converter-card special-card" aria-label="Number base converter">
      <div className="special-pill-row" role="tablist" aria-label="Source number base">
        {NUMBER_BASES.map((base) => (
          <button
            key={base.id}
            id={`base-tab-${base.id}`}
            type="button"
            role="tab"
            aria-selected={base.id === sourceBase}
            className={`mini-pill ${base.id === sourceBase ? 'is-active' : ''}`}
            onClick={() => {
              if (decimalValue !== null) {
                const nextText = formatNumberBase(decimalValue, base.id);
                if (nextText !== '—' && !nextText.startsWith('Out of')) {
                  setRawInput(nextText);
                }
              }
              setSourceBase(base.id);
            }}
          >
            <span aria-hidden="true">{base.emoji}</span> {base.name}
          </button>
        ))}
      </div>

      <div className="converter-zone source-zone">
        <div className="zone-header">
          <label htmlFor="number-base-input" className="zone-label">
            {activeDef.name} ({activeDef.hint})
          </label>
          <span className="unit-pill-symbol">{activeDef.symbol}</span>
        </div>
        <div className="source-input-wrap">
          <input
            id="number-base-input"
            type="text"
            autoComplete="off"
            spellCheck={false}
            className="source-input base-input"
            placeholder={activeDef.placeholder}
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            aria-label={`Enter value in ${activeDef.name}`}
          />
          {rawInput !== '' && (
            <button
              type="button"
              className="clear-btn"
              onClick={() => setRawInput('')}
              aria-label="Clear number base input"
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="special-grid" aria-live="polite">
        {NUMBER_BASES.map((base) => {
          const formatted =
            decimalValue === null ? '—' : formatNumberBase(decimalValue, base.id);
          return (
            <button
              key={base.id}
              type="button"
              className={`special-result-tile ${base.id === sourceBase ? 'is-source' : ''}`}
              onClick={() => {
                if (formatted !== '—' && !formatted.startsWith('Out of')) {
                  setSourceBase(base.id);
                  setRawInput(formatted);
                }
              }}
              title={`Switch input to ${base.name}`}
            >
              <span className="special-tile-label">
                <span aria-hidden="true">{base.emoji}</span> {base.name}
              </span>
              <span className="special-tile-value">{formatted}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ==========================================================================
   2. Cooking & Baking (Ingredient Weight ↔ Volume)
   ========================================================================== */

export function CookingCard() {
  const [ingredientId, setIngredientId] = useState<string>('flour');
  const [sourceUnitId, setSourceUnitId] = useState<CookingUnitId>('cup');
  const [targetUnitId, setTargetUnitId] = useState<CookingUnitId>('g');
  const [rawInput, setRawInput] = useState('1');
  const [swapCount, setSwapCount] = useState(0);

  const ingredient =
    COOKING_INGREDIENTS.find((i) => i.id === ingredientId) ?? COOKING_INGREDIENTS[0];
  const numericValue = useMemo(() => parseNumericInput(rawInput), [rawInput]);
  const converted = useMemo(() => {
    if (numericValue === null) return null;
    return convertCooking(numericValue, sourceUnitId, targetUnitId, ingredient.gramsPerCup);
  }, [numericValue, sourceUnitId, targetUnitId, ingredient.gramsPerCup]);

  const targetUnit = COOKING_UNITS.find((u) => u.id === targetUnitId) ?? COOKING_UNITS[0];

  const handleSwap = () => {
    setSourceUnitId(targetUnitId);
    setTargetUnitId(sourceUnitId);
    setSwapCount((c) => c + 1);
  };

  return (
    <section className="converter-card special-card" aria-label="Cooking ingredient converter">
      <div className="special-pill-row" role="listbox" aria-label="Choose ingredient">
        {COOKING_INGREDIENTS.map((item) => (
          <button
            key={item.id}
            id={`cook-ing-${item.id}`}
            type="button"
            role="option"
            aria-selected={item.id === ingredientId}
            className={`mini-pill ${item.id === ingredientId ? 'is-active' : ''}`}
            onClick={() => setIngredientId(item.id)}
          >
            <span aria-hidden="true">{item.emoji}</span> {item.name}
          </button>
        ))}
      </div>

      <div className="converter-zone source-zone">
        <div className="zone-header">
          <label htmlFor="cooking-input" className="zone-label">
            From ({ingredient.gramsPerCup} g/cup)
          </label>
          <select
            id="cooking-source-select"
            className="soft-select"
            value={sourceUnitId}
            onChange={(e) => setSourceUnitId(e.target.value as CookingUnitId)}
            aria-label="Source cooking unit"
          >
            {COOKING_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.emoji} {u.name}
              </option>
            ))}
          </select>
        </div>
        <div className="source-input-wrap">
          <input
            id="cooking-input"
            type="text"
            inputMode="decimal"
            className="source-input"
            placeholder="0"
            value={rawInput}
            onChange={(e) => {
              if (/^-?\d*\.?\d*$/.test(e.target.value) || e.target.value === '') {
                setRawInput(e.target.value);
              }
            }}
          />
          <span className="input-unit-tag" aria-hidden="true">
            {COOKING_UNITS.find((u) => u.id === sourceUnitId)?.symbol}
          </span>
        </div>
      </div>

      <div className="swap-row">
        <div className="swap-line" aria-hidden="true" />
        <button
          id="cooking-swap-btn"
          type="button"
          className="swap-btn"
          onClick={handleSwap}
          aria-label="Swap cooking units"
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

      <div className="converter-zone output-zone">
        <div className="zone-header">
          <span className="zone-label">Equals</span>
          <select
            id="cooking-target-select"
            className="soft-select"
            value={targetUnitId}
            onChange={(e) => setTargetUnitId(e.target.value as CookingUnitId)}
            aria-label="Target cooking unit"
          >
            {COOKING_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.emoji} {u.name}
              </option>
            ))}
          </select>
        </div>
        <div className="output-display" role="status" aria-live="polite">
          <span className={`output-number ${converted === null ? 'is-empty' : ''}`}>
            {converted === null ? '—' : formatNumber(converted, 2)}
          </span>
          <span className="output-unit-symbol">{targetUnit.symbol}</span>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   3. Shoe Size Lookup Chart (US / UK / EU / IN / Foot cm)
   ========================================================================== */

export function ShoeSizeCard() {
  const [gender, setGender] = useState<ShoeGender>('women');
  const [region, setRegion] = useState<ShoeRegion>('US');
  const [rowIndex, setRowIndex] = useState(5);

  const chart = SHOE_SIZE_CHARTS[gender];
  const safeIndex = Math.min(rowIndex, chart.length - 1);
  const selectedRow = chart[safeIndex];

  return (
    <section className="converter-card special-card" aria-label="Shoe size converter">
      <div className="shoe-controls">
        <div className="segmented-toggle" role="tablist" aria-label="Size chart">
          {(['women', 'men'] as ShoeGender[]).map((g) => (
            <button
              key={g}
              id={`shoe-gender-${g}`}
              type="button"
              role="tab"
              aria-selected={gender === g}
              className={`mini-pill ${gender === g ? 'is-active' : ''}`}
              onClick={() => setGender(g)}
            >
              {g === 'women' ? 'Women’s' : 'Men’s'}
            </button>
          ))}
        </div>

        <div className="shoe-select-group">
          <select
            id="shoe-region-select"
            className="soft-select"
            value={region}
            onChange={(e) => setRegion(e.target.value as ShoeRegion)}
            aria-label="Shoe size system"
          >
            {SHOE_REGIONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>

          <select
            id="shoe-size-select"
            className="soft-select"
            value={safeIndex}
            onChange={(e) => setRowIndex(Number(e.target.value))}
            aria-label="Select shoe size"
          >
            {chart.map((row, idx) => (
              <option key={`${gender}-${row.US}`} value={idx}>
                {region === 'cm' ? `${row.cm} cm` : `${region} ${row[region]}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="special-grid" aria-live="polite">
        {SHOE_REGIONS.map((r) => (
          <div
            key={r.id}
            className={`special-result-tile ${r.id === region ? 'is-source' : ''}`}
          >
            <span className="special-tile-label">{r.label}</span>
            <span className="special-tile-value">
              {r.id === 'cm' ? `${selectedRow.cm} cm` : selectedRow[r.id]}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
