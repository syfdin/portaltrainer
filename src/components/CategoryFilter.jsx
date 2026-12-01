export default function CategoryFilter({
  categories,
  counts,
  activeCategory,
  onChange,
}) {
  return (
    <div
      className="tabs"
      role="group"
      aria-label="Filter link berdasarkan kategori"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category.id;

        return (
          <button
            key={category.id}
            type="button"
            className={`tab${isActive ? ' tab--active' : ''}`}
            aria-pressed={isActive}
            onClick={() => onChange(category.id)}
          >
            <span>{category.label}</span>
            <span className="tab__count" aria-hidden="true">
              {counts[category.id] ?? 0}
            </span>
          </button>
        );
      })}
    </div>
  );
}
