import { renderHook, act } from "@testing-library/react";
import { useConverter } from "../hooks/useConverter";
import * as api from "../utils/api";
import '@testing-library/jest-dom';


// Mock the API module
jest.mock("../utils/api", () => ({
  convertCurrency: jest.fn(),
}));

describe("Currency Converter", () => {
  const mockConversionResponse = {
    amount: 100,
    base: "USD",
    date: "2023-04-20",
    rates: {
      EUR: 93.45,
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (api.convertCurrency as jest.Mock).mockResolvedValue(mockConversionResponse);
  });

  test("converts currency correctly", async () => {
    const { result } = renderHook(() => useConverter());

    // Initial state
    expect(result.current.data).toBeNull();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();

    // Convert currency
    await act(async () => {
      await result.current.convert({
        amount: 100,
        fromCurrency: "USD",
        toCurrency: "EUR",
      });
    });

    // Check API was called with correct parameters
    expect(api.convertCurrency).toHaveBeenCalledWith(100, "USD", "EUR");

    // Check result is set correctly
    expect(result.current.data).toEqual({
      amount: 100,
      fromCurrency: "USD",
      toCurrency: "EUR",
      result: 93.45,
      date: "2023-04-20",
    });
  });

  test("validates form data", async () => {
    const { result } = renderHook(() => useConverter());

    // Try to convert with invalid data (amount = 0)
    await act(async () => {
      await result.current.convert({
        amount: 0,
        fromCurrency: "USD",
        toCurrency: "EUR",
      });
    });

    // API should not be called
    expect(api.convertCurrency).not.toHaveBeenCalled();

    // Validation error should be set
    expect(result.current.validationErrors.amount).toBeTruthy();

    // Try to convert with same currencies
    await act(async () => {
      await result.current.convert({
        amount: 100,
        fromCurrency: "USD",
        toCurrency: "USD",
      });
    });

    // API should not be called
    expect(api.convertCurrency).not.toHaveBeenCalled();

    // Validation error should be set
    expect(result.current.validationErrors.general).toBeTruthy();
  });

  test("handles API errors", async () => {
    // Mock API to throw an error
    const mockError = new Error("API error");
    (api.convertCurrency as jest.Mock).mockRejectedValue(mockError);

    const { result } = renderHook(() => useConverter());

    // Convert currency
    await act(async () => {
      await result.current.convert({
        amount: 100,
        fromCurrency: "USD",
        toCurrency: "EUR",
      });
    });

    // Check error is set correctly
    expect(result.current.error).toEqual(mockError);
    expect(result.current.data).toBeNull();
  });
});