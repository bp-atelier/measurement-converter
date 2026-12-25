export type CategoryGroupId =
  | 'everyday'
  | 'engineering'
  | 'digital'
  | 'science'
  | 'lifestyle';

export type CategoryId =
  // Everyday Essentials
  | 'weight'
  | 'length'
  | 'volume'
  | 'area'
  | 'temperature'
  | 'time'
  // Engineering, Physics & Mechanics
  | 'speed'
  | 'pressure'
  | 'energy'
  | 'power'
  | 'force'
  | 'torque'
  | 'angle'
  | 'frequency'
  | 'density'
  | 'flow'
  | 'viscosity'
  // Digital & Computing
  | 'dataStorage'
  | 'dataSpeed'
  | 'numberBase'
  // Electricity, Light & Chemistry
  | 'voltage'
  | 'current'
  | 'resistance'
  | 'charge'
  | 'capacitance'
  | 'inductance'
  | 'magneticField'
  | 'magneticFlux'
  | 'illuminance'
  | 'luminousFlux'
  | 'luminousIntensity'
  | 'radiationActivity'
  | 'radiationDose'
  | 'absorbedDose'
  | 'amount'
  | 'molarity'
  | 'concentration'
  // Practical & Lifestyle
  | 'fuelEconomy'
  | 'currency'
  | 'cooking'
  | 'typography'
  | 'shoeSize';

export interface CategoryGroup {
  id: CategoryGroupId;
  label: string;
  emoji: string;
}

export const CATEGORY_GROUPS: CategoryGroup[] = [
  { id: 'everyday', label: 'Everyday Essentials', emoji: '✨' },
  { id: 'engineering', label: 'Engineering & Physics', emoji: '⚙️' },
  { id: 'digital', label: 'Digital & Computing', emoji: '💻' },
  { id: 'science', label: 'Electricity, Light & Chem', emoji: '🔬' },
  { id: 'lifestyle', label: 'Practical & Lifestyle', emoji: '☕' },
];

export type CategoryMode = 'standard' | 'numberBase' | 'cooking' | 'shoeSize';

export interface CategoryDefinition {
  id: CategoryId;
  group: CategoryGroupId;
  label: string;
  shortLabel?: string;
  emoji: string;
  baseUnitId: string;
  defaultSourceId: string;
  defaultTargetId: string;
  defaultValue: string;
  mode?: CategoryMode;
  note?: string;
}

export interface UnitDefinition {
  id: string;
  category: CategoryId;
  name: string;
  plural: string;
  symbol: string;
  emoji: string;
  /** Factor to convert 1 unit into the category base unit (ignored for temperature/fuel/special). */
  toBaseFactor?: number;
  keywords?: string[];
}

export const QUICK_CATEGORY_IDS: CategoryId[] = [
  'weight',
  'length',
  'volume',
  'temperature',
];

