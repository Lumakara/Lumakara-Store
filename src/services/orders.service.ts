import { mock } from "./http";

export interface OrderItem {
  productId: string;
  title: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  createdAt: string;
  status: "pending" | "paid" | "fulfilled" | "cancelled" | "failed";
  total: number;
  currency: string;
  items: OrderItem[];
}

export const ordersService = {
  async list(): Promise<Order[]> {
    return mock([]);
  },
  async get(_id: string): Promise<Order | null> {
    return mock(null);
  },
  async create(_payload: { items: OrderItem[] }): Promise<Order> {
    return mock({
      id: "o_new",
      createdAt: new Date().toISOString(),
      status: "pending",
      total: 0,
      currency: "USD",
      items: _payload.items,
    });
  },
  async cancel(_id: string): Promise<void> {
    return mock(undefined);
  },
};
