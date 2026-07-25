const { useMemo, useState } = React;

window.ProductsPage = function ProductsPage({ products, onSelectProduct }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [maxPrice, setMaxPrice] = useState(300);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);
  const perPage = 6;

  const filteredProducts = useMemo(() => {
    const term = searchTerm.toLowerCase();
    const list = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term);
      const matchesCategory = category === "All" || product.category === category;
      const matchesBrand = brand === "All" || product.brand === brand;
      const matchesPrice = product.salePrice <= maxPrice;
      const matchesRating = product.rating >= minRating;
      return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesRating;
    });

    const sorted = [...list].sort((a, b) => {
      if (sortBy === "price-asc") return (a.salePrice || a.price) - (b.salePrice || b.price);
      if (sortBy === "price-desc") return (b.salePrice || b.price) - (a.salePrice || a.price);
      if (sortBy === "rating") return b.rating - a.rating;
      return new Date(b.createdDate) - new Date(a.createdDate);
    });

    return sorted;
  }, [products, searchTerm, category, brand, maxPrice, minRating, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / perPage);
  const visibleProducts = filteredProducts.slice((page - 1) * perPage, page * perPage);

  const categories = [...new Set(products.map((product) => product.category))];
  const brands = [...new Set(products.map((product) => product.brand))];

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">Products</div>
          <h1 className="mt-2 text-3xl font-bold text-white">Discover our latest offerings</h1>
          <p className="mt-3 max-w-2xl text-slate-400">Browse curated products with filters, search, and sorting built for fast discovery.</p>
        </div>
        <div className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-400">{filteredProducts.length} products</div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="space-y-4">
          <ProductSearch searchTerm={searchTerm} onSearch={setSearchTerm} />
          <ProductFilters
            filters={{ category, brand, maxPrice, minRating }}
            onFilterChange={(key, value) => {
              if (key === "category") setCategory(value);
              if (key === "brand") setBrand(value);
              if (key === "maxPrice") setMaxPrice(value);
              if (key === "minRating") setMinRating(value);
            }}
            categories={categories}
            brands={brands}
            priceRange={{ min: 50, max: 300 }}
          />
          <ProductSorting sortBy={sortBy} onSortChange={setSortBy} />
        </div>

        <div>
          {visibleProducts.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-10 text-center text-slate-400">No products match your current filters.</div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} onSelect={onSelectProduct} />
              ))}
            </div>
          )}
          {totalPages > 1 && <ProductPagination page={page} totalPages={totalPages} onPageChange={setPage} />}
        </div>
      </div>
    </div>
  );
};
