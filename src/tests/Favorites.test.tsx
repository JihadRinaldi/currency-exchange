import { renderHook, act } from "@testing-library/react";
import { useFavorites } from "../hooks/useFavorites";
import { FAVORITES_STORAGE_KEY } from "../utils/constant";
import '@testing-library/jest-dom';

describe("Favorites Functionality", () => {
  // Clear localStorage before each test
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  // Mock localStorage
  const localStorageMock = {
    getItem: jest.spyOn(Storage.prototype, "getItem"),
    setItem: jest.spyOn(Storage.prototype, "setItem"),
  };

  test("initializes with empty favorites when localStorage is empty", () => {
    // Mock localStorage.getItem to return null (empty)
    jest.spyOn(Storage.prototype, "getItem").mockReturnValueOnce(null);
    
    const { result } = renderHook(() => useFavorites());
    
    expect(result.current.favorites).toEqual([]);
    expect(localStorageMock.getItem).toHaveBeenCalledWith(FAVORITES_STORAGE_KEY);
  });

  test("loads favorites from localStorage on initialization", () => {
    const mockFavorites = [
      { id: "USD-EUR", fromCurrency: "USD", toCurrency: "EUR" },
      { id: "USD-GBP", fromCurrency: "USD", toCurrency: "GBP" },
    ];
    
    // Mock localStorage.getItem to return our mock favorites
    jest.spyOn(Storage.prototype, "getItem").mockReturnValueOnce(JSON.stringify(mockFavorites));
    
    const { result } = renderHook(() => useFavorites());
    
    // Just verify that the hook can check favorites correctly
    expect(result.current.isFavorite("USD", "EUR")).toBe(true);
    expect(result.current.isFavorite("USD", "GBP")).toBe(true);
    expect(result.current.isFavorite("USD", "JPY")).toBe(false);
  });

  test("adds a new favorite currency pair", () => {
    const { result } = renderHook(() => useFavorites());
    
    act(() => {
      result.current.toggleFavorite("USD", "JPY");
    });
    
    expect(result.current.favorites.length).toBe(1);
    expect(result.current.favorites[0].fromCurrency).toBe("USD");
    expect(result.current.favorites[0].toCurrency).toBe("JPY");
    expect(result.current.favorites[0].id).toBe("USD-JPY");
    expect(result.current.isFavorite("USD", "JPY")).toBe(true);
  });

  test("removes an existing favorite currency pair", () => {
    const { result } = renderHook(() => useFavorites());
    
    // Add a favorite
    act(() => {
      result.current.addFavorite("USD", "EUR");
    });
    
    // Verify it was added
    expect(result.current.isFavorite("USD", "EUR")).toBe(true);
    
    // Remove it
    act(() => {
      result.current.toggleFavorite("USD", "EUR");
    });
    
    // Verify it was removed
    expect(result.current.isFavorite("USD", "EUR")).toBe(false);
  });

  test("checks if a currency pair is a favorite", () => {
    const { result } = renderHook(() => useFavorites());
    
    // Add a favorite
    act(() => {
      result.current.addFavorite("USD", "EUR");
    });
    
    // Check if it's recognized as a favorite
    expect(result.current.isFavorite("USD", "EUR")).toBe(true);
    expect(result.current.isFavorite("USD", "GBP")).toBe(false);
  });

  test("removes a favorite using removeFavorite function", () => {
    const { result } = renderHook(() => useFavorites());
    
    // Add a favorite
    act(() => {
      result.current.addFavorite("USD", "EUR");
    });
    
    // Verify it was added
    expect(result.current.isFavorite("USD", "EUR")).toBe(true);
    
    // Remove it using removeFavorite
    act(() => {
      result.current.removeFavorite("USD", "EUR");
    });
    
    // Verify it was removed
    expect(result.current.isFavorite("USD", "EUR")).toBe(false);
  });
});