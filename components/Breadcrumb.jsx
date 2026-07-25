window.Breadcrumb = function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-400">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {index > 0 && <span>/</span>}
            {item.href ? (
              <button type="button" onClick={() => item.onClick()} className="hover:text-white">{item.label}</button>
            ) : (
              <span className="text-slate-200">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
