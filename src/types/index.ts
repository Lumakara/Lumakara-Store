/** Shared TypeScript types used across features. */

export type ID = string;

export type Currency = "USD" | "IDR" | "EUR";

export type Language = "en" | "id";

export type Theme = "light" | "dark" | "system";

export interface Money {
  amount: number;
  currency: Currency;
}

export interface Paginated<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}

export type AsyncStatus = "idle" | "loading" | "success" | "error";

export interface AsyncState<T> {
  status: AsyncStatus;
  data?: T;
  error?: string;
}
