/**
 * Centralized localization keys.
 * Actual strings live in `src/lib/i18n.ts`. This module is a typed
 * catalogue so features reference `KEYS.common.save` instead of raw strings.
 */

export const KEYS = {
  common: {
    save: "common.save",
    cancel: "common.cancel",
    confirm: "common.confirm",
    delete: "common.delete",
    edit: "common.edit",
    search: "common.search",
    loading: "common.loading",
    empty: "common.empty",
    retry: "common.retry",
    back: "common.back",
    next: "common.next",
    previous: "common.previous",
    close: "common.close",
    seeAll: "common.seeAll",
  },
  auth: {
    signIn: "auth.signIn",
    signOut: "auth.signOut",
    signUp: "auth.signUp",
    forgotPassword: "auth.forgotPassword",
    resetPassword: "auth.resetPassword",
    email: "auth.email",
    password: "auth.password",
  },
  cart: {
    title: "cart.title",
    empty: "cart.empty",
    checkout: "cart.checkout",
    remove: "cart.remove",
    subtotal: "cart.subtotal",
    total: "cart.total",
  },
  order: {
    status: "order.status",
    pending: "order.pending",
    paid: "order.paid",
    fulfilled: "order.fulfilled",
    cancelled: "order.cancelled",
    failed: "order.failed",
  },
  nav: {
    home: "nav.home",
    products: "nav.products",
    services: "nav.services",
    blog: "nav.blog",
    dashboard: "nav.dashboard",
    profile: "nav.profile",
  },
} as const;

export type LocaleKey =
  | (typeof KEYS.common)[keyof typeof KEYS.common]
  | (typeof KEYS.auth)[keyof typeof KEYS.auth]
  | (typeof KEYS.cart)[keyof typeof KEYS.cart]
  | (typeof KEYS.order)[keyof typeof KEYS.order]
  | (typeof KEYS.nav)[keyof typeof KEYS.nav];
