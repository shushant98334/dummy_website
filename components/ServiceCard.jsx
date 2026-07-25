window.ServiceCard = function ServiceCard({ title, description, icon, features }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="text-3xl">{icon}</div>
      <h3 className="mt-4 text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
      <ul className="mt-4 space-y-2 text-sm text-slate-600">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <span className="text-sky-700">•</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
