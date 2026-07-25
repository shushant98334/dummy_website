window.RelatedProducts = function RelatedProducts({ products, onSelect }) {
  return (
    <div className="mt-10">
      <h3 className="text-2xl font-semibold text-white">Related Products</h3>
      <div className="mt-5 grid gap-6 md:grid-cols-3">
        {products.slice(0, 3).map((product) => (
          <div key={product.id} className="rounded-3xl border border-white/10 bg-slate-900/80 p-4">
            <img src={product.images[0]} alt={product.name} className="h-36 w-full rounded-2xl object-cover" />
            <h4 className="mt-4 text-lg font-semibold text-white">{product.name}</h4>
            <p className="mt-2 text-sm leading-7 text-slate-400">{product.shortDescription}</p>
            <button type="button" onClick={() => onSelect(product.slug)} className="mt-4 rounded-full bg-cyan-500 px-3 py-2 text-sm font-semibold text-slate-950">View</button>
          </div>
        ))}
      </div>
    </div>
  );
};
