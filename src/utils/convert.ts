import { UNIT_MAP, type CategoryId } from '../data/units';
import type { NumberBaseId } from '../data/specialData';

/**
 * Converts a value from any supported unit into its category's base unit
 * (g for weight, m for length, mL for volume, °C for temperature, km/L for fuel economy).
 */
export function toBase(value: number, unitId: string): number {
  const unit = UNIT_MAP[unitId];
  if (!unit) {
    throw new Error(`Unknown unit: ${unitId}`);
  }

  if (unit.category === 'temperature') {
    switch (unit.id) {
      case 'C':
        return value;
      case 'F':
        return ((value - 32) * 5) / 9;
      case 'K':
        return value - 273.15;
      case 'R':
        return ((value - 491.67) * 5) / 9;
      default:
        throw new Error(`Unsupported temperature unit: ${unit.id}`);
    }
  }

  if (unit.category === 'fuelEconomy') {
    if (unit.id === 'L100km') {
      return value === 0 ? 0 : 100 / value;
    }
    return value * (unit.toBaseFactor ?? 1);
  }

  return value * (unit.toBaseFactor ?? 1);
}

/**
 * Converts a base-unit value into the target unit.
 */
export function fromBase(baseValue: number, unitId: string): number {
  const unit = UNIT_MAP[unitId];
  if (!unit) {
    throw new Error(`Unknown unit: ${unitId}`);
  }

  if (unit.category === 'temperature') {
    switch (unit.id) {
      case 'C':
        return baseValue;
      case 'F':
        return (baseValue * 9) / 5 + 32;
      case 'K':
        return baseValue + 273.15;
      case 'R':
        return (baseValue + 273.15) * (9 / 5);
      default:
        throw new Error(`Unsupported temperature unit: ${unit.id}`);
    }
  }

  if (unit.category === 'fuelEconomy') {
    if (unit.id === 'L100km') {
      return baseValue === 0 ? 0 : 100 / baseValue;
    }
    return baseValue / (unit.toBaseFactor ?? 1);
  }

  return baseValue / (unit.toBaseFactor ?? 1);
}

/**
 * Converts a numeric value from sourceUnitId to targetUnitId.
 */
export function convert(value: number, sourceUnitId: string, targetUnitId: string): number {
  if (!Number.isFinite(value)) return 0;
  if (sourceUnitId === targetUnitId) return value;
  const baseValue = toBase(value, sourceUnitId);
  return fromBase(baseValue, targetUnitId);
}

/**
 * Formats a number cleanly with up to 4 decimal places (or extra precision for
 * very small nonzero magnitudes), trimming trailing zeros and normalizing -0.
 */
export function formatNumber(value: number, maxDecimals = 4): string {
  if (!Number.isFinite(value)) return '0';
  const normalized = Math.abs(value) < 1e-12 ? 0 : value;
  if (normalized === 0) return '0';

  const abs = Math.abs(normalized);

  if (abs >= 1e12 || abs < 1e-6) {
    return normalized.toExponential(3).replace(/\.?0+e/, 'e');
  }

  const decimals = abs < 0.001 ? Math.max(maxDecimals, 6) : maxDecimals;
  const fixed = normalized.toFixed(decimals);
  const trimmed = fixed.includes('.') ? fixed.replace(/\.?0+$/, '') : fixed;

  const [intPart, fracPart] = trimmed.split('.');
  const formattedInt = Number(intPart).toLocaleString('en-US');

  return fracPart !== undefined ? `${formattedInt}.${fracPart}` : formattedInt;
}

/**
 * Safely parses a user input string into a finite number, returning null if empty or invalid.
 */
export function parseNumericInput(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '' || cleaned === '-' || cleaned === '.' || cleaned === '-.') {
    return null;
  }
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

export function getBaseUnitLabel(category: CategoryId): string {
  switch (category) {
    case 'weight':
      return 'g';
    case 'length':
      return 'm';
    case 'volume':
      return 'mL';
    case 'temperature':
      return '°C';
    default:
      return '';
  }
}

/* ==========================================================================
   Number Bases & Roman Numerals
   ========================================================================== */

const ROMAN_MAP: [number, string][] = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
];

const ROMAN_VALUES: Record<string, number> = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

