import { NextResponse } from "next/server";
import type { CurrencyRatesResponse } from "@/lib/currency";
import { fallbackRates, normalizeRates } from "@/lib/currency";

export const revalidate = 3600;

const frankfurterUrl =
  "https://api.frankfurter.dev/v2/rates?base=USD&quotes=AMD,RUB,EUR,CNY";
const openExchangeUrl = "https://open.er-api.com/v6/latest/USD";

function today() {
  return new Date().toISOString().slice(0, 10);
}

async function fetchFrankfurter(): Promise<CurrencyRatesResponse> {
  const response = await fetch(frankfurterUrl, { next: { revalidate } });

  if (!response.ok) {
    throw new Error(`Frankfurter failed: ${response.status}`);
  }

  const payload = (await response.json()) as {
    base?: string;
    date?: string;
    rates?: Partial<Record<keyof typeof fallbackRates, number>>;
  };

  return {
    base: "USD",
    source: "frankfurter",
    date: payload.date ?? today(),
    rates: normalizeRates(payload.rates ?? {}),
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
    rates?: Partial<Record<keyof typeof fallbackRates, number>>;
  };

  if (payload.result && payload.result !== "success") {
    throw new Error(`ExchangeRate Open Access failed: ${payload.result}`);
  }

  return {
    base: "USD",
    source: "open-er-api",
    date: payload.time_last_update_utc
      ? new Date(payload.time_last_update_utc).toISOString().slice(0, 10)
      : today(),
    rates: normalizeRates(payload.rates ?? {}),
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