export const CATEGORIES: CategoryDefinition[] = [
  // Everyday Essentials
  { id: 'weight', group: 'everyday', label: 'Weight & Mass', shortLabel: 'Weight', emoji: '⚖️', baseUnitId: 'g', defaultSourceId: 'g', defaultTargetId: 'oz', defaultValue: '250' },
  { id: 'length', group: 'everyday', label: 'Length & Distance', shortLabel: 'Length', emoji: '📏', baseUnitId: 'm', defaultSourceId: 'cm', defaultTargetId: 'in', defaultValue: '100' },
  { id: 'volume', group: 'everyday', label: 'Volume & Capacity', shortLabel: 'Volume', emoji: '🫗', baseUnitId: 'mL', defaultSourceId: 'mL', defaultTargetId: 'cup', defaultValue: '500' },
  { id: 'temperature', group: 'everyday', label: 'Temperature', shortLabel: 'Temp', emoji: '🌡️', baseUnitId: 'C', defaultSourceId: 'C', defaultTargetId: 'F', defaultValue: '22' },
  { id: 'area', group: 'everyday', label: 'Area & Land', emoji: '🗺️', baseUnitId: 'm2', defaultSourceId: 'm2', defaultTargetId: 'ft2', defaultValue: '100' },
  { id: 'time', group: 'everyday', label: 'Time', emoji: '⏳', baseUnitId: 's', defaultSourceId: 'hr', defaultTargetId: 'min', defaultValue: '1.5' },

  // Engineering, Physics & Mechanics
  { id: 'speed', group: 'engineering', label: 'Speed & Velocity', emoji: '🚀', baseUnitId: 'mps', defaultSourceId: 'kmh', defaultTargetId: 'mph', defaultValue: '100' },
  { id: 'pressure', group: 'engineering', label: 'Pressure', emoji: '🧭', baseUnitId: 'Pa', defaultSourceId: 'bar', defaultTargetId: 'psi', defaultValue: '2.5' },
  { id: 'energy', group: 'engineering', label: 'Energy & Work', emoji: '⚡', baseUnitId: 'J', defaultSourceId: 'kcal', defaultTargetId: 'kJ', defaultValue: '250' },
  { id: 'power', group: 'engineering', label: 'Power', emoji: '🔌', baseUnitId: 'W', defaultSourceId: 'hp', defaultTargetId: 'kW', defaultValue: '150' },
  { id: 'force', group: 'engineering', label: 'Force', emoji: '🧲', baseUnitId: 'N', defaultSourceId: 'N', defaultTargetId: 'lbf', defaultValue: '100' },
  { id: 'torque', group: 'engineering', label: 'Torque', emoji: '🔧', baseUnitId: 'Nm', defaultSourceId: 'Nm', defaultTargetId: 'lbfft', defaultValue: '50' },
  { id: 'angle', group: 'engineering', label: 'Angles', emoji: '📐', baseUnitId: 'deg', defaultSourceId: 'deg', defaultTargetId: 'rad', defaultValue: '90' },
  { id: 'frequency', group: 'engineering', label: 'Frequency', emoji: '〰️', baseUnitId: 'Hz', defaultSourceId: 'MHz', defaultTargetId: 'kHz', defaultValue: '2.4' },
  { id: 'density', group: 'engineering', label: 'Density', emoji: '🪨', baseUnitId: 'kgm3', defaultSourceId: 'gcm3', defaultTargetId: 'lbft3', defaultValue: '1' },
  { id: 'flow', group: 'engineering', label: 'Flow Rate', emoji: '🌊', baseUnitId: 'Lmin', defaultSourceId: 'Lmin', defaultTargetId: 'gpmUS', defaultValue: '10' },
  { id: 'viscosity', group: 'engineering', label: 'Viscosity', emoji: '🍯', baseUnitId: 'Pas', defaultSourceId: 'cP', defaultTargetId: 'Pas', defaultValue: '100' },

  // Digital & Computing
  { id: 'dataStorage', group: 'digital', label: 'Data Storage', emoji: '💾', baseUnitId: 'byte', defaultSourceId: 'GB', defaultTargetId: 'GiB', defaultValue: '512' },
  { id: 'dataSpeed', group: 'digital', label: 'Data Transfer Speed', emoji: '📶', baseUnitId: 'bps', defaultSourceId: 'Mbps', defaultTargetId: 'MBps', defaultValue: '100' },
  { id: 'numberBase', group: 'digital', label: 'Number Bases & Roman', emoji: '🔢', baseUnitId: 'dec', defaultSourceId: 'dec', defaultTargetId: 'hex', defaultValue: '42', mode: 'numberBase', note: 'Supports Binary, Octal, Decimal, Hexadecimal & Roman numerals (1–3999).' },

  // Electricity, Light & Chemistry
  { id: 'voltage', group: 'science', label: 'Voltage', emoji: '⚡', baseUnitId: 'V', defaultSourceId: 'V', defaultTargetId: 'mV', defaultValue: '5' },
  { id: 'current', group: 'science', label: 'Electric Current', emoji: '🔋', baseUnitId: 'A', defaultSourceId: 'A', defaultTargetId: 'mA', defaultValue: '2' },
  { id: 'resistance', group: 'science', label: 'Resistance', emoji: '🎛️', baseUnitId: 'ohm', defaultSourceId: 'kohm', defaultTargetId: 'ohm', defaultValue: '4.7' },
  { id: 'charge', group: 'science', label: 'Electric Charge', emoji: '✨', baseUnitId: 'C_charge', defaultSourceId: 'Ah', defaultTargetId: 'C_charge', defaultValue: '1' },
  { id: 'capacitance', group: 'science', label: 'Capacitance', emoji: '🧪', baseUnitId: 'F_cap', defaultSourceId: 'uF', defaultTargetId: 'nF', defaultValue: '10' },
  { id: 'inductance', group: 'science', label: 'Inductance', emoji: '🌀', baseUnitId: 'H', defaultSourceId: 'mH', defaultTargetId: 'uH', defaultValue: '1' },
  { id: 'magneticField', group: 'science', label: 'Magnetic Field', emoji: '🧲', baseUnitId: 'T', defaultSourceId: 'T', defaultTargetId: 'G_mag', defaultValue: '1' },
  { id: 'magneticFlux', group: 'science', label: 'Magnetic Flux', emoji: '🌐', baseUnitId: 'Wb', defaultSourceId: 'Wb', defaultTargetId: 'Mx', defaultValue: '1' },
  { id: 'illuminance', group: 'science', label: 'Illuminance', emoji: '💡', baseUnitId: 'lux', defaultSourceId: 'lux', defaultTargetId: 'fc', defaultValue: '500' },
  { id: 'luminousFlux', group: 'science', label: 'Luminous Flux', emoji: '🔆', baseUnitId: 'lm', defaultSourceId: 'lm', defaultTargetId: 'klm', defaultValue: '800' },
  { id: 'luminousIntensity', group: 'science', label: 'Luminous Intensity', emoji: '🕯️', baseUnitId: 'cd', defaultSourceId: 'cd', defaultTargetId: 'mcd', defaultValue: '1' },
  { id: 'radiationActivity', group: 'science', label: 'Radioactivity', emoji: '☢️', baseUnitId: 'Bq', defaultSourceId: 'Ci', defaultTargetId: 'MBq', defaultValue: '1' },
  { id: 'radiationDose', group: 'science', label: 'Radiation Dose', emoji: '🛡️', baseUnitId: 'Sv', defaultSourceId: 'mSv', defaultTargetId: 'mrem', defaultValue: '1' },
  { id: 'absorbedDose', group: 'science', label: 'Absorbed Dose', emoji: '⚛️', baseUnitId: 'Gy', defaultSourceId: 'Gy', defaultTargetId: 'rad_dose', defaultValue: '1' },
  { id: 'amount', group: 'science', label: 'Amount (Moles)', emoji: '🧬', baseUnitId: 'mol', defaultSourceId: 'mol', defaultTargetId: 'mmol', defaultValue: '0.5' },
  { id: 'molarity', group: 'science', label: 'Molarity', emoji: '🧫', baseUnitId: 'molL', defaultSourceId: 'molL', defaultTargetId: 'mmolL', defaultValue: '1' },
  { id: 'concentration', group: 'science', label: 'PPM / PPB', emoji: '💧', baseUnitId: 'ppm', defaultSourceId: 'ppm', defaultTargetId: 'ppb', defaultValue: '1' },

  // Practical & Lifestyle
  { id: 'fuelEconomy', group: 'lifestyle', label: 'Fuel Economy', emoji: '⛽', baseUnitId: 'kmL', defaultSourceId: 'kmL', defaultTargetId: 'L100km', defaultValue: '15', note: 'Supports inverse conversion between L/100km and km/L or mpg.' },
  { id: 'currency', group: 'lifestyle', label: 'Currency (Offline)', emoji: '💱', baseUnitId: 'USD', defaultSourceId: 'USD', defaultTargetId: 'INR', defaultValue: '100', note: 'Offline approximate reference rates (static snapshot — zero network calls).' },
  { id: 'cooking', group: 'lifestyle', label: 'Cooking & Baking', emoji: '🧁', baseUnitId: 'g', defaultSourceId: 'cook_cup', defaultTargetId: 'cook_g', defaultValue: '1', mode: 'cooking', note: 'Ingredient-specific weight ↔ volume conversion (US cups & butter sticks).' },
  { id: 'typography', group: 'lifestyle', label: 'Typography & CSS', emoji: 'Aa', baseUnitId: 'px', defaultSourceId: 'px', defaultTargetId: 'rem', defaultValue: '16', note: 'Uses standard web defaults: 96 dpi and 16px root font size.' },
  { id: 'shoeSize', group: 'lifestyle', label: 'Shoe Sizes', emoji: '👟', baseUnitId: 'US', defaultSourceId: 'US', defaultTargetId: 'EU', defaultValue: '8', mode: 'shoeSize', note: 'Approximate standard lookup chart for Men’s & Women’s sizes.' },
];

