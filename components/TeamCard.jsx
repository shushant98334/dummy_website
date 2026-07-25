window.TeamCard = function TeamCard({ name, role, bio, icon }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-lg font-semibold text-sky-700">
        {icon}
      </div>
      <h3 className="mt-4 text-xl font-semibold text-slate-900">{name}</h3>
      <p className="mt-1 text-sm font-semibold text-sky-700">{role}</p>
      <p className="mt-3 leading-7 text-slate-600">{bio}</p>
    </div>
  );
};
