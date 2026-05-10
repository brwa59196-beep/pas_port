import { statusTone } from "@/lib/data";

const toneClass = {
  green: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  amber: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  red: "bg-red-50 text-red-700 ring-1 ring-red-200",
  blue: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
  slate: "bg-slate-100 text-slate-700 ring-1 ring-slate-200",
};

export function StatusBadge({ status }: { status: string }) {
  const tone = statusTone(status);
  return <span className={`chip ${toneClass[tone]}`}>{status}</span>;
}
