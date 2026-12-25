import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CATEGORIES,
  CATEGORY_GROUPS,
  type CategoryDefinition,
  type CategoryId,
} from '../data/units';

interface CategoryPickerModalProps {
  isOpen: boolean;
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  onClose: () => void;
}

export function CategoryPickerModal(props: CategoryPickerModalProps) {
  if (!props.isOpen) return null;
  return <CategoryPickerModalInner {...props} />;
}

function CategoryPickerModalInner({
  activeCategory,
  onSelectCategory,
  onClose,
}: CategoryPickerModalProps) {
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
      if (event.key === 'Escape') onClose();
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

  const groupedResults = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const matches = (cat: CategoryDefinition) => {
      if (!normalized) return true;
      const groupLabel =
        CATEGORY_GROUPS.find((g) => g.id === cat.group)?.label.toLowerCase() ?? '';
      return (
        cat.label.toLowerCase().includes(normalized) ||
        cat.id.toLowerCase().includes(normalized) ||
        groupLabel.includes(normalized)
      );
    };

    return CATEGORY_GROUPS.map((group) => ({
      group,
      items: CATEGORIES.filter((cat) => cat.group === group.id && matches(cat)),
    })).filter((section) => section.items.length > 0);
  }, [query]);

  return (
    <div
      id="category-picker-backdrop"
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        id="category-picker-modal"
        className="modal-sheet category-modal-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="category-picker-title"
      >
        <div className="modal-grabber" aria-hidden="true" />
        <div className="modal-header">
          <h2 id="category-picker-title" className="modal-title">
            All Categories ({CATEGORIES.length})
          </h2>
          <button
            id="category-picker-close-btn"
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close category picker"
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
            id="category-picker-search"
            type="search"
            className="modal-search-input"
            placeholder="Search pressure, shoe, hex, currency, area..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (listRef.current) listRef.current.scrollTop = 0;
            }}
            aria-label="Search measurement categories"
          />
        </div>

        <div ref={listRef} className="modal-list category-modal-list">
          {groupedResults.length === 0 ? (
            <p className="modal-empty">No categories match &ldquo;{query}&rdquo;.</p>
          ) : (
            groupedResults.map(({ group, items }) => (
              <section key={group.id} className="category-group-section">
                <h3 className="category-group-heading">
                  <span aria-hidden="true">{group.emoji}</span> {group.label}
                </h3>
                <div className="category-group-grid">
                  {items.map((cat) => {
                    const isSelected = cat.id === activeCategory;
                    return (
                      <button
                        key={cat.id}
                        id={`all-cat-${cat.id}`}
                        type="button"
                        className={`category-tile ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => {
                          onSelectCategory(cat.id);
                          onClose();
                        }}
                      >
                        <span className="category-tile-emoji" aria-hidden="true">
                          {cat.emoji}
                        </span>
                        <span className="category-tile-label">{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
