/**
 * Constants for the currency exchange application
 */

// Default values
export const DEFAULT_BASE_CURRENCY = "USD";
export const DEFAULT_DEBOUNCE_DELAY = 300; // ms

// LocalStorage keys
export const FAVORITES_STORAGE_KEY = "currency-exchange-favorites";

// UI text
export const UI_TEXTS = {
  LOADING: "Loading exchange rates...",
  ERROR: "Failed to load exchange rates.",
  RETRY: "Retry",
  NO_RESULTS: "No currencies found matching your search.",
  NO_FAVORITES: "You haven't added any favorites yet.",
  CONVERSION_RESULT: (amount: number, from: string, to: string, result: number) =>
    `${amount} ${from} = ${result.toFixed(2)} ${to}`,
};

// Form validation messages
export const VALIDATION_MESSAGES = {
  REQUIRED: "This field is required",
  POSITIVE_AMOUNT: "Amount must be greater than 0",
  DIFFERENT_CURRENCIES: "From and To currencies must be different",
};