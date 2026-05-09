"use client";

import { useEffect, useState } from "react";
import type { CurrencyCode } from "@/lib/currency";
import { isCurrencyCode } from "@/lib/currency";

const storageKey = "pas_port_currency";

export function useStoredCurrency(defaultCurrency: CurrencyCode = "USD") {
  const [currency, setCurrencyState] = useState<CurrencyCode>(defaultCurrency);

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);

    if (stored && isCurrencyCode(stored)) {
      setCurrencyState(stored);
    }
  }, []);

  function setCurrency(currencyCode: CurrencyCode) {
    setCurrencyState(currencyCode);
    window.localStorage.setItem(storageKey, currencyCode);
  }

  return [currency, setCurrency] as const;
}