export const UNITS: UnitDefinition[] = [
  // Weight & Mass (base: g)
  { id: 'mg', category: 'weight', name: 'Milligram', plural: 'Milligrams', symbol: 'mg', emoji: '🪶', toBaseFactor: 0.001, keywords: ['milligram'] },
  { id: 'g', category: 'weight', name: 'Gram', plural: 'Grams', symbol: 'g', emoji: '🧂', toBaseFactor: 1, keywords: ['gram', 'metric'] },
  { id: 'kg', category: 'weight', name: 'Kilogram', plural: 'Kilograms', symbol: 'kg', emoji: '🧱', toBaseFactor: 1000, keywords: ['kilo', 'metric'] },
  { id: 't', category: 'weight', name: 'Metric Tonne', plural: 'Metric Tonnes', symbol: 't', emoji: '🐘', toBaseFactor: 1_000_000, keywords: ['tonne', 'ton'] },
  { id: 'oz', category: 'weight', name: 'Ounce', plural: 'Ounces', symbol: 'oz', emoji: '🧀', toBaseFactor: 28.349523125, keywords: ['imperial', 'us'] },
  { id: 'lb', category: 'weight', name: 'Pound', plural: 'Pounds', symbol: 'lb', emoji: '🏋️', toBaseFactor: 453.59237, keywords: ['lbs', 'imperial'] },
  { id: 'st', category: 'weight', name: 'Stone', plural: 'Stones', symbol: 'st', emoji: '🪨', toBaseFactor: 6350.29318, keywords: ['uk', 'british'] },
  { id: 'short_ton', category: 'weight', name: 'Short Ton (US)', plural: 'Short Tons', symbol: 'ton US', emoji: '🚚', toBaseFactor: 907_184.74, keywords: ['us ton'] },
  { id: 'long_ton', category: 'weight', name: 'Long Ton (UK)', plural: 'Long Tons', symbol: 'ton UK', emoji: '🚢', toBaseFactor: 1_016_046.9088, keywords: ['uk ton', 'imperial'] },
  { id: 'ozt', category: 'weight', name: 'Troy Ounce', plural: 'Troy Ounces', symbol: 'oz t', emoji: '🪙', toBaseFactor: 31.1034768, keywords: ['gold', 'silver', 'troy'] },

  // Length & Distance (base: m)
  { id: 'nm', category: 'length', name: 'Nanometer', plural: 'Nanometers', symbol: 'nm', emoji: '🧬', toBaseFactor: 1e-9, keywords: ['nano'] },
  { id: 'um', category: 'length', name: 'Micrometer', plural: 'Micrometers', symbol: 'µm', emoji: '🔬', toBaseFactor: 1e-6, keywords: ['micron', 'micro'] },
  { id: 'mm', category: 'length', name: 'Millimeter', plural: 'Millimeters', symbol: 'mm', emoji: '🪡', toBaseFactor: 0.001 },
  { id: 'cm', category: 'length', name: 'Centimeter', plural: 'Centimeters', symbol: 'cm', emoji: '📐', toBaseFactor: 0.01 },
  { id: 'm', category: 'length', name: 'Meter', plural: 'Meters', symbol: 'm', emoji: '📏', toBaseFactor: 1 },
  { id: 'km', category: 'length', name: 'Kilometer', plural: 'Kilometers', symbol: 'km', emoji: '🛣️', toBaseFactor: 1000 },
  { id: 'in', category: 'length', name: 'Inch', plural: 'Inches', symbol: 'in', emoji: '📎', toBaseFactor: 0.0254 },
  { id: 'ft', category: 'length', name: 'Foot', plural: 'Feet', symbol: 'ft', emoji: '🦶', toBaseFactor: 0.3048 },
  { id: 'yd', category: 'length', name: 'Yard', plural: 'Yards', symbol: 'yd', emoji: '🏈', toBaseFactor: 0.9144 },
  { id: 'mi', category: 'length', name: 'Mile', plural: 'Miles', symbol: 'mi', emoji: '🚗', toBaseFactor: 1609.344 },
  { id: 'nmi', category: 'length', name: 'Nautical Mile', plural: 'Nautical Miles', symbol: 'nmi', emoji: '⛵', toBaseFactor: 1852 },
  { id: 'ly', category: 'length', name: 'Light-Year', plural: 'Light-Years', symbol: 'ly', emoji: '✨', toBaseFactor: 9.4607304725808e15, keywords: ['space', 'astronomy'] },

  // Volume & Capacity (base: mL)
  { id: 'mL', category: 'volume', name: 'Milliliter', plural: 'Milliliters', symbol: 'mL', emoji: '💧', toBaseFactor: 1 },
  { id: 'cm3', category: 'volume', name: 'Cubic Centimeter', plural: 'Cubic Centimeters', symbol: 'cm³', emoji: '🧊', toBaseFactor: 1, keywords: ['cc'] },
  { id: 'L', category: 'volume', name: 'Liter', plural: 'Liters', symbol: 'L', emoji: '🧴', toBaseFactor: 1000 },
  { id: 'm3', category: 'volume', name: 'Cubic Meter', plural: 'Cubic Meters', symbol: 'm³', emoji: '📦', toBaseFactor: 1_000_000 },
  { id: 'in3', category: 'volume', name: 'Cubic Inch', plural: 'Cubic Inches', symbol: 'in³', emoji: '🎲', toBaseFactor: 16.387064 },
  { id: 'ft3', category: 'volume', name: 'Cubic Foot', plural: 'Cubic Feet', symbol: 'ft³', emoji: '🗄️', toBaseFactor: 28_316.846592 },
  { id: 'tsp', category: 'volume', name: 'Teaspoon (US)', plural: 'Teaspoons', symbol: 'tsp', emoji: '🥄', toBaseFactor: 4.92892159375 },
  { id: 'tbsp', category: 'volume', name: 'Tablespoon (US)', plural: 'Tablespoons', symbol: 'tbsp', emoji: '🥣', toBaseFactor: 14.78676478125 },
  { id: 'floz', category: 'volume', name: 'Fluid Ounce (US)', plural: 'Fluid Ounces (US)', symbol: 'fl oz', emoji: '🥤', toBaseFactor: 29.5735295625 },
  { id: 'floz_uk', category: 'volume', name: 'Fluid Ounce (UK)', plural: 'Fluid Ounces (UK)', symbol: 'fl oz UK', emoji: '🫖', toBaseFactor: 28.4130625 },
  { id: 'cup', category: 'volume', name: 'Cup (US)', plural: 'Cups (US)', symbol: 'cup', emoji: '☕', toBaseFactor: 236.5882365 },
  { id: 'cup_uk', category: 'volume', name: 'Cup (UK)', plural: 'Cups (UK)', symbol: 'cup UK', emoji: '🍵', toBaseFactor: 284.130625 },
  { id: 'pt', category: 'volume', name: 'Pint (US)', plural: 'Pints (US)', symbol: 'pt US', emoji: '🥛', toBaseFactor: 473.176473 },
  { id: 'pt_uk', category: 'volume', name: 'Pint (UK)', plural: 'Pints (UK)', symbol: 'pt UK', emoji: '🍺', toBaseFactor: 568.26125 },
  { id: 'qt', category: 'volume', name: 'Quart (US)', plural: 'Quarts (US)', symbol: 'qt US', emoji: '🫙', toBaseFactor: 946.352946 },
  { id: 'qt_uk', category: 'volume', name: 'Quart (UK)', plural: 'Quarts (UK)', symbol: 'qt UK', emoji: '🫗', toBaseFactor: 1136.5225 },
  { id: 'gal', category: 'volume', name: 'Gallon (US)', plural: 'Gallons (US)', symbol: 'gal US', emoji: '🪣', toBaseFactor: 3785.411784 },
  { id: 'gal_uk', category: 'volume', name: 'Gallon (UK)', plural: 'Gallons (UK)', symbol: 'gal UK', emoji: '🛢️', toBaseFactor: 4546.09 },

  // Area & Land (base: m²)
  { id: 'mm2', category: 'area', name: 'Square Millimeter', plural: 'Square Millimeters', symbol: 'mm²', emoji: '▪', toBaseFactor: 1e-6 },
  { id: 'cm2', category: 'area', name: 'Square Centimeter', plural: 'Square Centimeters', symbol: 'cm²', emoji: '▫️', toBaseFactor: 1e-4 },
  { id: 'm2', category: 'area', name: 'Square Meter', plural: 'Square Meters', symbol: 'm²', emoji: '🟩', toBaseFactor: 1 },
  { id: 'km2', category: 'area', name: 'Square Kilometer', plural: 'Square Kilometers', symbol: 'km²', emoji: '🗺️', toBaseFactor: 1_000_000 },
  { id: 'in2', category: 'area', name: 'Square Inch', plural: 'Square Inches', symbol: 'in²', emoji: '◻️', toBaseFactor: 0.00064516 },
  { id: 'ft2', category: 'area', name: 'Square Foot', plural: 'Square Feet', symbol: 'ft²', emoji: '🏠', toBaseFactor: 0.09290304 },
  { id: 'yd2', category: 'area', name: 'Square Yard', plural: 'Square Yards', symbol: 'yd²', emoji: '🧺', toBaseFactor: 0.83612736 },
  { id: 'mi2', category: 'area', name: 'Square Mile', plural: 'Square Miles', symbol: 'mi²', emoji: '🌄', toBaseFactor: 2_589_988.110336 },
  { id: 'acre', category: 'area', name: 'Acre', plural: 'Acres', symbol: 'ac', emoji: '🌾', toBaseFactor: 4046.8564224 },
  { id: 'hectare', category: 'area', name: 'Hectare', plural: 'Hectares', symbol: 'ha', emoji: '🌳', toBaseFactor: 10_000 },
  { id: 'guntha', category: 'area', name: 'Guntha (India)', plural: 'Gunthas', symbol: 'guntha', emoji: '🇮🇳', toBaseFactor: 101.17141056, keywords: ['india', 'land', 'gunta'] },
  { id: 'bigha', category: 'area', name: 'Bigha (Standard)', plural: 'Bighas', symbol: 'bigha', emoji: '🏡', toBaseFactor: 2529.285264, keywords: ['india', 'land', 'pakka'] },

  // Temperature (base: °C)
  { id: 'C', category: 'temperature', name: 'Celsius', plural: 'Degrees Celsius', symbol: '°C', emoji: '🌤️' },
  { id: 'F', category: 'temperature', name: 'Fahrenheit', plural: 'Degrees Fahrenheit', symbol: '°F', emoji: '☀️' },
  { id: 'K', category: 'temperature', name: 'Kelvin', plural: 'Kelvin', symbol: 'K', emoji: '🔬' },
  { id: 'R', category: 'temperature', name: 'Rankine', plural: 'Degrees Rankine', symbol: '°R', emoji: '🧪', keywords: ['engineering', 'absolute'] },

  // Time (base: s)
  { id: 'ns', category: 'time', name: 'Nanosecond', plural: 'Nanoseconds', symbol: 'ns', emoji: '⚡', toBaseFactor: 1e-9 },
  { id: 'us', category: 'time', name: 'Microsecond', plural: 'Microseconds', symbol: 'µs', emoji: '✨', toBaseFactor: 1e-6 },
  { id: 'ms', category: 'time', name: 'Millisecond', plural: 'Milliseconds', symbol: 'ms', emoji: '⏱️', toBaseFactor: 0.001 },
  { id: 's', category: 'time', name: 'Second', plural: 'Seconds', symbol: 's', emoji: '⏲️', toBaseFactor: 1 },
  { id: 'min', category: 'time', name: 'Minute', plural: 'Minutes', symbol: 'min', emoji: '🕐', toBaseFactor: 60 },
  { id: 'hr', category: 'time', name: 'Hour', plural: 'Hours', symbol: 'h', emoji: '🕰️', toBaseFactor: 3600 },
  { id: 'day', category: 'time', name: 'Day', plural: 'Days', symbol: 'd', emoji: '☀️', toBaseFactor: 86_400 },
  { id: 'wk', category: 'time', name: 'Week', plural: 'Weeks', symbol: 'wk', emoji: '📅', toBaseFactor: 604_800 },
  { id: 'mo', category: 'time', name: 'Month (30.44d avg)', plural: 'Months', symbol: 'mo', emoji: '🌙', toBaseFactor: 2_629_746 },
  { id: 'yr', category: 'time', name: 'Year (365.24d)', plural: 'Years', symbol: 'yr', emoji: '🎂', toBaseFactor: 31_556_952 },
  { id: 'decade', category: 'time', name: 'Decade', plural: 'Decades', symbol: 'dec', emoji: '🗓️', toBaseFactor: 315_569_520 },
  { id: 'century', category: 'time', name: 'Century', plural: 'Centuries', symbol: 'c', emoji: '🏛️', toBaseFactor: 3_155_695_200 },

  // Speed & Velocity (base: m/s)
  { id: 'mps', category: 'speed', name: 'Meters / second', plural: 'Meters per second', symbol: 'm/s', emoji: '🏃', toBaseFactor: 1 },
  { id: 'kmh', category: 'speed', name: 'Kilometers / hour', plural: 'Kilometers per hour', symbol: 'km/h', emoji: '🚙', toBaseFactor: 1 / 3.6 },
  { id: 'mph', category: 'speed', name: 'Miles / hour', plural: 'Miles per hour', symbol: 'mph', emoji: '🏎️', toBaseFactor: 0.44704 },
  { id: 'fps', category: 'speed', name: 'Feet / second', plural: 'Feet per second', symbol: 'ft/s', emoji: '👟', toBaseFactor: 0.3048 },
  { id: 'knot', category: 'speed', name: 'Knot', plural: 'Knots', symbol: 'kn', emoji: '⛵', toBaseFactor: 1852 / 3600 },
  { id: 'mach', category: 'speed', name: 'Mach (sea level)', plural: 'Mach', symbol: 'M', emoji: '✈️', toBaseFactor: 343 },

  // Pressure (base: Pa)
  { id: 'Pa', category: 'pressure', name: 'Pascal', plural: 'Pascals', symbol: 'Pa', emoji: '💨', toBaseFactor: 1 },
  { id: 'kPa', category: 'pressure', name: 'Kilopascal', plural: 'Kilopascals', symbol: 'kPa', emoji: '🌡️', toBaseFactor: 1000 },
  { id: 'MPa', category: 'pressure', name: 'Megapascal', plural: 'Megapascals', symbol: 'MPa', emoji: '🗜️', toBaseFactor: 1_000_000 },
  { id: 'bar', category: 'pressure', name: 'Bar', plural: 'Bars', symbol: 'bar', emoji: '🎈', toBaseFactor: 100_000 },
  { id: 'mbar', category: 'pressure', name: 'Millibar / hPa', plural: 'Millibars', symbol: 'mbar', emoji: '🌦️', toBaseFactor: 100 },
  { id: 'psi', category: 'pressure', name: 'PSI', plural: 'PSI', symbol: 'psi', emoji: '🛞', toBaseFactor: 6894.757293168 },
  { id: 'atm', category: 'pressure', name: 'Atmosphere', plural: 'Atmospheres', symbol: 'atm', emoji: '🌍', toBaseFactor: 101_325 },
  { id: 'torr', category: 'pressure', name: 'Torr', plural: 'Torr', symbol: 'Torr', emoji: '🧪', toBaseFactor: 101_325 / 760 },
  { id: 'mmHg', category: 'pressure', name: 'mm of Mercury', plural: 'mmHg', symbol: 'mmHg', emoji: '🩺', toBaseFactor: 133.322387415 },
  { id: 'inHg', category: 'pressure', name: 'Inches of Mercury', plural: 'inHg', symbol: 'inHg', emoji: '🧭', toBaseFactor: 3386.389 },

  // Energy & Work (base: J)
  { id: 'J', category: 'energy', name: 'Joule', plural: 'Joules', symbol: 'J', emoji: '⚡', toBaseFactor: 1 },
  { id: 'kJ', category: 'energy', name: 'Kilojoule', plural: 'Kilojoules', symbol: 'kJ', emoji: '🔋', toBaseFactor: 1000 },
  { id: 'cal', category: 'energy', name: 'Calorie (small)', plural: 'Calories', symbol: 'cal', emoji: '🔥', toBaseFactor: 4.184 },
  { id: 'kcal', category: 'energy', name: 'Kilocalorie (Food)', plural: 'Kilocalories', symbol: 'kcal', emoji: '🍎', toBaseFactor: 4184 },
  { id: 'Wh', category: 'energy', name: 'Watt-hour', plural: 'Watt-hours', symbol: 'Wh', emoji: '💡', toBaseFactor: 3600 },
  { id: 'kWh', category: 'energy', name: 'Kilowatt-hour', plural: 'Kilowatt-hours', symbol: 'kWh', emoji: '🏠', toBaseFactor: 3_600_000 },
  { id: 'BTU', category: 'energy', name: 'BTU (IT)', plural: 'BTU', symbol: 'BTU', emoji: '♨️', toBaseFactor: 1055.05585262 },
  { id: 'ftlbf', category: 'energy', name: 'Foot-pound', plural: 'Foot-pounds', symbol: 'ft·lbf', emoji: '🛠️', toBaseFactor: 1.3558179483314 },

  // Power (base: W)
  { id: 'W', category: 'power', name: 'Watt', plural: 'Watts', symbol: 'W', emoji: '💡', toBaseFactor: 1 },
  { id: 'kW', category: 'power', name: 'Kilowatt', plural: 'Kilowatts', symbol: 'kW', emoji: '⚡', toBaseFactor: 1000 },
  { id: 'MW', category: 'power', name: 'Megawatt', plural: 'Megawatts', symbol: 'MW', emoji: '🏭', toBaseFactor: 1_000_000 },
  { id: 'hp', category: 'power', name: 'Horsepower (Mech)', plural: 'Horsepower', symbol: 'hp', emoji: '🐎', toBaseFactor: 745.6998715822702 },
  { id: 'hp_metric', category: 'power', name: 'Horsepower (Metric)', plural: 'Metric hp', symbol: 'PS', emoji: '🏎️', toBaseFactor: 735.49875 },
  { id: 'BTUh', category: 'power', name: 'BTU / hour', plural: 'BTU/h', symbol: 'BTU/h', emoji: '❄️', toBaseFactor: 0.293071070172222 },
  { id: 'ftlbs', category: 'power', name: 'Foot-pounds / s', plural: 'ft·lbf/s', symbol: 'ft·lbf/s', emoji: '⚙️', toBaseFactor: 1.3558179483314 },

  // Force (base: N)
  { id: 'N', category: 'force', name: 'Newton', plural: 'Newtons', symbol: 'N', emoji: '🍎', toBaseFactor: 1 },
  { id: 'kN', category: 'force', name: 'Kilonewton', plural: 'Kilonewtons', symbol: 'kN', emoji: '🏗️', toBaseFactor: 1000 },
  { id: 'lbf', category: 'force', name: 'Pound-force', plural: 'Pound-force', symbol: 'lbf', emoji: '💪', toBaseFactor: 4.4482216152605 },
  { id: 'kgf', category: 'force', name: 'Kilogram-force', plural: 'Kilogram-force', symbol: 'kgf', emoji: '⚖️', toBaseFactor: 9.80665 },
  { id: 'dyn', category: 'force', name: 'Dyne', plural: 'Dynes', symbol: 'dyn', emoji: '🔬', toBaseFactor: 1e-5 },

  // Torque (base: N·m)
  { id: 'Nm', category: 'torque', name: 'Newton-meter', plural: 'Newton-meters', symbol: 'N·m', emoji: '🔧', toBaseFactor: 1 },
  { id: 'kNm', category: 'torque', name: 'Kilonewton-meter', plural: 'Kilonewton-meters', symbol: 'kN·m', emoji: '🔩', toBaseFactor: 1000 },
  { id: 'lbfft', category: 'torque', name: 'Pound-force foot', plural: 'Pound-force feet', symbol: 'lbf·ft', emoji: '🛞', toBaseFactor: 1.3558179483314 },
  { id: 'lbfin', category: 'torque', name: 'Pound-force inch', plural: 'Pound-force inches', symbol: 'lbf·in', emoji: '🪛', toBaseFactor: 0.11298482902762 },
  { id: 'kgfm', category: 'torque', name: 'Kilogram-force meter', plural: 'kgf·m', symbol: 'kgf·m', emoji: '⚙️', toBaseFactor: 9.80665 },

  // Angles (base: deg)
  { id: 'deg', category: 'angle', name: 'Degree', plural: 'Degrees', symbol: '°', emoji: '📐', toBaseFactor: 1 },
  { id: 'rad', category: 'angle', name: 'Radian', plural: 'Radians', symbol: 'rad', emoji: 'π', toBaseFactor: 180 / Math.PI },
  { id: 'grad', category: 'angle', name: 'Gradian', plural: 'Gradians', symbol: 'gon', emoji: '🧭', toBaseFactor: 0.9 },
  { id: 'arcmin', category: 'angle', name: 'Arcminute', plural: 'Arcminutes', symbol: '′', emoji: '🔭', toBaseFactor: 1 / 60 },
  { id: 'arcsec', category: 'angle', name: 'Arcsecond', plural: 'Arcseconds', symbol: '″', emoji: '⭐', toBaseFactor: 1 / 3600 },

  // Frequency (base: Hz)
  { id: 'Hz', category: 'frequency', name: 'Hertz', plural: 'Hertz', symbol: 'Hz', emoji: '〰️', toBaseFactor: 1 },
  { id: 'kHz', category: 'frequency', name: 'Kilohertz', plural: 'Kilohertz', symbol: 'kHz', emoji: '📻', toBaseFactor: 1000 },
  { id: 'MHz', category: 'frequency', name: 'Megahertz', plural: 'Megahertz', symbol: 'MHz', emoji: '📡', toBaseFactor: 1_000_000 },
  { id: 'GHz', category: 'frequency', name: 'Gigahertz', plural: 'Gigahertz', symbol: 'GHz', emoji: '💻', toBaseFactor: 1_000_000_000 },
  { id: 'RPM', category: 'frequency', name: 'Revolutions / min', plural: 'RPM', symbol: 'RPM', emoji: '🔄', toBaseFactor: 1 / 60 },

  // Density (base: kg/m³)
  { id: 'kgm3', category: 'density', name: 'kg / m³', plural: 'kg/m³', symbol: 'kg/m³', emoji: '🧱', toBaseFactor: 1 },
  { id: 'gcm3', category: 'density', name: 'g / cm³', plural: 'g/cm³', symbol: 'g/cm³', emoji: '💧', toBaseFactor: 1000 },
  { id: 'lbft3', category: 'density', name: 'lb / ft³', plural: 'lb/ft³', symbol: 'lb/ft³', emoji: '📦', toBaseFactor: 16.01846337 },
  { id: 'lbin3', category: 'density', name: 'lb / in³', plural: 'lb/in³', symbol: 'lb/in³', emoji: '🪙', toBaseFactor: 27_679.90471 },

  // Flow Rate (base: L/min)
  { id: 'Lmin', category: 'flow', name: 'Liters / minute', plural: 'L/min', symbol: 'L/min', emoji: '🚰', toBaseFactor: 1 },
  { id: 'Ls', category: 'flow', name: 'Liters / second', plural: 'L/s', symbol: 'L/s', emoji: '💦', toBaseFactor: 60 },
  { id: 'm3s', category: 'flow', name: 'm³ / second', plural: 'm³/s', symbol: 'm³/s', emoji: '🌊', toBaseFactor: 60_000 },
  { id: 'm3h', category: 'flow', name: 'm³ / hour', plural: 'm³/h', symbol: 'm³/h', emoji: '🔄', toBaseFactor: 1000 / 60 },
  { id: 'gpmUS', category: 'flow', name: 'Gallons/min (US)', plural: 'gpm (US)', symbol: 'gpm US', emoji: '🚿', toBaseFactor: 3.785411784 },
  { id: 'gpmUK', category: 'flow', name: 'Gallons/min (UK)', plural: 'gpm (UK)', symbol: 'gpm UK', emoji: '🪣', toBaseFactor: 4.54609 },

  // Dynamic Viscosity (base: Pa·s)
  { id: 'Pas', category: 'viscosity', name: 'Pascal-second', plural: 'Pa·s', symbol: 'Pa·s', emoji: '🍯', toBaseFactor: 1 },
  { id: 'mPas', category: 'viscosity', name: 'Millipascal-second', plural: 'mPa·s', symbol: 'mPa·s', emoji: '💧', toBaseFactor: 0.001 },
  { id: 'P', category: 'viscosity', name: 'Poise', plural: 'Poise', symbol: 'P', emoji: '🧴', toBaseFactor: 0.1 },
  { id: 'cP', category: 'viscosity', name: 'Centipoise', plural: 'Centipoise', symbol: 'cP', emoji: '🛢️', toBaseFactor: 0.001 },

  // Data Storage (base: byte)
  { id: 'bit', category: 'dataStorage', name: 'Bit', plural: 'Bits', symbol: 'b', emoji: '0️⃣', toBaseFactor: 0.125 },
  { id: 'byte', category: 'dataStorage', name: 'Byte', plural: 'Bytes', symbol: 'B', emoji: '🔹', toBaseFactor: 1 },
  { id: 'KB', category: 'dataStorage', name: 'Kilobyte (1000)', plural: 'Kilobytes', symbol: 'KB', emoji: '📄', toBaseFactor: 1e3 },
  { id: 'MB', category: 'dataStorage', name: 'Megabyte (1000²)', plural: 'Megabytes', symbol: 'MB', emoji: '🖼️', toBaseFactor: 1e6 },
  { id: 'GB', category: 'dataStorage', name: 'Gigabyte (1000³)', plural: 'Gigabytes', symbol: 'GB', emoji: '🎬', toBaseFactor: 1e9 },
  { id: 'TB', category: 'dataStorage', name: 'Terabyte (1000⁴)', plural: 'Terabytes', symbol: 'TB', emoji: '💽', toBaseFactor: 1e12 },
  { id: 'PB', category: 'dataStorage', name: 'Petabyte (1000⁵)', plural: 'Petabytes', symbol: 'PB', emoji: '🗄️', toBaseFactor: 1e15 },
  { id: 'KiB', category: 'dataStorage', name: 'Kibibyte (1024)', plural: 'Kibibytes', symbol: 'KiB', emoji: '📋', toBaseFactor: 1024 },
  { id: 'MiB', category: 'dataStorage', name: 'Mebibyte (1024²)', plural: 'Mebibytes', symbol: 'MiB', emoji: '💾', toBaseFactor: 1024 ** 2 },
  { id: 'GiB', category: 'dataStorage', name: 'Gibibyte (1024³)', plural: 'Gibibytes', symbol: 'GiB', emoji: '🧠', toBaseFactor: 1024 ** 3 },
  { id: 'TiB', category: 'dataStorage', name: 'Tebibyte (1024⁴)', plural: 'Tebibytes', symbol: 'TiB', emoji: '🖥️', toBaseFactor: 1024 ** 4 },

  // Data Transfer Speed (base: bps)
  { id: 'bps', category: 'dataSpeed', name: 'Bits / second', plural: 'bps', symbol: 'bps', emoji: '📡', toBaseFactor: 1 },
  { id: 'Kbps', category: 'dataSpeed', name: 'Kilobits / s', plural: 'Kbps', symbol: 'Kbps', emoji: '📞', toBaseFactor: 1e3 },
  { id: 'Mbps', category: 'dataSpeed', name: 'Megabits / s', plural: 'Mbps', symbol: 'Mbps', emoji: '📶', toBaseFactor: 1e6 },
  { id: 'Gbps', category: 'dataSpeed', name: 'Gigabits / s', plural: 'Gbps', symbol: 'Gbps', emoji: '🚀', toBaseFactor: 1e9 },
  { id: 'Bps', category: 'dataSpeed', name: 'Bytes / second', plural: 'B/s', symbol: 'B/s', emoji: '⬇️', toBaseFactor: 8 },
  { id: 'KBps', category: 'dataSpeed', name: 'Kilobytes / s', plural: 'KB/s', symbol: 'KB/s', emoji: '📥', toBaseFactor: 8e3 },
  { id: 'MBps', category: 'dataSpeed', name: 'Megabytes / s', plural: 'MB/s', symbol: 'MB/s', emoji: '⚡', toBaseFactor: 8e6 },
  { id: 'GBps', category: 'dataSpeed', name: 'Gigabytes / s', plural: 'GB/s', symbol: 'GB/s', emoji: '🏎️', toBaseFactor: 8e9 },

  // Electricity, Light & Chemistry
  { id: 'mV', category: 'voltage', name: 'Millivolt', plural: 'Millivolts', symbol: 'mV', emoji: '🔋', toBaseFactor: 0.001 },
  { id: 'V', category: 'voltage', name: 'Volt', plural: 'Volts', symbol: 'V', emoji: '⚡', toBaseFactor: 1 },
  { id: 'kV', category: 'voltage', name: 'Kilovolt', plural: 'Kilovolts', symbol: 'kV', emoji: '🌩️', toBaseFactor: 1000 },

  { id: 'uA', category: 'current', name: 'Microampere', plural: 'Microamperes', symbol: 'µA', emoji: '🔹', toBaseFactor: 1e-6 },
  { id: 'mA', category: 'current', name: 'Milliampere', plural: 'Milliamperes', symbol: 'mA', emoji: '🔋', toBaseFactor: 0.001 },
  { id: 'A', category: 'current', name: 'Ampere', plural: 'Amperes', symbol: 'A', emoji: '⚡', toBaseFactor: 1 },
  { id: 'kA', category: 'current', name: 'Kiloampere', plural: 'Kiloamperes', symbol: 'kA', emoji: '🏭', toBaseFactor: 1000 },

  { id: 'ohm', category: 'resistance', name: 'Ohm', plural: 'Ohms', symbol: 'Ω', emoji: '🎛️', toBaseFactor: 1 },
  { id: 'kohm', category: 'resistance', name: 'Kiloohm', plural: 'Kiloohms', symbol: 'kΩ', emoji: '🔌', toBaseFactor: 1000 },
  { id: 'Mohm', category: 'resistance', name: 'Megaohm', plural: 'Megaohms', symbol: 'MΩ', emoji: '🛡️', toBaseFactor: 1_000_000 },

  { id: 'uC', category: 'charge', name: 'Microcoulomb', plural: 'Microcoulombs', symbol: 'µC', emoji: '✨', toBaseFactor: 1e-6 },
  { id: 'mC', category: 'charge', name: 'Millicoulomb', plural: 'Millicoulombs', symbol: 'mC', emoji: '⚡', toBaseFactor: 0.001 },
  { id: 'C_charge', category: 'charge', name: 'Coulomb', plural: 'Coulombs', symbol: 'C', emoji: '🔋', toBaseFactor: 1 },
  { id: 'mAh', category: 'charge', name: 'Milliamp-hour', plural: 'mAh', symbol: 'mAh', emoji: '📱', toBaseFactor: 3.6 },
  { id: 'Ah', category: 'charge', name: 'Amp-hour', plural: 'Ah', symbol: 'Ah', emoji: '🚗', toBaseFactor: 3600 },

  { id: 'pF', category: 'capacitance', name: 'Picofarad', plural: 'Picofarads', symbol: 'pF', emoji: '🔹', toBaseFactor: 1e-12 },
  { id: 'nF', category: 'capacitance', name: 'Nanofarad', plural: 'Nanofarads', symbol: 'nF', emoji: '🔸', toBaseFactor: 1e-9 },
  { id: 'uF', category: 'capacitance', name: 'Microfarad', plural: 'Microfarads', symbol: 'µF', emoji: '🧪', toBaseFactor: 1e-6 },
  { id: 'mF', category: 'capacitance', name: 'Millifarad', plural: 'Millifarads', symbol: 'mF', emoji: '⚡', toBaseFactor: 0.001 },
  { id: 'F_cap', category: 'capacitance', name: 'Farad', plural: 'Farads', symbol: 'F', emoji: '🔋', toBaseFactor: 1 },

  { id: 'uH', category: 'inductance', name: 'Microhenry', plural: 'Microhenries', symbol: 'µH', emoji: '🌀', toBaseFactor: 1e-6 },
  { id: 'mH', category: 'inductance', name: 'Millihenry', plural: 'Millihenries', symbol: 'mH', emoji: '🔄', toBaseFactor: 0.001 },
  { id: 'H', category: 'inductance', name: 'Henry', plural: 'Henries', symbol: 'H', emoji: '🧲', toBaseFactor: 1 },

  { id: 'T', category: 'magneticField', name: 'Tesla', plural: 'Tesla', symbol: 'T', emoji: '🧲', toBaseFactor: 1 },
  { id: 'mT', category: 'magneticField', name: 'Millitesla', plural: 'Millitesla', symbol: 'mT', emoji: '🧭', toBaseFactor: 0.001 },
  { id: 'uT', category: 'magneticField', name: 'Microtesla', plural: 'Microtesla', symbol: 'µT', emoji: '🌍', toBaseFactor: 1e-6 },
  { id: 'G_mag', category: 'magneticField', name: 'Gauss', plural: 'Gauss', symbol: 'G', emoji: '✨', toBaseFactor: 1e-4 },

  { id: 'Wb', category: 'magneticFlux', name: 'Weber', plural: 'Webers', symbol: 'Wb', emoji: '🌐', toBaseFactor: 1 },
  { id: 'mWb', category: 'magneticFlux', name: 'Milliweber', plural: 'Milliwebers', symbol: 'mWb', emoji: '🌀', toBaseFactor: 0.001 },
  { id: 'Mx', category: 'magneticFlux', name: 'Maxwell', plural: 'Maxwells', symbol: 'Mx', emoji: '🔹', toBaseFactor: 1e-8 },

  { id: 'lux', category: 'illuminance', name: 'Lux', plural: 'Lux', symbol: 'lx', emoji: '💡', toBaseFactor: 1 },
  { id: 'fc', category: 'illuminance', name: 'Foot-candle', plural: 'Foot-candles', symbol: 'fc', emoji: '🕯️', toBaseFactor: 10.76391041671 },
  { id: 'lm_m2', category: 'illuminance', name: 'Lumen / m²', plural: 'lm/m²', symbol: 'lm/m²', emoji: '☀️', toBaseFactor: 1 },

  { id: 'lm', category: 'luminousFlux', name: 'Lumen', plural: 'Lumens', symbol: 'lm', emoji: '🔆', toBaseFactor: 1 },
  { id: 'klm', category: 'luminousFlux', name: 'Kilolumen', plural: 'Kilolumens', symbol: 'klm', emoji: '💡', toBaseFactor: 1000 },

  { id: 'cd', category: 'luminousIntensity', name: 'Candela', plural: 'Candela', symbol: 'cd', emoji: '🕯️', toBaseFactor: 1 },
  { id: 'mcd', category: 'luminousIntensity', name: 'Millicandela', plural: 'Millicandela', symbol: 'mcd', emoji: '✨', toBaseFactor: 0.001 },

  { id: 'Bq', category: 'radiationActivity', name: 'Becquerel', plural: 'Becquerels', symbol: 'Bq', emoji: '⚛️', toBaseFactor: 1 },
  { id: 'kBq', category: 'radiationActivity', name: 'Kilobecquerel', plural: 'kBq', symbol: 'kBq', emoji: '☢️', toBaseFactor: 1000 },
  { id: 'MBq', category: 'radiationActivity', name: 'Megabecquerel', plural: 'MBq', symbol: 'MBq', emoji: '🧪', toBaseFactor: 1_000_000 },
  { id: 'Ci', category: 'radiationActivity', name: 'Curie', plural: 'Curies', symbol: 'Ci', emoji: '🔬', toBaseFactor: 3.7e10 },
  { id: 'mCi', category: 'radiationActivity', name: 'Millicurie', plural: 'Millicuries', symbol: 'mCi', emoji: '🩺', toBaseFactor: 3.7e7 },
  { id: 'uCi', category: 'radiationActivity', name: 'Microcurie', plural: 'Microcuries', symbol: 'µCi', emoji: '🔹', toBaseFactor: 3.7e4 },

  { id: 'Sv', category: 'radiationDose', name: 'Sievert', plural: 'Sieverts', symbol: 'Sv', emoji: '🛡️', toBaseFactor: 1 },
  { id: 'mSv', category: 'radiationDose', name: 'Millisievert', plural: 'Millisieverts', symbol: 'mSv', emoji: '🩺', toBaseFactor: 0.001 },
  { id: 'uSv', category: 'radiationDose', name: 'Microsievert', plural: 'Microsieverts', symbol: 'µSv', emoji: '✈️', toBaseFactor: 1e-6 },
  { id: 'rem', category: 'radiationDose', name: 'Rem', plural: 'rem', symbol: 'rem', emoji: '⚛️', toBaseFactor: 0.01 },
  { id: 'mrem', category: 'radiationDose', name: 'Millirem', plural: 'mrem', symbol: 'mrem', emoji: '🔹', toBaseFactor: 1e-5 },

  { id: 'Gy', category: 'absorbedDose', name: 'Gray', plural: 'Grays', symbol: 'Gy', emoji: '⚛️', toBaseFactor: 1 },
  { id: 'mGy', category: 'absorbedDose', name: 'Milligray', plural: 'Milligrays', symbol: 'mGy', emoji: '🩺', toBaseFactor: 0.001 },
  { id: 'rad_dose', category: 'absorbedDose', name: 'Rad', plural: 'rad', symbol: 'rad', emoji: '🔬', toBaseFactor: 0.01 },

  { id: 'mol', category: 'amount', name: 'Mole', plural: 'Moles', symbol: 'mol', emoji: '🧬', toBaseFactor: 1 },
  { id: 'mmol', category: 'amount', name: 'Millimole', plural: 'Millimoles', symbol: 'mmol', emoji: '🧪', toBaseFactor: 0.001 },
  { id: 'umol', category: 'amount', name: 'Micromole', plural: 'Micromoles', symbol: 'µmol', emoji: '🔬', toBaseFactor: 1e-6 },

  { id: 'molL', category: 'molarity', name: 'Molar (mol/L)', plural: 'mol/L', symbol: 'M', emoji: '🧫', toBaseFactor: 1 },
  { id: 'mmolL', category: 'molarity', name: 'Millimolar (mM)', plural: 'mM', symbol: 'mM', emoji: '🧪', toBaseFactor: 0.001 },
  { id: 'umolL', category: 'molarity', name: 'Micromolar (µM)', plural: 'µM', symbol: 'µM', emoji: '💧', toBaseFactor: 1e-6 },

  { id: 'ppm', category: 'concentration', name: 'Parts per million', plural: 'ppm', symbol: 'ppm', emoji: '💧', toBaseFactor: 1 },
  { id: 'ppb', category: 'concentration', name: 'Parts per billion', plural: 'ppb', symbol: 'ppb', emoji: '🔬', toBaseFactor: 0.001 },
  { id: 'percent_conc', category: 'concentration', name: 'Percent (%)', plural: 'Percent', symbol: '%', emoji: '📊', toBaseFactor: 10_000 },
  { id: 'mgL', category: 'concentration', name: 'mg / Liter (water)', plural: 'mg/L', symbol: 'mg/L', emoji: '🚰', toBaseFactor: 1 },

  // Fuel Economy (base: km/L, handled with inverse math for L/100km)
  { id: 'kmL', category: 'fuelEconomy', name: 'Kilometers / Liter', plural: 'km/L', symbol: 'km/L', emoji: '🚗', toBaseFactor: 1 },
  { id: 'L100km', category: 'fuelEconomy', name: 'Liters / 100 km', plural: 'L/100km', symbol: 'L/100km', emoji: '⛽', toBaseFactor: 1 },
  { id: 'mpgUS', category: 'fuelEconomy', name: 'Miles / gal (US)', plural: 'mpg (US)', symbol: 'mpg US', emoji: '🇺🇸', toBaseFactor: 0.425143707 },
  { id: 'mpgUK', category: 'fuelEconomy', name: 'Miles / gal (UK)', plural: 'mpg (UK)', symbol: 'mpg UK', emoji: '🇬🇧', toBaseFactor: 0.35400619 },

  // Offline Currency (approx static USD-based reference snapshot)
  { id: 'USD', category: 'currency', name: 'US Dollar', plural: 'US Dollars', symbol: 'USD', emoji: '🇺🇸', toBaseFactor: 1 },
  { id: 'EUR', category: 'currency', name: 'Euro', plural: 'Euros', symbol: 'EUR', emoji: '🇪🇺', toBaseFactor: 1 / 0.92 },
  { id: 'INR', category: 'currency', name: 'Indian Rupee', plural: 'Indian Rupees', symbol: 'INR', emoji: '🇮🇳', toBaseFactor: 1 / 85.0 },
  { id: 'GBP', category: 'currency', name: 'British Pound', plural: 'British Pounds', symbol: 'GBP', emoji: '🇬🇧', toBaseFactor: 1 / 0.79 },
  { id: 'JPY', category: 'currency', name: 'Japanese Yen', plural: 'Japanese Yen', symbol: 'JPY', emoji: '🇯🇵', toBaseFactor: 1 / 156.0 },
  { id: 'CAD', category: 'currency', name: 'Canadian Dollar', plural: 'Canadian Dollars', symbol: 'CAD', emoji: '🇨🇦', toBaseFactor: 1 / 1.43 },
  { id: 'AUD', category: 'currency', name: 'Australian Dollar', plural: 'Australian Dollars', symbol: 'AUD', emoji: '🇦🇺', toBaseFactor: 1 / 1.60 },
  { id: 'BTC', category: 'currency', name: 'Bitcoin (approx)', plural: 'BTC', symbol: 'BTC', emoji: '₿', toBaseFactor: 95_000 },
  { id: 'ETH', category: 'currency', name: 'Ethereum (approx)', plural: 'ETH', symbol: 'ETH', emoji: '💎', toBaseFactor: 3_400 },

  // Typography & CSS (base: px at 96dpi, 16px root)
  { id: 'px', category: 'typography', name: 'Pixel', plural: 'Pixels', symbol: 'px', emoji: '🖥️', toBaseFactor: 1 },
  { id: 'pt', category: 'typography', name: 'Point', plural: 'Points', symbol: 'pt', emoji: '🖨️', toBaseFactor: 96 / 72 },
  { id: 'rem', category: 'typography', name: 'rem (16px root)', plural: 'rem', symbol: 'rem', emoji: 'Aa', toBaseFactor: 16 },
  { id: 'em', category: 'typography', name: 'em (16px parent)', plural: 'em', symbol: 'em', emoji: '📏', toBaseFactor: 16 },
  { id: 'pc', category: 'typography', name: 'Pica', plural: 'Picas', symbol: 'pc', emoji: '📰', toBaseFactor: 16 },
  { id: 'typo_mm', category: 'typography', name: 'Millimeter (print)', plural: 'Millimeters', symbol: 'mm', emoji: '📄', toBaseFactor: 96 / 25.4 },
  { id: 'typo_in', category: 'typography', name: 'Inch (print)', plural: 'Inches', symbol: 'in', emoji: '📐', toBaseFactor: 96 },
];

export const UNIT_MAP: Record<string, UnitDefinition> = Object.fromEntries(
  UNITS.map((unit) => [unit.id, unit]),
);

export const CATEGORY_MAP: Record<CategoryId, CategoryDefinition> = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category]),
) as Record<CategoryId, CategoryDefinition>;

export function getUnitsByCategory(category: CategoryId): UnitDefinition[] {
  return UNITS.filter((unit) => unit.category === category);
}

export function getCategoriesByGroup(group: CategoryGroupId): CategoryDefinition[] {
  return CATEGORIES.filter((category) => category.group === group);
}
