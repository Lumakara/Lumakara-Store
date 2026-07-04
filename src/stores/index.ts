/**
 * Global store registry.
 * Re-exports the existing stores so feature code has one import surface.
 * When migrating to Zustand / Redux / Signals, only this barrel changes.
 */

export * as authStore from "@/lib/auth-store";
export * as cartStore from "@/lib/cart-store";
export * as orderStore from "@/lib/order-store";
export * as historyStore from "@/lib/history-store";
