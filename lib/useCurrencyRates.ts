"use client";

import { useEffect, useState } from "react";
import type { CurrencyRatesResponse } from "@/lib/currency";
import { fallbackRates, normalizeRates } from "@/lib/currency";

const fallbackResponse: CurrencyRatesResponse = {
  base: "USD",
  source: "fallback",
  date: new Date().toISOString().slice(0, 10),
  rates: fallbackRates,
};

export function useCurrencyRates() {
  const [rates, setRates] =
    useState<CurrencyRatesResponse["rates"]>(fallbackRates);
  const [source, setSource] =
    useState<CurrencyRatesResponse["source"]>("fallback");
  const [date, setDate] = useState(fallbackResponse.date);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadRates() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch("/api/rates");

        if (!response.ok) {
          throw new Error(`Rates request failed: ${response.status}`);
        }

        const payload = (await response.json()) as CurrencyRatesResponse;

        if (!active) {
          return;
        }

        setRates(normalizeRates(payload.rates));
        setSource(payload.source);
        setDate(payload.date);
      } catch (caught) {
        if (!active) {
          return;
        }

        setRates(fallbackRates);
        setSource("fallback");
        setDate(fallbackResponse.date);
        setError(
          caught instanceof Error
            ? caught.message
            : "Не удалось загрузить курсы",
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadRates();

    return () => {
      active = false;
    };
  }, []);

  return { rates, source, date, loading, error };
}
