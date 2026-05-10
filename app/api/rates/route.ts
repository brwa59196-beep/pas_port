import { NextResponse } from "next/server";
import type { CurrencyCode, CurrencyRatesResponse } from "@/lib/currency";
import { fallbackRates, normalizeRates } from "@/lib/currency";

export const revalidate = 3600;

const requiredQuotes: Exclude<CurrencyCode, "USD">[] = [
  "AMD",
  "RUB",
  "EUR",
  "CNY",
];
const frankfurterUrl =
  "https://api.frankfurter.dev/v2/rates?base=USD&quotes=AMD,RUB,EUR,CNY";
const openExchangeUrl = "https://open.er-api.com/v6/latest/USD";

function today() {
  return new Date().toISOString().slice(0, 10);
}

function assertCompleteRates(rates: Partial<Record<CurrencyCode, number>>) {
  for (const quote of requiredQuotes) {
    if (typeof rates[quote] !== "number" || !Number.isFinite(rates[quote])) {
      throw new Error(`Missing or invalid ${quote} rate`);
    }
  }
}

async function fetchFrankfurter(): Promise<CurrencyRatesResponse> {
  const response = await fetch(frankfurterUrl, { next: { revalidate } });

  if (!response.ok) {
    throw new Error(`Frankfurter failed: ${response.status}`);
  }

  const payload = (await response.json()) as
    | {
        date?: string;
        base?: string;
        quote?: CurrencyCode;
        rate?: number;
      }[]
    | {
        date?: string;
        rates?: Partial<Record<CurrencyCode, number>>;
      };

  const rates: Partial<Record<CurrencyCode, number>> = { USD: 1 };
  let date = today();

  if (Array.isArray(payload)) {
    for (const item of payload) {
      if (item.date) {
        date = item.date;
      }

      if (
        item.base === "USD" &&
        item.quote &&
        requiredQuotes.includes(item.quote as Exclude<CurrencyCode, "USD">) &&
        typeof item.rate === "number" &&
        Number.isFinite(item.rate)
      ) {
        rates[item.quote] = item.rate;
      }
    }
  } else {
    date = payload.date ?? date;
    Object.assign(rates, payload.rates ?? {});
  }

  assertCompleteRates(rates);

  return {
    base: "USD",
    source: "frankfurter",
    date,
    rates: normalizeRates(rates),
  };
}

async function fetchOpenExchange(): Promise<CurrencyRatesResponse> {
  const response = await fetch(openExchangeUrl, { next: { revalidate } });

  if (!response.ok) {
    throw new Error(`ExchangeRate Open Access failed: ${response.status}`);
  }

  const payload = (await response.json()) as {
    result?: string;
    time_last_update_utc?: string;
    rates?: Partial<Record<CurrencyCode, number>>;
  };

  if (payload.result && payload.result !== "success") {
    throw new Error(`ExchangeRate Open Access failed: ${payload.result}`);
  }

  assertCompleteRates(payload.rates ?? {});
  const rates = normalizeRates(payload.rates ?? {});

  return {
    base: "USD",
    source: "open-er-api",
    date: payload.time_last_update_utc
      ? new Date(payload.time_last_update_utc).toISOString().slice(0, 10)
      : today(),
    rates,
  };
}

export async function GET() {
  try {
    return NextResponse.json(await fetchFrankfurter());
  } catch {
    try {
      return NextResponse.json(await fetchOpenExchange());
    } catch {
      return NextResponse.json({
        base: "USD",
        source: "fallback",
        date: today(),
        rates: fallbackRates,
      } satisfies CurrencyRatesResponse);
    }
  }
}
