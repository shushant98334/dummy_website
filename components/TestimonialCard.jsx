window.TestimonialCard = function TestimonialCard({ quote, name, role }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
      <p className="leading-7 text-slate-600">“{quote}”</p>
      <div className="mt-4 font-semibold text-slate-900">{name}</div>
      <div className="text-sm text-sky-700">{role}</div>
    </div>
  );
};
