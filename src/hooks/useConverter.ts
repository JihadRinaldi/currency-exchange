import { useState, useCallback } from "react";
import { convertCurrency } from "../utils/api";
import { ConversionFormData, ConversionResult, RequestState } from "../types";
import { VALIDATION_MESSAGES } from "../utils/constant";

type ValidationErrors = {
  amount?: string;
  fromCurrency?: string;
  toCurrency?: string;
  general?: string;
};

/**
 * Custom hook for currency conversion with form validation
 */
export const useConverter = () => {
  const [state, setState] = useState<RequestState<ConversionResult>>({
    data: null,
    isLoading: false,
    error: null,
  });
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});

  /**
   * Validate the conversion form data
   */
  const validateForm = (data: ConversionFormData): boolean => {
    const errors: ValidationErrors = {};

    // Check required fields
    if (!data.amount) {
      errors.amount = VALIDATION_MESSAGES.REQUIRED;
    } else if (data.amount <= 0) {
      errors.amount = VALIDATION_MESSAGES.POSITIVE_AMOUNT;
    }

    if (!data.fromCurrency) {
      errors.fromCurrency = VALIDATION_MESSAGES.REQUIRED;
    }

    if (!data.toCurrency) {
      errors.toCurrency = VALIDATION_MESSAGES.REQUIRED;
    }

    // Check that currencies are different
    if (
      data.fromCurrency &&
      data.toCurrency &&
      data.fromCurrency === data.toCurrency
    ) {
      errors.general = VALIDATION_MESSAGES.DIFFERENT_CURRENCIES;
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  /**
   * Convert currency based on form data
   */
  const convert = useCallback(async (data: ConversionFormData) => {
    // Validate form data
    if (!validateForm(data)) {
      return;
    }

    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await convertCurrency(
        data.amount,
        data.fromCurrency,
        data.toCurrency
      );

      // Extract the conversion result
      const result = response.rates[data.toCurrency];

      setState({
        data: {
          amount: data.amount,
          fromCurrency: data.fromCurrency,
          toCurrency: data.toCurrency,
          result,
          date: response.date,
        },
        isLoading: false,
        error: null,
      });
    } catch (error) {
      setState({
        data: null,
        isLoading: false,
        error: error instanceof Error ? error : new Error(String(error)),
      });
    }
  }, []);

  /**
   * Reset the conversion state and validation errors
   */
  const reset = useCallback(() => {
    setState({
      data: null,
      isLoading: false,
      error: null,
    });
    setValidationErrors({});
  }, []);

  return {
    ...state,
    convert,
    reset,
    validationErrors,
  };
};