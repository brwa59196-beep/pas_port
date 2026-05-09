export type CurrencyCode = "USD" | "AMD" | "RUB" | "EUR" | "CNY";

export type CurrencySource = "frankfurter" | "open-er-api" | "fallback";

export type CurrencyRatesResponse = {
  base: "USD";
  source: CurrencySource;
  date: string;
  rates: Record<CurrencyCode, number>;
};

export const currencies: {
  code: CurrencyCode;
  label: string;
  symbol: string;
}[] = [
  { code: "USD", label: "USD", symbol: "$" },
  { code: "AMD", label: "AMD", symbol: "֏" },
  { code: "RUB", label: "RUB", symbol: "₽" },
  { code: "EUR", label: "EUR", symbol: "€" },
  { code: "CNY", label: "CNY", symbol: "¥" },
];

export const fallbackRates: Record<CurrencyCode, number> = {
  USD: 1,
  AMD: 390,
  RUB: 90,
  EUR: 0.92,
  CNY: 7.2,
};

export function normalizeRates(
  input: Partial<Record<CurrencyCode, number>>,
): Record<CurrencyCode, number> {
  return {
    USD: 1,
    AMD: typeof input.AMD === "number" ? input.AMD : fallbackRates.AMD,
    RUB: typeof input.RUB === "number" ? input.RUB : fallbackRates.RUB,
    EUR: typeof input.EUR === "number" ? input.EUR : fallbackRates.EUR,
    CNY: typeof input.CNY === "number" ? input.CNY : fallbackRates.CNY,
  };
}

export function convertCurrency(
  amountUsd: number,
  currency: CurrencyCode,
  rates: Record<CurrencyCode, number>,
) {
  return amountUsd * rates[currency];
}

export function formatCurrency(
  amountUsd: number,
  currency: CurrencyCode,
  rates: Record<CurrencyCode, number>,
) {
  const converted = convertCurrency(amountUsd, currency, rates);

  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "AMD" || currency === "RUB" ? 0 : 2,
  }).format(converted);
}

export function isCurrencyCode(value: string): value is CurrencyCode {
  return ["USD", "AMD", "RUB", "EUR", "CNY"].includes(value);
}
