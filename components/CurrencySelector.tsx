"use client";

import type { CurrencyCode, CurrencySource } from "@/lib/currency";
import { currencies } from "@/lib/currency";

type CurrencySelectorProps = {
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  source: CurrencySource;
  date: string;
  loading?: boolean;
};

export function CurrencySelector({
  currency,
  onCurrencyChange,
  source,
  date,
  loading = false,
}: CurrencySelectorProps) {
  const isFallback = source === "fallback" && !loading;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-soft">
      <label className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
        Валюта
      </label>
      <select
        className="input mt-2 w-full"
        value={currency}
        onChange={(event) =>
          onCurrencyChange(event.target.value as CurrencyCode)
        }
      >
        {currencies.map((item) => (
          <option key={item.code} value={item.code}>
            {item.label} · {item.symbol}
          </option>
        ))}
      </select>
      <p className="mt-3 text-xs leading-5 text-slate-500">
        Базовые суммы демо хранятся в USD и пересчитываются по выбранной валюте.
      </p>
      {isFallback ? (
        <p className="mt-3 rounded-2xl bg-amber-50 px-3 py-2 text-xs font-semibold leading-5 text-amber-800 ring-1 ring-amber-200">
          Используются demo fallback rates. Это не реальные рыночные курсы.
        </p>
      ) : (
        <p className="mt-3 text-xs font-semibold text-slate-500">
          {loading ? "Загрузка курсов..." : `Курсы: ${source} · дата: ${date}`}
        </p>
      )}
    </div>
  );
}
