import {
  CATEGORY_MAP,
  QUICK_CATEGORY_IDS,
  type CategoryId,
} from '../data/units';

interface CategoryPillsProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  onOpenMore: () => void;
}

export function CategoryPills({
  activeCategory,
  onSelectCategory,
  onOpenMore,
}: CategoryPillsProps) {
  const isCustomActive = !QUICK_CATEGORY_IDS.includes(activeCategory);
  const customCategory = CATEGORY_MAP[activeCategory];

  return (
    <nav className="category-pills" aria-label="Measurement categories">
      {QUICK_CATEGORY_IDS.map((id) => {
        const category = CATEGORY_MAP[id];
        const isActive = id === activeCategory;
        return (
          <button
            key={category.id}
            id={`category-pill-${category.id}`}
            type="button"
            className={`category-pill ${isActive ? 'is-active' : ''}`}
            onClick={() => onSelectCategory(category.id)}
            aria-pressed={isActive}
          >
            <span className="category-pill-emoji" aria-hidden="true">
              {category.emoji}
            </span>
            <span className="category-pill-label">
              {category.shortLabel ?? category.label}
            </span>
          </button>
        );
      })}

      <button
        id="category-pill-more"
        type="button"
        className={`category-pill more-pill ${isCustomActive ? 'is-active' : ''}`}
        onClick={onOpenMore}
        aria-haspopup="dialog"
        aria-label={
          isCustomActive
            ? `Active category: ${customCategory.label}. Open all categories.`
            : 'Open all measurement categories'
        }
      >
        <span className="category-pill-emoji" aria-hidden="true">
          {isCustomActive ? customCategory.emoji : '⊞'}
        </span>
        <span className="category-pill-label">
          {isCustomActive ? customCategory.shortLabel ?? customCategory.label.split(' ')[0] : 'More'}
        </span>
      </button>
    </nav>
  );
}
