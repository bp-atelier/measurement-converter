export interface CookingIngredient {
  id: string;
  name: string;
  emoji: string;
  /** Grams per 1 US cup (236.5882365 mL). */
  gramsPerCup: number;
}

export const COOKING_INGREDIENTS: CookingIngredient[] = [
  { id: 'water', name: 'Water / Milk', emoji: '💧', gramsPerCup: 236.59 },
  { id: 'flour', name: 'All-Purpose Flour', emoji: '🌾', gramsPerCup: 120 },
  { id: 'sugar', name: 'Granulated Sugar', emoji: '🍚', gramsPerCup: 200 },
  { id: 'brown-sugar', name: 'Brown Sugar (packed)', emoji: '🟤', gramsPerCup: 213 },
  { id: 'butter', name: 'Butter', emoji: '🧈', gramsPerCup: 227 },
  { id: 'honey', name: 'Honey / Syrup', emoji: '🍯', gramsPerCup: 340 },
  { id: 'oats', name: 'Rolled Oats', emoji: '🥣', gramsPerCup: 90 },
  { id: 'rice', name: 'Uncooked Rice', emoji: '🍙', gramsPerCup: 185 },
  { id: 'cocoa', name: 'Cocoa Powder', emoji: '🍫', gramsPerCup: 85 },
  { id: 'oil', name: 'Vegetable Oil', emoji: '🫒', gramsPerCup: 218 },
];

export type ShoeRegion = 'US' | 'UK' | 'EU' | 'IN' | 'cm';
export type ShoeGender = 'women' | 'men';

export interface ShoeSizeRow {
  US: string;
  UK: string;
  EU: string;
  IN: string;
  cm: string;
}

export const SHOE_REGIONS: { id: ShoeRegion; label: string }[] = [
  { id: 'US', label: 'US' },
  { id: 'UK', label: 'UK' },
  { id: 'EU', label: 'EU' },
  { id: 'IN', label: 'IN' },
  { id: 'cm', label: 'Foot (cm)' },
];

export const SHOE_SIZE_CHARTS: Record<ShoeGender, ShoeSizeRow[]> = {
  women: [
    { US: '5', UK: '2.5', EU: '35', IN: '2.5', cm: '21.6' },
    { US: '5.5', UK: '3', EU: '35.5', IN: '3', cm: '22.2' },
    { US: '6', UK: '3.5', EU: '36', IN: '3.5', cm: '22.5' },
    { US: '6.5', UK: '4', EU: '37', IN: '4', cm: '23.0' },
    { US: '7', UK: '4.5', EU: '37.5', IN: '4.5', cm: '23.5' },
    { US: '7.5', UK: '5', EU: '38', IN: '5', cm: '23.8' },
    { US: '8', UK: '5.5', EU: '38.5', IN: '5.5', cm: '24.1' },
    { US: '8.5', UK: '6', EU: '39', IN: '6', cm: '24.6' },
    { US: '9', UK: '6.5', EU: '40', IN: '6.5', cm: '25.1' },
    { US: '9.5', UK: '7', EU: '40.5', IN: '7', cm: '25.4' },
    { US: '10', UK: '7.5', EU: '41', IN: '7.5', cm: '25.9' },
    { US: '11', UK: '8.5', EU: '42', IN: '8.5', cm: '26.7' },
    { US: '12', UK: '9.5', EU: '43', IN: '9.5', cm: '27.6' },
  ],
  men: [
    { US: '6', UK: '5.5', EU: '38.5', IN: '5.5', cm: '23.5' },
    { US: '6.5', UK: '6', EU: '39', IN: '6', cm: '24.1' },
    { US: '7', UK: '6', EU: '40', IN: '6', cm: '24.4' },
    { US: '7.5', UK: '6.5', EU: '40.5', IN: '6.5', cm: '24.8' },
    { US: '8', UK: '7', EU: '41', IN: '7', cm: '25.4' },
    { US: '8.5', UK: '7.5', EU: '42', IN: '7.5', cm: '25.7' },
    { US: '9', UK: '8', EU: '42.5', IN: '8', cm: '26.0' },
    { US: '9.5', UK: '8.5', EU: '43', IN: '8.5', cm: '26.7' },
    { US: '10', UK: '9', EU: '44', IN: '9', cm: '27.0' },
    { US: '10.5', UK: '9.5', EU: '44.5', IN: '9.5', cm: '27.3' },
    { US: '11', UK: '10', EU: '45', IN: '10', cm: '27.9' },
    { US: '11.5', UK: '10.5', EU: '45.5', IN: '10.5', cm: '28.3' },
    { US: '12', UK: '11', EU: '46', IN: '11', cm: '28.6' },
    { US: '13', UK: '12', EU: '47.5', IN: '12', cm: '29.4' },
  ],
};

export type NumberBaseId = 'bin' | 'oct' | 'dec' | 'hex' | 'roman';

export interface NumberBaseDef {
  id: NumberBaseId;
  name: string;
  symbol: string;
  emoji: string;
  placeholder: string;
  hint: string;
}

export const NUMBER_BASES: NumberBaseDef[] = [
  { id: 'dec', name: 'Decimal', symbol: 'base 10', emoji: '🔢', placeholder: '42', hint: '0–9' },
  { id: 'bin', name: 'Binary', symbol: 'base 2', emoji: '💾', placeholder: '101010', hint: '0–1' },
  { id: 'oct', name: 'Octal', symbol: 'base 8', emoji: '8️⃣', placeholder: '52', hint: '0–7' },
  { id: 'hex', name: 'Hexadecimal', symbol: 'base 16', emoji: '🧩', placeholder: '2A', hint: '0–9, A–F' },
  { id: 'roman', name: 'Roman', symbol: 'I–MMM', emoji: '🏛️', placeholder: 'XLII', hint: '1 to 3999' },
];
