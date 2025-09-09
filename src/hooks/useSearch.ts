import { useState, useCallback, useMemo } from "react";
import { useDebounce } from "./useDebounce";
import { ExchangeRate } from "../types";
import { DEFAULT_DEBOUNCE_DELAY } from "../utils/constant";

/**
 * Custom hook for searching and filtering exchange rates
 */
export const useSearch = (rates: ExchangeRate[] | null, delay = DEFAULT_DEBOUNCE_DELAY) => {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery, delay);

  /**
   * Handle search input change
   */
  const handleSearchChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  }, []);

  /**
   * Filter rates based on the debounced search query
   */
  const filteredRates = useMemo(() => {
    if (!rates) return null;
    if (!debouncedQuery) return rates;

    const query = debouncedQuery.toLowerCase();
    return rates.filter((rate) =>
      rate.toCurrency.toLowerCase().includes(query)
    );
  }, [rates, debouncedQuery]);

  return {
    searchQuery,
    debouncedQuery,
    handleSearchChange,
    filteredRates,
    setSearchQuery,
  };
};