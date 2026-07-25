window.ProductFilters = function ProductFilters({ filters, onFilterChange, categories, brands, priceRange }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
      <div className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">Filters</div>
      <div className="mt-4 space-y-4 text-sm text-slate-300">
        <label className="block">
          <span className="mb-2 block">Category</span>
          <select value={filters.category} onChange={(event) => onFilterChange("category", event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-800 px-3 py-2 text-slate-100">
            <option value="All">All</option>
            {categories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block">Brand</span>
          <select value={filters.brand} onChange={(event) => onFilterChange("brand", event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-800 px-3 py-2 text-slate-100">
            <option value="All">All</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block">Max Price</span>
          <input type="range" min="50" max="300" step="10" value={filters.maxPrice} onChange={(event) => onFilterChange("maxPrice", Number(event.target.value))} className="w-full" />
          <div className="mt-2 text-cyan-400">Up to ${filters.maxPrice}</div>
        </label>
        <label className="block">
          <span className="mb-2 block">Minimum Rating</span>
          <select value={filters.minRating} onChange={(event) => onFilterChange("minRating", Number(event.target.value))} className="w-full rounded-2xl border border-white/10 bg-slate-800 px-3 py-2 text-slate-100">
            <option value={0}>Any</option>
            <option value={4}>4★ & up</option>
            <option value={4.5}>4.5★ & up</option>
            <option value={5}>5★ only</option>
          </select>
        </label>
      </div>
    </div>
  );
};
