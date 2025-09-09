import { render, screen, waitFor } from "@testing-library/react";
import { ExchangeRatesList } from "../components/ExchangeRatesList";
import { ExchangeRate } from "../types";
import '@testing-library/jest-dom';

describe("Exchange Rates List", () => {
  const mockRates: ExchangeRate[] = [
    { fromCurrency: "USD", toCurrency: "EUR", rate: 0.93 },
    { fromCurrency: "USD", toCurrency: "GBP", rate: 0.79 },
    { fromCurrency: "USD", toCurrency: "JPY", rate: 150.2 },
  ];

  const mockOnRetry = jest.fn();
  const mockOnToggleFavorite = jest.fn();
  // Fix the mock to correctly identify EUR as favorite
  const mockIsFavorite = jest.fn().mockImplementation((from, to) => {
    if (from === "USD" && to === "EUR") {
      return true;
    }
    return false;
  });

  test("displays loading state", () => {
    render(
      <ExchangeRatesList
        rates={null}
        isLoading={true}
        error={null}
        onRetry={mockOnRetry}
        onToggleFavorite={mockOnToggleFavorite}
        isFavorite={mockIsFavorite}
      />
    );

    expect(screen.getByText("Loading exchange rates...")).toBeInTheDocument();
  });

  test("displays error state with retry button", () => {
    render(
      <ExchangeRatesList
        rates={null}
        isLoading={false}
        error={new Error("Failed to fetch")}
        onRetry={mockOnRetry}
        onToggleFavorite={mockOnToggleFavorite}
        isFavorite={mockIsFavorite}
      />
    );

    expect(screen.getByText("Failed to load exchange rates.")).toBeInTheDocument();
    
    const retryButton = screen.getByText("Retry");
    expect(retryButton).toBeInTheDocument();
    
    retryButton.click();
    expect(mockOnRetry).toHaveBeenCalledTimes(1);
  });

  test("displays exchange rates correctly", () => {
    // Mock implementation to ensure EUR is favorited
    mockIsFavorite.mockImplementation((from, to) => from === "USD" && to === "EUR");
    
    const { container } = render(
      <ExchangeRatesList
        rates={mockRates}
        isLoading={false}
        error={null}
        onRetry={mockOnRetry}
        onToggleFavorite={mockOnToggleFavorite}
        isFavorite={mockIsFavorite}
      />
    );

    // Check if all rates are displayed
    expect(screen.getByText(/USD → EUR:/)).toBeInTheDocument();
    expect(screen.getByText(/USD → GBP:/)).toBeInTheDocument();
    expect(screen.getByText(/USD → JPY:/)).toBeInTheDocument();

    // Check if rates are formatted correctly
    expect(screen.getByText("0.9300")).toBeInTheDocument();
    expect(screen.getByText("0.7900")).toBeInTheDocument();
    expect(screen.getByText("150.2000")).toBeInTheDocument();

    // Verify that mockIsFavorite was called with the correct arguments
    expect(mockIsFavorite).toHaveBeenCalledWith("USD", "EUR");
    expect(mockIsFavorite).toHaveBeenCalledWith("USD", "GBP");
    
    // Verify that the favorite buttons have the correct classes
    const favoriteButtons = container.querySelectorAll('.favorite-button');
    expect(favoriteButtons[0].classList.contains('favorited')).toBe(true); // EUR should be favorited
    expect(favoriteButtons[1].classList.contains('favorited')).toBe(false); // GBP should not be favorited
  });
});