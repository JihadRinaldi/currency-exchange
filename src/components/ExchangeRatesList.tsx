import React from "react";
import { ExchangeRate } from "../types";
import { UI_TEXTS } from "../utils/constant";

type ExchangeRatesListProps = {
  rates: ExchangeRate[] | null;
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
  onToggleFavorite: (fromCurrency: string, toCurrency: string) => void;
  isFavorite: (fromCurrency: string, toCurrency: string) => boolean;
};

/**
 * Component for displaying a list of exchange rates
 */
export const ExchangeRatesList: React.FC<ExchangeRatesListProps> = ({
  rates,
  isLoading,
  error,
  onRetry,
  onToggleFavorite,
  isFavorite,
}) => {
  if (isLoading) {
    return <div className="loading-state">{UI_TEXTS.LOADING}</div>;
  }

  if (error) {
    return (
      <div className="error-state">
        <p>{UI_TEXTS.ERROR}</p>
        <button onClick={onRetry} className="retry-button">
          {UI_TEXTS.RETRY}
        </button>
      </div>
    );
  }

  if (!rates || rates.length === 0) {
    return <div className="empty-state">{UI_TEXTS.NO_RESULTS}</div>;
  }

  return (
    <div className="rates-list">
      {rates.map((rate) => (
        <div key={rate.toCurrency} className="rate-item">
          <div className="rate-info">
            <span className="rate-currencies">
              {rate.fromCurrency} → {rate.toCurrency}:
            </span>
            <span className="rate-value">{rate.rate.toFixed(4)}</span>
          </div>
          <button
            className={`favorite-button ${isFavorite(rate.fromCurrency, rate.toCurrency) ? "favorited" : ""}`}
            onClick={() => onToggleFavorite(rate.fromCurrency, rate.toCurrency)}
            aria-pressed={isFavorite(rate.fromCurrency, rate.toCurrency)}
            aria-label={`${isFavorite(rate.fromCurrency, rate.toCurrency) ? "Remove from" : "Add to"} favorites`}
          >
            {isFavorite(rate.fromCurrency, rate.toCurrency) ? "★" : "☆"}
          </button>
        </div>
      ))}
    </div>
  );
};