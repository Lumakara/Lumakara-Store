import { ROUTES } from "./routes";

/** Primary navigation groups shared across header and footer. */
export const primaryNav = [
  { label: "Home", href: ROUTES.home },
  { label: "Products", href: ROUTES.products },
  { label: "Services", href: ROUTES.services },
  { label: "Blog", href: ROUTES.blog },
] as const;

export const accountNav = [
  { label: "Dashboard", href: ROUTES.dashboard },
  { label: "Orders", href: ROUTES.dashboardOrders },
  { label: "Downloads", href: ROUTES.dashboardDownloads },
  { label: "Wishlist", href: ROUTES.dashboardWishlist },
  { label: "Profile", href: ROUTES.profile },
] as const;

export const supportNav = [
  { label: "FAQ", href: ROUTES.faq },
  { label: "Contact", href: ROUTES.contact },
  { label: "Status", href: ROUTES.status },
  { label: "Community", href: ROUTES.community },
] as const;
