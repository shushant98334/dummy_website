window.ProductSpecs = function ProductSpecs({ product }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
      <h3 className="text-xl font-semibold text-white">Specifications</h3>
      <ul className="mt-4 space-y-3 text-sm text-slate-400">
        {product.specifications.map((item) => (
          <li key={item} className="flex items-center gap-2"><span className="text-cyan-400">•</span><span>{item}</span></li>
        ))}
      </ul>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-slate-800/70 p-4"><div className="text-sm text-slate-500">Dimensions</div><div className="mt-1 text-slate-200">24 x 14 x 6 cm</div></div>
        <div className="rounded-2xl border border-white/10 bg-slate-800/70 p-4"><div className="text-sm text-slate-500">Weight</div><div className="mt-1 text-slate-200">1.2 kg</div></div>
      </div>
    </div>
  );
};
