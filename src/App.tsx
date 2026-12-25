import { useEffect, useMemo, useState } from 'react';
import { AboutModal } from './components/AboutModal';
import { CategoryPickerModal } from './components/CategoryPickerModal';
import { CategoryPills } from './components/CategoryPills';
import { ComparisonBadge } from './components/ComparisonBadge';
import { ConverterCard } from './components/ConverterCard';
import { GuessModePanel, type GuessTier } from './components/GuessModePanel';
import { HeaderBar, type ThemeMode } from './components/HeaderBar';
import { MultiUnitGrid } from './components/MultiUnitGrid';
import { RecentPairs, type RecentPair } from './components/RecentPairs';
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
import {
  playSpotOnChime,
  playSwap,
  playTick,
  playWarmChime,
} from './utils/sound';

type PickerTarget = 'source' | 'target' | null;

const MAX_RECENT_PAIRS = 5;

function makePairKey(category: CategoryId, sourceUnitId: string, targetUnitId: string): string {
  return `${category}:${sourceUnitId}:${targetUnitId}`;
}

/** Formats a numeric value without thousands commas so it stays valid inside the editable input. */
function formatEditableValue(value: number): string {
  if (!Number.isFinite(value)) return '0';
  const normalized = Math.abs(value) < 1e-12 ? 0 : value;
  if (normalized === 0) return '0';
  const decimals = Math.abs(normalized) < 0.001 ? 6 : 4;
  return normalized.toFixed(decimals).replace(/\.?0+$/, '');
}

