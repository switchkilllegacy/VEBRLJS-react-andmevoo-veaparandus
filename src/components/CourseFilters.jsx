export default function CourseFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
  showFavorites,
  onShowFavoritesChange,
}) {
  return (
    <section className="controls">
      <label className="field field-search">
        <span className="field-label">Otsing</span>
        <input
          type="search"
          placeholder="Otsi kursuse nime järgi..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>
      <label className="field">
        <span className="field-label">Kategooria</span>
        <select
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          {categories.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <button
        className={showFavorites ? 'filter-button selected' : 'filter-button'}
        aria-pressed={showFavorites}
        onClick={() => onShowFavoritesChange(!showFavorites)}
      >
        {showFavorites ? 'Kõik kursused' : 'Ainult lemmikud'}
      </button>
    </section>
  );
}
