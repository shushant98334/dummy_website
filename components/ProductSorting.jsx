window.ProductSorting = function ProductSorting({ sortBy, onSortChange }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-slate-400">Sort by</span>
      <select value={sortBy} onChange={(event) => onSortChange(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100">
        <option value="newest">Newest</option>
        <option value="price-asc">Price Low to High</option>
        <option value="price-desc">Price High to Low</option>
        <option value="rating">Highest Rated</option>
      </select>
    </label>
  );
};
