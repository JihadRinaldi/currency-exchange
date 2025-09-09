import React, { useState, useEffect } from "react";
import { ConversionResult, Currency } from "../types";
import { DEFAULT_BASE_CURRENCY, UI_TEXTS } from "../utils/constant";

type CurrencyConverterProps = {
  currencies: Currency[];
  onConvert: (amount: number, from: Currency, to: Currency) => void;
  isLoading: boolean;
  error: Error | null;
  result: ConversionResult | null;
  validationErrors: {
    amount?: string;
    fromCurrency?: string;
    toCurrency?: string;
    general?: string;
  };
};

/**
 * Component for converting between currencies
 */
export const CurrencyConverter: React.FC<CurrencyConverterProps> = ({
  currencies,
  onConvert,
  isLoading,
  error,
  result,
  validationErrors,
}) => {
  const [amount, setAmount] = useState<number | "">("");
  const [fromCurrency, setFromCurrency] = useState<Currency>(DEFAULT_BASE_CURRENCY);
  const [toCurrency, setToCurrency] = useState<Currency>("");

  // Set default toCurrency when currencies are loaded
  useEffect(() => {
    if (currencies.length > 0 && !toCurrency) {
      // Find a currency that's not the same as fromCurrency
      const defaultTo = currencies.find((c) => c !== fromCurrency) || currencies[0];
      setToCurrency(defaultTo);
    }
  }, [currencies, fromCurrency, toCurrency]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount && fromCurrency && toCurrency) {
      onConvert(Number(amount), fromCurrency, toCurrency);
    }
  };

  return (
    <div className="currency-converter">
      <h3>Currency Converter</h3>
      <form onSubmit={handleSubmit} className="converter-form">
        <div className="form-group">
          <label htmlFor="amount">Amount</label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value ? Number(e.target.value) : "")}
            min="0.01"
            step="0.01"
            placeholder="Enter amount"
            required
            aria-invalid={!!validationErrors.amount}
            aria-describedby={validationErrors.amount ? "amount-error" : undefined}
          />
          {validationErrors.amount && (
            <div id="amount-error" className="error-message">
              {validationErrors.amount}
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="from-currency">From</label>
          <select
            id="from-currency"
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value as Currency)}
            required
            aria-invalid={!!validationErrors.fromCurrency}
            aria-describedby={validationErrors.fromCurrency ? "from-error" : undefined}
          >
            <option value="">Select currency</option>
            {currencies.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
          {validationErrors.fromCurrency && (
            <div id="from-error" className="error-message">
              {validationErrors.fromCurrency}
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="to-currency">To</label>
          <select
            id="to-currency"
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value as Currency)}
            required
            aria-invalid={!!validationErrors.toCurrency}
            aria-describedby={validationErrors.toCurrency ? "to-error" : undefined}
          >
            <option value="">Select currency</option>
            {currencies.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
          {validationErrors.toCurrency && (
            <div id="to-error" className="error-message">
              {validationErrors.toCurrency}
            </div>
          )}
        </div>

        {validationErrors.general && (
          <div className="error-message general-error">
            {validationErrors.general}
          </div>
        )}

        <button
          type="submit"
          className="convert-button"
          disabled={isLoading || !amount || !fromCurrency || !toCurrency}
        >
          {isLoading ? "Converting..." : "Convert"}
        </button>
      </form>

      {error && <div className="error-message">{error.message}</div>}

      {result && (
        <div className="conversion-result">
          {UI_TEXTS.CONVERSION_RESULT(
            result.amount,
            result.fromCurrency,
            result.toCurrency,
            result.result
          )}
          <div className="conversion-date">Rate as of {result.date}</div>
        </div>
      )}
    </div>
  );
};