export function KpiCard({
  label,
  value,
  hint,
  accent = "blue",
}: {
  label: string;
  value: string;
  hint: string;
  accent?: "blue" | "green" | "amber" | "red";
}) {
  const accents = {
    blue: "from-blue-500 to-cyan-400",
    green: "from-emerald-500 to-teal-400",
    amber: "from-amber-500 to-orange-400",
    red: "from-red-500 to-rose-400",
  };
  return (
    <div className="card p-5">
      <div
        className={`mb-5 h-1.5 w-20 rounded-full bg-gradient-to-r ${accents[accent]}`}
      />
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-black text-ink">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{hint}</p>
    </div>
  );
}
