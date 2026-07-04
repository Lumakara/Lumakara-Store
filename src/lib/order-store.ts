import { useSyncExternalStore } from "react";
import type { CartItem, Voucher } from "@/lib/cart-store";

export type OrderStatus =
  | "created"
  | "pending"
  | "verified"
  | "processing"
  | "completed"
  | "delivered"
  | "finished"
  | "failed"
  | "cancelled";

export type Order = {
  id: string;
  invoiceNo: string;
  transactionId: string;
  createdAt: number;
  items: CartItem[];
  voucher: Voucher | null;
  pointsUsed: number;
  subtotal: number;
  voucherDiscount: number;
  pointsDiscount: number;
  serviceFee: number;
  total: number;
  status: OrderStatus;
  customer: { name: string; email: string; language: string };
  paymentRef: string;
  expiresAt: number;
};

let currentOrder: Order | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useCurrentOrder() {
  return useSyncExternalStore(
    subscribe,
    () => currentOrder,
    () => null,
  );
}

export function createOrder(o: Order) {
  currentOrder = o;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem("lumakara.order.current", JSON.stringify(o));
    } catch {
      /* empty */
    }
  }
  emit();
}

export function updateOrderStatus(status: OrderStatus) {
  if (!currentOrder) return;
  currentOrder = { ...currentOrder, status };
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem("lumakara.order.current", JSON.stringify(currentOrder));
    } catch {
      /* empty */
    }
  }
  emit();
}

export function loadOrderFromStorage() {
  if (typeof window === "undefined" || currentOrder) return currentOrder;
  try {
    const raw = localStorage.getItem("lumakara.order.current");
    if (raw) {
      currentOrder = JSON.parse(raw);
      emit();
    }
  } catch {
    /* empty */
  }
  return currentOrder;
}

export function generateOrderId() {
  const d = new Date();
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rnd = Math.random().toString(36).slice(2, 8).toUpperCase();
  return {
    id: `LK-${stamp}-${rnd}`,
    invoiceNo: `INV/${stamp}/${rnd}`,
    transactionId: `TRX${Date.now()}${Math.floor(Math.random() * 1000)}`,
  };
}