export function App() {
  const [theme, setTheme] = useLocalStorage<ThemeMode>('pip-scale-theme', 'light');
  const [guessStreak, setGuessStreak] = useLocalStorage<number>('pip-scale-guess-streak', 0);
  const [recentPairs, setRecentPairs] = useLocalStorage<RecentPair[]>('pip-scale-recent-pairs', []);

  const [category, setCategory] = useState<CategoryId>('weight');
  const [sourceUnitId, setSourceUnitId] = useState<string>(CATEGORY_MAP.weight.defaultSourceId);
  const [targetUnitId, setTargetUnitId] = useState<string>(CATEGORY_MAP.weight.defaultTargetId);
  const [inputValue, setInputValue] = useState<string>(CATEGORY_MAP.weight.defaultValue);
  const [pickerTarget, setPickerTarget] = useState<PickerTarget>(null);
  const [isCategoryPickerOpen, setIsCategoryPickerOpen] = useState<boolean>(false);
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false);
  const [swapCount, setSwapCount] = useState<number>(0);

  const [guessMode, setGuessMode] = useState<boolean>(false);
  const [guessRevealed, setGuessRevealed] = useState<boolean>(false);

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

  // Fun Units always ON per updated preference
  const comparison = useMemo(() => {
    if (mode !== 'standard' || numericInput === null || !sourceUnit) return null;
    try {
      const baseValue = toBase(numericInput, sourceUnit.id);
      return pickBestComparison(category, baseValue, true);
    } catch {
      return null;
    }
  }, [mode, category, numericInput, sourceUnit]);

  const showMultipliers = category === 'weight' || category === 'volume';
  const activePairKey = sourceUnit && targetUnit
    ? makePairKey(category, sourceUnit.id, targetUnit.id)
    : '';
  const isOutputMasked = guessMode && mode === 'standard' && !guessRevealed;

  const pushRecentPair = (cat: CategoryId, src: string, tgt: string) => {
    if ((CATEGORY_MAP[cat].mode ?? 'standard') !== 'standard') return;
    const id = makePairKey(cat, src, tgt);
    setRecentPairs((prev) => {
      const next: RecentPair[] = [
        { id, category: cat, sourceUnitId: src, targetUnitId: tgt },
        ...prev.filter((p) => p.id !== id),
      ];
      return next.slice(0, MAX_RECENT_PAIRS);
    });
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    playTick();
  };

  const handleToggleGuessMode = () => {
    setGuessMode((prev) => !prev);
    setGuessRevealed(false);
    playTick();
  };

  const handleSelectCategory = (nextCategory: CategoryId) => {
    if (nextCategory === category) return;
    const defaults = CATEGORY_MAP[nextCategory];
    setCategory(nextCategory);
    setSourceUnitId(defaults.defaultSourceId);
    setTargetUnitId(defaults.defaultTargetId);
    setInputValue(defaults.defaultValue);
    setPickerTarget(null);
    setGuessRevealed(false);
    pushRecentPair(nextCategory, defaults.defaultSourceId, defaults.defaultTargetId);
    playTick();
  };

  // Swap both units AND values so e.g. 100 USD -> 9295 INR flips to 9295 INR -> 100 USD
  const handleSwapUnits = () => {
    if (!sourceUnit || !targetUnit) return;
    if (convertedValue !== null && !(guessMode && !guessRevealed)) {
      setInputValue(formatEditableValue(convertedValue));
    }
    setSourceUnitId(targetUnit.id);
    setTargetUnitId(sourceUnit.id);
    setSwapCount((count) => count + 1);
    setGuessRevealed(false);
    pushRecentPair(category, targetUnit.id, sourceUnit.id);
    playSwap();
  };

  const handleScaleInput = (multiplier: number) => {
    const base = numericInput ?? 1;
    const scaled = Math.round(base * multiplier * 10000) / 10000;
    setInputValue(String(scaled));
    setGuessRevealed(false);
    playTick();
  };

  const handleSelectUnit = (unitId: string) => {
    if (!sourceUnit || !targetUnit) return;
    let nextSource = sourceUnit.id;
    let nextTarget = targetUnit.id;
    if (pickerTarget === 'source') {
      if (unitId === targetUnit.id) nextTarget = sourceUnit.id;
      nextSource = unitId;
    } else if (pickerTarget === 'target') {
      if (unitId === sourceUnit.id) nextSource = targetUnit.id;
      nextTarget = unitId;
    }
    setSourceUnitId(nextSource);
    setTargetUnitId(nextTarget);
    setGuessRevealed(false);
    pushRecentPair(category, nextSource, nextTarget);
    playTick();
  };

  const handlePromoteTarget = (unitId: string) => {
    if (!sourceUnit || unitId === sourceUnit.id) return;
    setTargetUnitId(unitId);
    setGuessRevealed(false);
    pushRecentPair(category, sourceUnit.id, unitId);
    playTick();
  };

  const handleSelectRecentPair = (pair: RecentPair) => {
    setCategory(pair.category);
    setSourceUnitId(pair.sourceUnitId);
    setTargetUnitId(pair.targetUnitId);
    setInputValue(CATEGORY_MAP[pair.category].defaultValue);
    setGuessRevealed(false);
    playTick();
  };

  const handleGuessReveal = (tier: GuessTier) => {
    setGuessRevealed(true);
    if (tier === 'spot-on') {
      setGuessStreak((s) => s + 1);
      playSpotOnChime();
    } else if (tier === 'close') {
      playWarmChime();
    } else {
      setGuessStreak(0);
      playTick();
    }
  };

  const handleInputChange = (next: string) => {
    setInputValue(next);
    if (guessMode) setGuessRevealed(false);
  };

  return (
    <div className="app-shell">
      <HeaderBar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        guessMode={guessMode}
        onToggleGuessMode={handleToggleGuessMode}
        onOpenAbout={() => {
          setIsAboutOpen(true);
          playTick();
        }}
      />

      <main className="main-content">
        <CategoryPills
          activeCategory={category}
          onSelectCategory={handleSelectCategory}
          onOpenMore={() => {
            setIsCategoryPickerOpen(true);
            playTick();
          }}
        />

        {recentPairs.length > 0 && (
          <RecentPairs
            pairs={recentPairs}
            activeKey={activePairKey}
            onSelectPair={handleSelectRecentPair}
          />
        )}

        {mode === 'numberBase' && <NumberBaseCard />}
        {mode === 'cooking' && <CookingCard />}
        {mode === 'shoeSize' && <ShoeSizeCard />}
        {mode === 'standard' && sourceUnit && targetUnit && (
          <>
            <ConverterCard
              inputValue={inputValue}
              onInputChange={handleInputChange}
              sourceUnit={sourceUnit}
              targetUnit={targetUnit}
              convertedValue={convertedValue}
              onOpenSourcePicker={() => setPickerTarget('source')}
              onOpenTargetPicker={() => setPickerTarget('target')}
              onSwapUnits={handleSwapUnits}
              swapCount={swapCount}
              showMultipliers={showMultipliers}
              onScaleInput={handleScaleInput}
              isMasked={isOutputMasked}
            />

            {guessMode && (
              <GuessModePanel
                key={`${activePairKey}-${inputValue}`}
                actualValue={convertedValue}
                targetSymbol={targetUnit.symbol}
                streak={guessStreak}
                isRevealed={guessRevealed}
                onReveal={handleGuessReveal}
                onTryAgain={() => setGuessRevealed(false)}
              />
            )}

            <ComparisonBadge comparison={comparison} />

            <TactileScrubber
              category={category}
              sourceUnit={sourceUnit}
              numericValue={numericInput}
              onValueChange={handleInputChange}
            />

            {activeCategoryDef.note && (
              <p className="category-note" role="note">
                <span aria-hidden="true">ℹ️</span> {activeCategoryDef.note}
              </p>
            )}

            {!isOutputMasked && (
              <MultiUnitGrid
                units={categoryUnits}
                sourceUnit={sourceUnit}
                targetUnit={targetUnit}
                numericValue={numericInput}
                onPromoteTarget={handlePromoteTarget}
              />
            )}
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

      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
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
