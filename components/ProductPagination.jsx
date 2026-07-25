window.ProductPagination = function ProductPagination({ page, totalPages, onPageChange }) {
  return (
    <div className="mt-8 flex items-center justify-center gap-2">
      {Array.from({ length: totalPages }, (_, index) => index + 1).map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => onPageChange(value)}
          className={`rounded-full px-3 py-2 text-sm ${page === value ? "bg-cyan-500 text-slate-950" : "border border-white/10 bg-slate-900/80 text-slate-300"}`}
        >
          {value}
        </button>
      ))}
    </div>
  );
};
