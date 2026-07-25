window.ProductSearch = function ProductSearch({ searchTerm, onSearch }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-slate-400">Search products</span>
      <input
        type="search"
        value={searchTerm}
        onChange={(event) => onSearch(event.target.value)}
        placeholder="Search by name or brand"
        className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100 outline-none ring-0"
      />
    </label>
  );
};
