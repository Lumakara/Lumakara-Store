import { mock } from "./http";

export interface ProductSummary {
  id: string;
  slug: string;
  title: string;
  price: number;
  currency: "USD" | "IDR" | "EUR";
  rating?: number;
  image?: string;
}

export const productsService = {
  async list(_params?: { category?: string; q?: string }): Promise<ProductSummary[]> {
    return mock([]);
  },
  async get(_id: string): Promise<ProductSummary | null> {
    return mock(null);
  },
  async search(_q: string): Promise<ProductSummary[]> {
    return mock([]);
  },
};
