/**
 * Route guard placeholders.
 *
 * Today auth state is client-only (localStorage via `auth-store`). When the
 * backend lands, wire router context in `createRootRouteWithContext` and
 * move these predicates onto a `beforeLoad` gate on `_authenticated`
 * layout routes. See `tanstack-auth-guards` knowledge.
 */

function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return !!window.localStorage.getItem("lumakara-auth");
  } catch {
    return false;
  }
}
import { ROUTES } from "./routes";

export type RouteAccess = "public" | "guest-only" | "authenticated";

/** Access matrix for every top-level route. */
export const routeAccess: Record<string, RouteAccess> = {
  [ROUTES.home]: "public",
  [ROUTES.products]: "public",
  [ROUTES.services]: "public",
  [ROUTES.search]: "public",
  [ROUTES.blog]: "public",
  [ROUTES.faq]: "public",
  [ROUTES.about]: "public",
  [ROUTES.contact]: "public",
  [ROUTES.careers]: "public",
  [ROUTES.press]: "public",
  [ROUTES.partnership]: "public",
  [ROUTES.affiliate]: "public",
  [ROUTES.community]: "public",
  [ROUTES.newsletter]: "public",
  [ROUTES.announcements]: "public",
  [ROUTES.promotions]: "public",
  [ROUTES.releases]: "public",
  [ROUTES.status]: "public",
  [ROUTES.offline]: "public",

  [ROUTES.login]: "guest-only",
  [ROUTES.register]: "guest-only",
  [ROUTES.forgotPassword]: "guest-only",
  [ROUTES.resetPassword]: "guest-only",

  [ROUTES.profile]: "authenticated",
  [ROUTES.cart]: "public",
  [ROUTES.checkout]: "authenticated",
  [ROUTES.payment]: "authenticated",
  [ROUTES.orderSuccess]: "authenticated",
  [ROUTES.orderFailed]: "authenticated",
  [ROUTES.orderCancelled]: "authenticated",

  [ROUTES.dashboard]: "authenticated",
  [ROUTES.dashboardOrders]: "authenticated",
  [ROUTES.dashboardDownloads]: "authenticated",
  [ROUTES.dashboardLicenses]: "authenticated",
  [ROUTES.dashboardWishlist]: "authenticated",
  [ROUTES.dashboardVouchers]: "authenticated",
  [ROUTES.dashboardRewards]: "authenticated",
  [ROUTES.dashboardReferrals]: "authenticated",
  [ROUTES.dashboardMembership]: "authenticated",
  [ROUTES.dashboardNotifications]: "authenticated",
  [ROUTES.dashboardActivity]: "authenticated",
  [ROUTES.dashboardAnalytics]: "authenticated",
  [ROUTES.dashboardSupport]: "authenticated",
  [ROUTES.dashboardTickets]: "authenticated",
  [ROUTES.dashboardServices]: "authenticated",
};

export function canAccess(path: string): { allowed: boolean; redirectTo?: string } {
  const access = routeAccess[path] ?? "public";
  const authed = isAuthenticated();
  if (access === "authenticated" && !authed) return { allowed: false, redirectTo: ROUTES.login };
  if (access === "guest-only" && authed) return { allowed: false, redirectTo: ROUTES.dashboard };
  return { allowed: true };
}
