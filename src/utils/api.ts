import { Currency } from "../types";

const BASE_URL = "https://api.frankfurter.app";


export type RatesResponse<TBase extends Currency = Currency, TRateCodes extends Currency = Currency> = {
  amount: number;
  base: TBase;
  date: string;
  rates: Record<TRateCodes, number>;
};

export type ConversionResponse = {
  amount: number;
  base: Currency;
  date: string;
  rates: Record<Currency, number>;
};

type RequestProps = {
  url: string;
  method: "GET" | "POST" | "PATCH";
};

const request = async <TResponse>({
  url,
  method,
}: RequestProps): Promise<TResponse> => {
  try {
    const res = await fetch(`${BASE_URL}${url}`, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }

    return res.json() as Promise<TResponse>;
  } catch (error) {
    console.error("API request failed:", error);
    throw error;
  }
};

export const getLatestRates = async <TBase extends Currency, TTo extends Currency = Currency>(
  base: TBase,
  to?: TTo
): Promise<RatesResponse<TBase, TTo>> => {
  const url = to ? `/latest?from=${base}&to=${to}` : `/latest?from=${base}`;
  return request({
    url,
    method: "GET",
  });
};

export const convertCurrency = async (
  amount: number,
  from: Currency,
  to: Currency
): Promise<ConversionResponse> => {
  const url = `/latest?amount=${amount}&from=${from}&to=${to}`;
  return request({
    url,
    method: "GET",
  });
};

export const getCurrencies = async (): Promise<Record<Currency, string>> => {
  const url = "/currencies";
  return request({
    url,
    method: "GET",
  });
};
