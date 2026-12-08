function FilterBar({
  searchQuery,
  onSearchChange,
  exerciseFilter,
  onExerciseFilterChange,
  uniqueExercises,
  dateFrom,
  onDateFromChange,
  dateTo,
  onDateToChange,
  sortBy,
  onSortChange,
  onResetFilters
}) {
  return (
    <div className="filters-panel">
      <div className="filter-group">
        <label htmlFor="search-input">Пошук (назва або вправа)</label>
        <input
          type="text"
          id="search-input"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Введіть фрагмент..."
        />
      </div>

      <div className="filter-group">
        <label htmlFor="filter-exercise">Вид вправи</label>
        <select
          id="filter-exercise"
          value={exerciseFilter}
          onChange={(e) => onExerciseFilterChange(e.target.value)}
        >
          <option value="all">Усі вправи</option>
          {uniqueExercises.map((exName) => (
            <option key={exName} value={exName}>
              {exName}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="filter-date-from">Дата від</label>
        <input
          type="date"
          id="filter-date-from"
          value={dateFrom}
          onChange={(e) => onDateFromChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="filter-date-to">Дата до</label>
        <input
          type="date"
          id="filter-date-to"
          value={dateTo}
          onChange={(e) => onDateToChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="sort-select">Сортування</label>
        <select id="sort-select" value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="date-desc">Спочатку новіші</option>
          <option value="date-asc">Спочатку старіші</option>
          <option value="duration-desc">За тривалістю (спадання)</option>
          <option value="volume-desc">За тоннажем (спадання)</option>
        </select>
      </div>

      <div className="filter-group filter-reset-wrap">
        <button type="button" onClick={onResetFilters} className="btn btn-outline">
          Скинути фільтри
        </button>
      </div>
    </div>
  );
}

export default FilterBar;