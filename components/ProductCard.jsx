window.ProductCard = function ProductCard({ product, onSelect }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1 hover:border-cyan-500/30">
      <div className="relative">
        <img src={product.images[0]} alt={product.name} className="h-48 w-full object-cover" />
        <div className="absolute left-3 top-3 flex gap-2">
          {product.tags.includes("New") && (
            <span className="rounded-full bg-cyan-500 px-2.5 py-1 text-xs font-semibold text-slate-950">New</span>
          )}
          {product.tags.includes("Featured") && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-900">Featured</span>
          )}
        </div>
        <button type="button" className="absolute right-3 top-3 rounded-full bg-slate-950/80 p-2 text-sm text-white">♡</button>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>{product.category}</span>
          <span>{product.rating} ★</span>
        </div>
        <h3 className="mt-3 text-xl font-semibold text-white">{product.name}</h3>
        <p className="mt-2 text-sm leading-7 text-slate-400">{product.shortDescription}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-400">
          <span className="rounded-full border border-white/10 px-2.5 py-1">{product.brand}</span>
          <span className="rounded-full border border-white/10 px-2.5 py-1">SKU: {product.SKU}</span>
        </div>
        <div className="mt-5 flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold text-white">${product.salePrice || product.price}</div>
            {product.salePrice && <div className="text-sm text-slate-500 line-through">${product.price}</div>}
          </div>
          <div className="text-sm text-emerald-400">{product.stock}</div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" onClick={() => onSelect(product.slug)} className="rounded-full bg-cyan-500 px-3 py-2 text-sm font-semibold text-slate-950">View Details</button>
          <button type="button" className="rounded-full border border-white/10 px-3 py-2 text-sm font-semibold text-slate-200">Add to Cart</button>
        </div>
      </div>
    </div>
  );
};
