import React, { useEffect, useState } from "react";
import { ExchangeRatesList } from "./ExchangeRatesList";
import { SearchBar } from "./SearchBar";
import { FavoritesList } from "./FavoritesList";
import { CurrencyConverter } from "./CurrencyConverter";
import { useExchangeRates } from "../hooks/useExchangeRates";
import { useSearch } from "../hooks/useSearch";
import { useFavorites } from "../hooks/useFavorites";
import { useConverter } from "../hooks/useConverter";
import { getCurrencies } from "../utils/api";
import { DEFAULT_BASE_CURRENCY } from "../utils/constant";
import { Currency } from "../types";

// Base Currency Selector component
interface BaseCurrencySelectorProps {
  currencies: Currency[];
  selectedCurrency: Currency;
  onChange: (currency: Currency) => void;
  isLoading: boolean;
}

const BaseCurrencySelector: React.FC<BaseCurrencySelectorProps> = ({
  currencies,
  selectedCurrency,
  onChange,
  isLoading,
}) => {
  return (
    <div className="base-currency-selector">
      <label htmlFor="base-currency">Base Currency:</label>
      <select
        id="base-currency"
        value={selectedCurrency}
        onChange={(e) => onChange(e.target.value as Currency)}
        disabled={isLoading}
      >
        {currencies.map((currency) => (
          <option key={currency} value={currency}>
            {currency}
          </option>
        ))}
      </select>
    </div>
  );
};

/**
 * Main container component for the currency exchange application
 */
export const CurrencyExchange: React.FC = () => {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [, setCurrenciesLoading] = useState(false);
  const [, setCurrenciesError] = useState<Error | null>(null);
  const [selectedBaseCurrency, setSelectedBaseCurrency] = useState<Currency>(DEFAULT_BASE_CURRENCY);

  const {
    data: rates,
    isLoading: ratesLoading,
    error: ratesError,
    refetch: refetchRates,
    lastUpdated,
    baseCurrency,
  } = useExchangeRates(selectedBaseCurrency);

  const { searchQuery, handleSearchChange, filteredRates } = useSearch(rates);
  const { favorites, toggleFavorite, removeFavorite, isFavorite } = useFavorites();
  const {
    data: conversionResult,
    isLoading: conversionLoading,
    error: conversionError,
    convert,
    validationErrors,
  } = useConverter();

  // Fetch available currencies
  useEffect(() => {
    const fetchCurrencies = async () => {
      setCurrenciesLoading(true);
      setCurrenciesError(null);

      try {
        const currenciesData = await getCurrencies();
        setCurrencies(Object.keys(currenciesData));
      } catch (error) {
        setCurrenciesError(
          error instanceof Error ? error : new Error(String(error))
        );
      } finally {
        setCurrenciesLoading(false);
      }
    };

    fetchCurrencies();
  }, []);

  // Handle currency conversion
  const handleConvert = (amount: number, from: Currency, to: Currency) => {
    convert({ amount, fromCurrency: from, toCurrency: to });
  };

  // Get rates for favorites
  const favoriteRates = rates
    ? Object.fromEntries(
        rates
          .filter((rate) =>
            favorites.some((fav) => fav.toCurrency === rate.toCurrency)
          )
          .map((rate) => [rate.toCurrency, rate.rate])
      )
    : null;

  return (
    <div className="currency-exchange">
      <header className="exchange-header">
        <h1>Currency Exchange</h1>
        {lastUpdated && (
          <div className="last-updated">
            Rates updated: <time dateTime={lastUpdated}>{lastUpdated}</time>
          </div>
        )}
      </header>

      <div className="exchange-container">
        <div className="rates-container">
          <div className="rates-header">
            <h2>Exchange Rates</h2>
            <BaseCurrencySelector
              currencies={currencies}
              selectedCurrency={selectedBaseCurrency}
              onChange={setSelectedBaseCurrency}
              isLoading={ratesLoading}
            />
          </div>

          <SearchBar searchQuery={searchQuery} onSearchChange={handleSearchChange} />

          <ExchangeRatesList
            rates={filteredRates}
            isLoading={ratesLoading}
            error={ratesError}
            onRetry={refetchRates}
            onToggleFavorite={toggleFavorite}
            isFavorite={isFavorite}
          />

          {favorites.length > 0 && (
            <FavoritesList
              favorites={favorites}
              rates={favoriteRates}
              onRemoveFavorite={removeFavorite}
            />
          )}
        </div>

        <div className="converter-container">
          <CurrencyConverter
            currencies={currencies}
            onConvert={handleConvert}
            isLoading={conversionLoading}
            error={conversionError}
            result={conversionResult}
            validationErrors={validationErrors}
          />
        </div>
      </div>
    </div>
  );
};