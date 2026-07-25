window.ProductInfo = function ProductInfo({ product }) {
  return (
    <div>
      <div className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">{product.category}</div>
      <h1 className="mt-3 text-3xl font-bold text-white">{product.name}</h1>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-400">
        <span>SKU: {product.SKU}</span>
        <span>•</span>
        <span>Brand: {product.brand}</span>
        <span>•</span>
        <span>{product.rating} ★ ({product.reviewCount} reviews)</span>
      </div>
      <div className="mt-5 flex items-center gap-3">
        <div className="text-3xl font-semibold text-white">${product.salePrice || product.price}</div>
        {product.salePrice && <div className="text-lg text-slate-500 line-through">${product.price}</div>}
      </div>
      <p className="mt-5 leading-8 text-slate-400">{product.fullDescription}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {product.colors.map((color) => (
          <span key={color} className="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-300">{color}</span>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="rounded-full bg-cyan-500 px-5 py-3 font-semibold text-slate-950">Add to Cart</button>
        <button type="button" className="rounded-full border border-white/10 px-5 py-3 font-semibold text-slate-200">Buy Now</button>
      </div>
      <div className="mt-8 rounded-3xl border border-white/10 bg-slate-900/70 p-5 text-sm text-slate-300">
        <div className="font-semibold text-white">Highlights</div>
        <ul className="mt-3 space-y-2">
          {product.features.map((feature) => (
            <li key={feature}>• {feature}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
