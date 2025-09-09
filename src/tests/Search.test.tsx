import { renderHook, act } from "@testing-library/react";
import { useSearch } from "../hooks/useSearch";
import { ExchangeRate } from "../types";
import '@testing-library/jest-dom';

// Setup Jest fake timers
jest.useFakeTimers();

describe("Search Functionality", () => {
  const mockRates: ExchangeRate[] = [
    { fromCurrency: "USD", toCurrency: "EUR", rate: 0.93 },
    { fromCurrency: "USD", toCurrency: "GBP", rate: 0.79 },
    { fromCurrency: "USD", toCurrency: "JPY", rate: 150.2 },
    { fromCurrency: "USD", toCurrency: "CAD", rate: 1.35 },
  ];

  test("filters rates based on search query", () => {
    // Use a short debounce delay for testing
    const { result } = renderHook(() => useSearch(mockRates, 100));

    // Initial state should have all rates
    expect(result.current.filteredRates).toEqual(mockRates);
    expect(result.current.filteredRates?.length).toBe(4);

    // Update search query to filter for currencies containing 'E'
    act(() => {
      result.current.handleSearchChange({ target: { value: "E" } } as React.ChangeEvent<HTMLInputElement>);
    });
    
    // Fast-forward timers to trigger the debounce
    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Should only show EUR
    expect(result.current.filteredRates?.length).toBe(1);
    expect(result.current.filteredRates?.[0].toCurrency).toBe("EUR");

    // Update search query to filter for currencies containing 'P'
    act(() => {
      result.current.handleSearchChange({ target: { value: "P" } } as React.ChangeEvent<HTMLInputElement>);
    });
    
    // Fast-forward timers to trigger the debounce
    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Should only show GBP and JPY
    expect(result.current.filteredRates?.length).toBe(2);
    expect(result.current.filteredRates?.some(rate => rate.toCurrency === "GBP")).toBe(true);
    expect(result.current.filteredRates?.some(rate => rate.toCurrency === "JPY")).toBe(true);

    // Clear search query
    act(() => {
      result.current.handleSearchChange({ target: { value: "" } } as React.ChangeEvent<HTMLInputElement>);
    });
    
    // Fast-forward timers to trigger the debounce
    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Should show all rates again
    expect(result.current.filteredRates).toEqual(mockRates);
    expect(result.current.filteredRates?.length).toBe(4);
  });

  test("handles null rates gracefully", () => {
    const { result } = renderHook(() => useSearch(null));
    
    expect(result.current.filteredRates).toBeNull();
    
    // Update search query
    act(() => {
      result.current.handleSearchChange({ target: { value: "EUR" } } as React.ChangeEvent<HTMLInputElement>);
    });
    
    // Should still handle null rates
    expect(result.current.filteredRates).toBeNull();
  });
});