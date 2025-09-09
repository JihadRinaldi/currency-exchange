import { useState, useEffect, useCallback } from "react";
import { getLatestRates } from "../utils/api";
import { ExchangeRate, RequestState, Currency } from "../types";
import { DEFAULT_BASE_CURRENCY } from "../utils/constant";

/**
 * Custom hook for fetching and managing exchange rates
 */
export const useExchangeRates = (baseCurrency: Currency = DEFAULT_BASE_CURRENCY) => {
  const [state, setState] = useState<RequestState<ExchangeRate[]>>({
    data: null,
    isLoading: false,
    error: null,
  });
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const fetchRates = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await getLatestRates(baseCurrency);
      
      // Transform the response into an array of ExchangeRate objects
      const rates: ExchangeRate[] = Object.entries(response.rates).map(
        ([toCurrency, rate]) => ({
          fromCurrency: baseCurrency,
          toCurrency: toCurrency as Currency,
          rate,
        })
      );

      setState({
        data: rates,
        isLoading: false,
        error: null,
      });
      setLastUpdated(response.date);
    } catch (error) {
      setState({
        data: null,
        isLoading: false,
        error: error instanceof Error ? error : new Error(String(error)),
      });
    }
  }, [baseCurrency]);

  // Fetch rates on initial render and when baseCurrency changes
  useEffect(() => {
    fetchRates();
  }, [fetchRates]);

  // Auto-refresh rates every 60 seconds (stretch goal)
  useEffect(() => {
    const intervalId = setInterval(() => {
      fetchRates();
    }, 60000); // 60 seconds

    return () => clearInterval(intervalId);
  }, [fetchRates]);

  return {
    ...state,
    lastUpdated,
    refetch: fetchRates,
    baseCurrency,
  };
};