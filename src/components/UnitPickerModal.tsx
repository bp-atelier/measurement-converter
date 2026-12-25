import { useEffect, useMemo, useRef, useState } from 'react';
import type { UnitDefinition } from '../data/units';

interface UnitPickerModalProps {
  isOpen: boolean;
  title: string;
  units: UnitDefinition[];
  selectedUnitId: string;
  onSelect: (unitId: string) => void;
  onClose: () => void;
}

export function UnitPickerModal(props: UnitPickerModalProps) {
  if (!props.isOpen) return null;
  return <UnitPickerModalInner {...props} />;
}

function UnitPickerModalInner({
  title,
  units,
  selectedUnitId,
  onSelect,
  onClose,
}: UnitPickerModalProps) {
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const focusTimer = isFinePointer
      ? window.setTimeout(() => {
          searchInputRef.current?.focus();
        }, 60)
      : undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (focusTimer !== undefined) window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const filteredUnits = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return units;
    return units.filter((unit) => {
      const haystack = [
        unit.name,
        unit.plural,
        unit.symbol,
        ...(unit.keywords ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [query, units]);

  return (
    <div
      id="unit-picker-backdrop"
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      role="presentation"
    >
      <div
        id="unit-picker-modal"
        className="modal-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="unit-picker-title"
      >
        <div className="modal-grabber" aria-hidden="true" />
        <div className="modal-header">
          <h2 id="unit-picker-title" className="modal-title">
            {title}
          </h2>
          <button
            id="unit-picker-close-btn"
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close unit picker"
          >
            ×
          </button>
        </div>

        <div className="modal-search-wrap">
          <span className="modal-search-icon" aria-hidden="true">
            🔍
          </span>
          <input
            ref={searchInputRef}
            id="unit-picker-search"
            type="search"
            className="modal-search-input"
            placeholder="Search unit name or symbol..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (listRef.current) listRef.current.scrollTop = 0;
            }}
            aria-label="Search units"
          />
        </div>

        <div ref={listRef} className="modal-list" role="listbox" aria-label={title}>
          {filteredUnits.length === 0 ? (
            <p className="modal-empty">No units match &ldquo;{query}&rdquo;.</p>
          ) : (
            filteredUnits.map((unit) => {
              const isSelected = unit.id === selectedUnitId;
              return (
                <button
                  key={unit.id}
                  id={`unit-option-${unit.id}`}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`unit-option ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => {
                    onSelect(unit.id);
                    onClose();
                  }}
                >
                  <span className="unit-option-left">
                    <span className="unit-option-emoji" aria-hidden="true">
                      {unit.emoji}
                    </span>
                    <span className="unit-option-name">{unit.name}</span>
                  </span>
                  <span className="unit-option-right">
                    <span className="unit-option-symbol">{unit.symbol}</span>
                    {isSelected && (
                      <span className="unit-option-check" aria-hidden="true">
                        ✓
                      </span>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