export function toRoman(num: number): string {
  if (!Number.isInteger(num) || num < 1 || num > 3999) {
    return 'Out of range (1–3999)';
  }
  let remaining = num;
  let out = '';
  for (const [val, sym] of ROMAN_MAP) {
    while (remaining >= val) {
      out += sym;
      remaining -= val;
    }
  }
  return out;
}

export function fromRoman(raw: string): number | null {
  const s = raw.trim().toUpperCase();
  if (!s || !/^[IVXLCDM]+$/.test(s)) return null;
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const curr = ROMAN_VALUES[s[i]];
    const next = ROMAN_VALUES[s[i + 1]] ?? 0;
    if (curr < next) {
      total -= curr;
    } else {
      total += curr;
    }
  }
  if (total < 1 || total > 3999) return null;
  return total;
}

export function parseNumberBase(raw: string, base: NumberBaseId): number | null {
  const s = raw.trim();
  if (!s) return null;
  switch (base) {
    case 'dec':
      return /^\d+$/.test(s) ? parseInt(s, 10) : null;
    case 'bin':
      return /^[01]+$/.test(s) ? parseInt(s, 2) : null;
    case 'oct':
      return /^[0-7]+$/.test(s) ? parseInt(s, 8) : null;
    case 'hex':
      return /^[0-9a-fA-F]+$/.test(s) ? parseInt(s, 16) : null;
    case 'roman':
      return fromRoman(s);
  }
}

export function formatNumberBase(value: number, base: NumberBaseId): string {
  if (!Number.isFinite(value) || value < 0 || !Number.isInteger(value)) return '—';
  switch (base) {
    case 'dec':
      return value.toString(10);
    case 'bin':
      return value.toString(2);
    case 'oct':
      return value.toString(8);
    case 'hex':
      return value.toString(16).toUpperCase();
    case 'roman':
      return toRoman(value);
  }
}

/* ==========================================================================
   Cooking Weight ↔ Volume (ingredient-specific)
   ========================================================================== */

export type CookingUnitId = 'g' | 'oz' | 'lb' | 'mL' | 'tsp' | 'tbsp' | 'cup' | 'stick';

export interface CookingUnitDef {
  id: CookingUnitId;
  name: string;
  symbol: string;
  emoji: string;
  kind: 'weight' | 'volume';
  /** For weight: grams per unit. For volume: US cups per unit. */
  factor: number;
}

export const COOKING_UNITS: CookingUnitDef[] = [
  { id: 'cup', name: 'Cup (US)', symbol: 'cup', emoji: '☕', kind: 'volume', factor: 1 },
  { id: 'tbsp', name: 'Tablespoon', symbol: 'tbsp', emoji: '🥣', kind: 'volume', factor: 1 / 16 },
  { id: 'tsp', name: 'Teaspoon', symbol: 'tsp', emoji: '🥄', kind: 'volume', factor: 1 / 48 },
  { id: 'mL', name: 'Milliliter', symbol: 'mL', emoji: '💧', kind: 'volume', factor: 1 / 236.5882365 },
  { id: 'g', name: 'Gram', symbol: 'g', emoji: '🧂', kind: 'weight', factor: 1 },
  { id: 'oz', name: 'Ounce', symbol: 'oz', emoji: '🧀', kind: 'weight', factor: 28.349523125 },
  { id: 'lb', name: 'Pound', symbol: 'lb', emoji: '⚖️', kind: 'weight', factor: 453.59237 },
  { id: 'stick', name: 'Stick of Butter', symbol: 'stick', emoji: '🧈', kind: 'weight', factor: 113.4 },
];

export function convertCooking(
  value: number,
  fromId: CookingUnitId,
  toId: CookingUnitId,
  gramsPerCup: number,
): number {
  if (!Number.isFinite(value)) return 0;
  if (fromId === toId) return value;
  const from = COOKING_UNITS.find((u) => u.id === fromId);
  const to = COOKING_UNITS.find((u) => u.id === toId);
  if (!from || !to) return 0;

  const grams =
    from.kind === 'weight' ? value * from.factor : value * from.factor * gramsPerCup;
  return to.kind === 'weight' ? grams / to.factor : grams / gramsPerCup / to.factor;
}
