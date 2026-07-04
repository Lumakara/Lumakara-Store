/**
 * Centralized route paths.
 * Keep in sync with files under `src/routes/`.
 * Use `ROUTES.login` instead of hard-coded string literals where possible.
 */

export const ROUTES = {
  home: "/",
  products: "/products",
  product: (id: string) => `/product/${id}`,
  category: (slug: string) => `/category/${slug}`,
  services: "/services",
  search: "/search",

  cart: "/cart",
  checkout: "/checkout",
  payment: "/payment",
  orderSuccess: "/order/success",
  orderFailed: "/order/failed",
  orderCancelled: "/order/cancelled",
  invoice: (id: string) => `/invoice/${id}`,

  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  profile: "/profile",

  dashboard: "/dashboard",
  dashboardOrders: "/dashboard/orders",
  dashboardDownloads: "/dashboard/downloads",
  dashboardLicenses: "/dashboard/licenses",
  dashboardWishlist: "/dashboard/wishlist",
  dashboardVouchers: "/dashboard/vouchers",
  dashboardRewards: "/dashboard/rewards",
  dashboardReferrals: "/dashboard/referrals",
  dashboardMembership: "/dashboard/membership",
  dashboardNotifications: "/dashboard/notifications",
  dashboardActivity: "/dashboard/activity",
  dashboardAnalytics: "/dashboard/analytics",
  dashboardSupport: "/dashboard/support",
  dashboardTickets: "/dashboard/tickets",
  dashboardServices: "/dashboard/services",

  blog: "/blog",
  blogPost: (slug: string) => `/blog/${slug}`,
  faq: "/faq",
  about: "/about",
  contact: "/contact",
  careers: "/careers",
  press: "/press",
  partnership: "/partnership",
  affiliate: "/affiliate",
  community: "/community",
  newsletter: "/newsletter",
  announcements: "/announcements",
  promotions: "/promotions",
  releases: "/releases",
  status: "/status",
  offline: "/offline",
} as const;

export type RouteKey = keyof typeof ROUTES;
