import { useSyncExternalStore } from "react";
import type { Product } from "@/lib/home-data";

export type CartItem = {
  key: string; // id + variant
  productId: string;
  variant: string; // basic | pro | lifetime
  title: string;
  category: string;
  price: number; // unit
  originalPrice?: number;
  qty: number;
  verified?: boolean;
  seller?: string;
  stockLeft?: number;
  selected: boolean;
  savedForLater?: boolean;
  addedAt: number;
};

export type Voucher = {
  code: string;
  label: string;
  kind: "flat" | "percent";
  value: number;
  minSpend?: number;
  expiresAt: string;
};

export const availableVouchers: Voucher[] = [
  {
    code: "WELCOME10",
    label: "10% off first order",
    kind: "percent",
    value: 10,
    minSpend: 100000,
    expiresAt: "2026-12-31",
  },
  {
    code: "LUMA50K",
    label: "Rp 50,000 off",
    kind: "flat",
    value: 50000,
    minSpend: 300000,
    expiresAt: "2026-12-31",
  },
  {
    code: "FLASH15",
    label: "15% off flash sale",
    kind: "percent",
    value: 15,
    minSpend: 200000,
    expiresAt: "2026-08-31",
  },
  {
    code: "PRO25",
    label: "25% off Pro licenses",
    kind: "percent",
    value: 25,
    minSpend: 500000,
    expiresAt: "2026-10-15",
  },
];

type State = {
  items: CartItem[];
  wishlist: Set<string>;
  voucher: Voucher | null;
  pointsUsed: number;
  pointsBalance: number;
};

const STORAGE_KEY = "lumakara.cart.v1";

function loadInitial(): State {
  if (typeof window === "undefined") {
    return { items: [], wishlist: new Set(), voucher: null, pointsUsed: 0, pointsBalance: 12500 };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        items: p.items ?? [],
        wishlist: new Set(p.wishlist ?? []),
        voucher: p.voucher ?? null,
        pointsUsed: p.pointsUsed ?? 0,
        pointsBalance: p.pointsBalance ?? 12500,
      };
    }
  } catch {
    /* empty */
  }
  return { items: [], wishlist: new Set(), voucher: null, pointsUsed: 0, pointsBalance: 12500 };
}

let state: State = loadInitial();
const listeners = new Set<() => void>();

function persist() {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        items: state.items,
        wishlist: Array.from(state.wishlist),
        voucher: state.voucher,
        pointsUsed: state.pointsUsed,
        pointsBalance: state.pointsBalance,
      }),
    );
  } catch {
    /* empty */
  }
}

function emit() {
  state = { ...state, wishlist: new Set(state.wishlist), items: [...state.items] };
  persist();
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

const getSnapshot = () => state;
const getServerSnapshot = () => state;

export function useCart() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useCartCount() {
  return useSyncExternalStore(
    subscribe,
    () => state.items.filter((i) => !i.savedForLater).reduce((a, b) => a + b.qty, 0),
    () => 0,
  );
}

export function useWishlist() {
  return useSyncExternalStore(
    subscribe,
    () => state.wishlist,
    () => new Set<string>() as Set<string>,
  );
}

export function addToCart(product?: Product, opts?: { variant?: string; qty?: number }) {
  if (!product) {
    // legacy: bump count with a placeholder
    const key = "generic-item";
    const existing = state.items.find((i) => i.key === key);
    if (existing) existing.qty += 1;
    else
      state.items.push({
        key,
        productId: "generic",
        variant: "basic",
        title: "Item",
        category: "Misc",
        price: 99000,
        qty: 1,
        selected: true,
        addedAt: Date.now(),
      });
    emit();
    return;
  }
  const variant = opts?.variant ?? "basic";
  const qty = opts?.qty ?? 1;
  const key = `${product.id}::${variant}`;
  const existing = state.items.find((i) => i.key === key);
  if (existing) {
    existing.qty += qty;
    existing.savedForLater = false;
  } else {
    state.items.push({
      key,
      productId: product.id,
      variant,
      title: product.title,
      category: product.category,
      price: product.price,
      originalPrice: product.originalPrice,
      qty,
      verified: product.verified,
      seller: "Lumakara Verified",
      stockLeft: product.stockLeft,
      selected: true,
      addedAt: Date.now(),
    });
  }
  emit();
}

export function updateQty(key: string, qty: number) {
  const item = state.items.find((i) => i.key === key);
  if (!item) return;
  item.qty = Math.max(1, qty);
  emit();
}

export function toggleSelected(key: string) {
  const item = state.items.find((i) => i.key === key);
  if (!item) return;
  item.selected = !item.selected;
  emit();
}

export function selectAll(v: boolean) {
  state.items.forEach((i) => {
    if (!i.savedForLater) i.selected = v;
  });
  emit();
}

export function removeItem(key: string) {
  state.items = state.items.filter((i) => i.key !== key);
  emit();
}

export function restoreItem(item: CartItem) {
  if (!state.items.find((i) => i.key === item.key)) {
    state.items.push(item);
    emit();
  }
}

export function saveForLater(key: string) {
  const item = state.items.find((i) => i.key === key);
  if (!item) return;
  item.savedForLater = true;
  item.selected = false;
  emit();
}

export function moveToCart(key: string) {
  const item = state.items.find((i) => i.key === key);
  if (!item) return;
  item.savedForLater = false;
  item.selected = true;
  emit();
}

export function toggleWishlist(id: string) {
  if (state.wishlist.has(id)) state.wishlist.delete(id);
  else state.wishlist.add(id);
  emit();
}

export function applyVoucher(v: Voucher | null) {
  state.voucher = v;
  emit();
}

export function setPointsUsed(n: number) {
  state.pointsUsed = Math.max(0, Math.min(state.pointsBalance, n));
  emit();
}

export function clearCart() {
  state.items = state.items.filter((i) => i.savedForLater);
  state.voucher = null;
  state.pointsUsed = 0;
  emit();
}

export function computeTotals(items: CartItem[], voucher: Voucher | null, pointsUsed: number) {
  const active = items.filter((i) => !i.savedForLater && i.selected);
  const subtotal = active.reduce((a, b) => a + b.price * b.qty, 0);
  const originalTotal = active.reduce((a, b) => a + (b.originalPrice ?? b.price) * b.qty, 0);
  const productDiscount = Math.max(0, originalTotal - subtotal);
  let voucherDiscount = 0;
  if (voucher && subtotal >= (voucher.minSpend ?? 0)) {
    voucherDiscount =
      voucher.kind === "flat" ? voucher.value : Math.floor((subtotal * voucher.value) / 100);
  }
  const pointsDiscount = Math.min(pointsUsed, subtotal - voucherDiscount);
  const serviceFee = active.length > 0 ? 2500 : 0;
  const tax = Math.floor((subtotal - voucherDiscount - pointsDiscount) * 0.0);
  const total = Math.max(0, subtotal - voucherDiscount - pointsDiscount + serviceFee + tax);
  return {
    subtotal,
    originalTotal,
    productDiscount,
    voucherDiscount,
    pointsDiscount,
    serviceFee,
    tax,
    total,
    savings: productDiscount + voucherDiscount + pointsDiscount,
    itemCount: active.reduce((a, b) => a + b.qty, 0),
  };
}
