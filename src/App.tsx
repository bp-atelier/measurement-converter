import { useEffect, useMemo, useState } from 'react';
import { CategoryPickerModal } from './components/CategoryPickerModal';
import { CategoryPills } from './components/CategoryPills';
import { ComparisonBadge } from './components/ComparisonBadge';
import { ConverterCard } from './components/ConverterCard';
import { HeaderBar, type ThemeMode } from './components/HeaderBar';
import { MultiUnitGrid } from './components/MultiUnitGrid';
import {
  CookingCard,
  NumberBaseCard,
  ShoeSizeCard,
} from './components/SpecialConverterCard';
import { TactileScrubber } from './components/TactileScrubber';
import { UnitPickerModal } from './components/UnitPickerModal';
import {
  CATEGORY_MAP,
  UNIT_MAP,
  getUnitsByCategory,
  type CategoryId,
} from './data/units';
import { useLocalStorage } from './hooks/useLocalStorage';
import { pickBestComparison } from './utils/compare';
import { convert, parseNumericInput, toBase } from './utils/convert';

type PickerTarget = 'source' | 'target' | null;

export function App() {
  const [theme, setTheme] = useLocalStorage<ThemeMode>('pip-scale-theme', 'light');
  const [includeFun, setIncludeFun] = useLocalStorage<boolean>('pip-scale-fun-units', true);
  const [category, setCategory] = useState<CategoryId>('weight');
  const [sourceUnitId, setSourceUnitId] = useState<string>(CATEGORY_MAP.weight.defaultSourceId);
  const [targetUnitId, setTargetUnitId] = useState<string>(CATEGORY_MAP.weight.defaultTargetId);
  const [inputValue, setInputValue] = useState<string>(CATEGORY_MAP.weight.defaultValue);
  const [pickerTarget, setPickerTarget] = useState<PickerTarget>(null);
  const [isCategoryPickerOpen, setIsCategoryPickerOpen] = useState<boolean>(false);
  const [swapCount, setSwapCount] = useState<number>(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#131218' : '#f5effc');
    }
  }, [theme]);

  const activeCategoryDef = CATEGORY_MAP[category];
  const mode = activeCategoryDef.mode ?? 'standard';
  const categoryUnits = useMemo(() => getUnitsByCategory(category), [category]);
  const sourceUnit = UNIT_MAP[sourceUnitId] ?? categoryUnits[0];
  const targetUnit = UNIT_MAP[targetUnitId] ?? categoryUnits[1] ?? categoryUnits[0];

  const numericInput = useMemo(() => parseNumericInput(inputValue), [inputValue]);
  const convertedValue = useMemo(() => {
    if (mode !== 'standard' || numericInput === null || !sourceUnit || !targetUnit) {
      return null;
    }
    return convert(numericInput, sourceUnit.id, targetUnit.id);
  }, [mode, numericInput, sourceUnit, targetUnit]);

  const comparison = useMemo(() => {
    if (mode !== 'standard' || numericInput === null || !sourceUnit) return null;
    try {
      const baseValue = toBase(numericInput, sourceUnit.id);
      return pickBestComparison(category, baseValue, includeFun);
    } catch {
      return null;
    }
  }, [mode, category, numericInput, sourceUnit, includeFun]);

  const showMultipliers = category === 'weight' || category === 'volume';

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSelectCategory = (nextCategory: CategoryId) => {
    if (nextCategory === category) return;
    const defaults = CATEGORY_MAP[nextCategory];
    setCategory(nextCategory);
    setSourceUnitId(defaults.defaultSourceId);
    setTargetUnitId(defaults.defaultTargetId);
    setInputValue(defaults.defaultValue);
    setPickerTarget(null);
  };

  const handleSwapUnits = () => {
    if (!sourceUnit || !targetUnit) return;
    setSourceUnitId(targetUnit.id);
    setTargetUnitId(sourceUnit.id);
    setSwapCount((count) => count + 1);
  };

  const handleScaleInput = (multiplier: number) => {
    const base = numericInput ?? 1;
    const scaled = Math.round(base * multiplier * 10000) / 10000;
    setInputValue(String(scaled));
  };

  const handleSelectUnit = (unitId: string) => {
    if (!sourceUnit || !targetUnit) return;
    if (pickerTarget === 'source') {
      if (unitId === targetUnit.id) {
        setTargetUnitId(sourceUnit.id);
      }
      setSourceUnitId(unitId);
    } else if (pickerTarget === 'target') {
      if (unitId === sourceUnit.id) {
        setSourceUnitId(targetUnit.id);
      }
      setTargetUnitId(unitId);
    }
  };

  const handlePromoteTarget = (unitId: string) => {
    if (unitId === sourceUnit?.id) return;
    setTargetUnitId(unitId);
  };

  return (
    <div className="app-shell">
      <HeaderBar theme={theme} onToggleTheme={handleToggleTheme} />

      <main className="main-content">
        <CategoryPills
          activeCategory={category}
          onSelectCategory={handleSelectCategory}
          onOpenMore={() => setIsCategoryPickerOpen(true)}
        />

        {mode === 'numberBase' && <NumberBaseCard />}
        {mode === 'cooking' && <CookingCard />}
        {mode === 'shoeSize' && <ShoeSizeCard />}
        {mode === 'standard' && sourceUnit && targetUnit && (
          <>
            <ConverterCard
              inputValue={inputValue}
              onInputChange={setInputValue}
              sourceUnit={sourceUnit}
              targetUnit={targetUnit}
              convertedValue={convertedValue}
              onOpenSourcePicker={() => setPickerTarget('source')}
              onOpenTargetPicker={() => setPickerTarget('target')}
              onSwapUnits={handleSwapUnits}
              swapCount={swapCount}
              showMultipliers={showMultipliers}
              onScaleInput={handleScaleInput}
            />

            <ComparisonBadge
              comparison={comparison}
              includeFun={includeFun}
              onToggleFun={() => setIncludeFun((prev) => !prev)}
            />

            <TactileScrubber
              category={category}
              sourceUnit={sourceUnit}
              numericValue={numericInput}
              onValueChange={setInputValue}
            />

            {activeCategoryDef.note && (
              <p className="category-note" role="note">
                <span aria-hidden="true">ℹ️</span> {activeCategoryDef.note}
              </p>
            )}

            <MultiUnitGrid
              units={categoryUnits}
              sourceUnit={sourceUnit}
              targetUnit={targetUnit}
              numericValue={numericInput}
              onPromoteTarget={handlePromoteTarget}
            />
          </>
        )}

        {mode !== 'standard' && activeCategoryDef.note && (
          <p className="category-note" role="note">
            <span aria-hidden="true">ℹ️</span> {activeCategoryDef.note}
          </p>
        )}
      </main>

      <footer className="app-footer">
        100% client-side &middot; Offline-ready &middot; Zero tracking
      </footer>

      <CategoryPickerModal
        isOpen={isCategoryPickerOpen}
        activeCategory={category}
        onSelectCategory={handleSelectCategory}
        onClose={() => setIsCategoryPickerOpen(false)}
      />

      {mode === 'standard' && sourceUnit && targetUnit && (
        <UnitPickerModal
          isOpen={pickerTarget !== null}
          title={
            pickerTarget === 'source'
              ? `Choose ${activeCategoryDef.label.toLowerCase()} source unit`
              : `Choose ${activeCategoryDef.label.toLowerCase()} target unit`
          }
          units={categoryUnits}
          selectedUnitId={pickerTarget === 'source' ? sourceUnit.id : targetUnit.id}
          onSelect={handleSelectUnit}
          onClose={() => setPickerTarget(null)}
        />
      )}
    </div>
  );
}

export default App;
