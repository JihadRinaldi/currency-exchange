/**
 * Common types for the currency exchange application
 */


/**
 * Represents a currency exchange rate pair
 */
export type ExchangeRate = {
  fromCurrency: Currency;
  toCurrency: Currency;
  rate: number;
};

export type Currency = string;

/**
 * Represents the state of an API request
 */
export type RequestState<T> = {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
};

/**
 * Represents a favorite currency pair
 */
export type FavoritePair = {
  id: string; // Format: "FROM-TO" (e.g., "USD-EUR")
  fromCurrency: Currency;
  toCurrency: Currency;
};

/**
 * Represents the form data for currency conversion
 */
export type ConversionFormData = {
  amount: number;
  fromCurrency: Currency;
  toCurrency: Currency;
};

/**
 * Represents the result of a currency conversion
 */
export type ConversionResult = {
  amount: number;
  fromCurrency: Currency;
  toCurrency: Currency;
  result: number;
  date: string;
};