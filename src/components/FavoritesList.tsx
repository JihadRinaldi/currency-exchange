import React from "react";
import { FavoritePair } from "../types";
import { UI_TEXTS } from "../utils/constant";

type FavoritesListProps = {
  favorites: FavoritePair[];
  rates: Record<string, number> | null;
  onRemoveFavorite: (fromCurrency: string, toCurrency: string) => void;
};

/**
 * Component for displaying favorite currency pairs
 */
export const FavoritesList: React.FC<FavoritesListProps> = ({
  favorites,
  rates,
  onRemoveFavorite,
}) => {
  if (favorites.length === 0) {
    return <div className="empty-favorites">{UI_TEXTS.NO_FAVORITES}</div>;
  }

  return (
    <div className="favorites-list">
      <h3>Favorites</h3>
      <div className="favorites-items">
        {favorites.map((favorite) => {
          const rate = rates?.[favorite.toCurrency];
          
          return (
            <div key={favorite.id} className="favorite-item">
              <div className="favorite-info">
                <span className="favorite-currencies">
                  {favorite.fromCurrency} → {favorite.toCurrency}:
                </span>
                {rate ? (
                  <span className="favorite-rate">{rate.toFixed(4)}</span>
                ) : (
                  <span className="favorite-rate-unavailable">-</span>
                )}
              </div>
              <button
                className="remove-favorite"
                onClick={() => onRemoveFavorite(favorite.fromCurrency, favorite.toCurrency)}
                aria-label={`Remove ${favorite.fromCurrency} to ${favorite.toCurrency} from favorites`}
              >
                ★
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};