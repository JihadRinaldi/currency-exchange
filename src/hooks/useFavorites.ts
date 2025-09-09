import { useState, useEffect } from "react";
import { FavoritePair } from "../types";
import { FAVORITES_STORAGE_KEY } from "../utils/constant";

/**
 * Custom hook for managing favorite currency pairs with localStorage persistence
 */
export const useFavorites = () => {
  const [favorites, setFavorites] = useState<FavoritePair[]>([]);

  // Load favorites from localStorage on initial render
  useEffect(() => {
    const storedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (storedFavorites) {
      try {
        setFavorites(JSON.parse(storedFavorites));
      } catch (error) {
        console.error("Failed to parse favorites from localStorage:", error);
        // If parsing fails, reset localStorage
        // localStorage.removeItem(FAVORITES_STORAGE_KEY);
      }
    }
  }, []);

  /**
   * Add a currency pair to favorites
   */
  const addFavorite = (fromCurrency: string, toCurrency: string) => {
    const id = `${fromCurrency}-${toCurrency}`;
    // Check if already in favorites
    if (!favorites.some((fav) => fav.id === id)) {
      const updatedFavorites = [...favorites, { id, fromCurrency, toCurrency }];
      // Update localStorage immediately
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(updatedFavorites));
      setFavorites(updatedFavorites);
    }
  };

  /**
   * Remove a currency pair from favorites
   */
  const removeFavorite = (fromCurrency: string, toCurrency: string) => {
    const id = `${fromCurrency}-${toCurrency}`;
    const updatedFavorites = favorites.filter((fav) => fav.id !== id);
    // Update localStorage immediately
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(updatedFavorites));
    setFavorites(updatedFavorites);
  };

  /**
   * Toggle a currency pair in favorites
   */
  const toggleFavorite = (fromCurrency: string, toCurrency: string) => {
    const id = `${fromCurrency}-${toCurrency}`;
    const existingIndex = favorites.findIndex((fav) => fav.id === id);

    if (existingIndex >= 0) {
      removeFavorite(fromCurrency, toCurrency);
    } else {
      addFavorite(fromCurrency, toCurrency);
    }
  };

  /**
   * Check if a currency pair is in favorites
   */
  const isFavorite = (fromCurrency: string, toCurrency: string) => {
    const id = `${fromCurrency}-${toCurrency}`;
    return favorites.some((fav) => fav.id === id);
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
  };
};