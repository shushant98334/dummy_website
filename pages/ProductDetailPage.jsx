const { useMemo } = React;

window.ProductDetailPage = function ProductDetailPage({ product, relatedProducts, onSelectProduct, onGoBack }) {
  const breadcrumbItems = useMemo(() => [
    { label: "Home", href: true, onClick: () => onGoBack("/") },
    { label: "Products", href: true, onClick: () => onGoBack("/products") },
    { label: product.name, href: false },
  ], []);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <Breadcrumb items={breadcrumbItems} />
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <ProductGallery images={product.images} />
        <ProductInfo product={product} />
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <ProductSpecs product={product} />
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
          <h3 className="text-xl font-semibold text-white">Benefits</h3>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-400">
            {product.benefits.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <div className="mt-6 rounded-2xl border border-white/10 bg-slate-800/70 p-4 text-sm text-slate-400">
            <div className="font-semibold text-white">Delivery & Warranty</div>
            <p className="mt-2">Fast shipping, one-year warranty, and easy returns within 30 days.</p>
          </div>
        </div>
      </div>
      <RelatedProducts products={relatedProducts} onSelect={onSelectProduct} />
    </div>
  );
};
