export function BarChart({
  values,
  labels,
}: {
  values: number[];
  labels?: string[];
}) {
  return (
    <div className="flex h-52 items-end gap-3 rounded-3xl bg-slate-50 p-5">
      {values.map((value, index) => (
        <div
          key={`${value}-${index}`}
          className="flex flex-1 flex-col items-center gap-2"
        >
          <div
            className="w-full rounded-t-2xl bg-gradient-to-t from-apaven-blue to-apaven-cyan transition-all"
            style={{ height: `${Math.max(value, 10)}%` }}
            title={`${value}%`}
          />
          <span className="text-xs font-semibold text-slate-500">
            {labels?.[index] ?? index + 1}
          </span>
        </div>
      ))}
    </div>
  );
}

export function ProgressBar({
  value,
  label,
}: {
  value: number;
  label?: string;
}) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs font-semibold text-slate-500">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-apaven-blue to-apaven-cyan"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
