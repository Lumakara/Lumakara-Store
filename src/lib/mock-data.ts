/**
 * Structured mock data models — backend-handoff placeholders.
 *
 * Every entity here mirrors the shape a real API is expected to return.
 * Feature code imports from `src/services/*` (which today wraps these),
 * so swapping to a real backend only touches the service layer.
 *
 * DO NOT import this file from UI components directly — go through services.
 */

import type { Currency, ID } from "@/types";

// ─── Users ─────────────────────────────────────────────────────────────
export interface UserModel {
  id: ID;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  locale: "en" | "id";
  membershipTier: "free" | "silver" | "gold" | "platinum";
  createdAt: string;
  emailVerified: boolean;
}

export const mockUsers: UserModel[] = [
  {
    id: "u_1",
    name: "Ayu Pratiwi",
    email: "ayu@example.com",
    avatar: "",
    phone: "+62 812 0000 0001",
    locale: "id",
    membershipTier: "gold",
    createdAt: "2025-01-14T04:12:00Z",
    emailVerified: true,
  },
];

// ─── Products ──────────────────────────────────────────────────────────
export interface ProductModel {
  id: ID;
  slug: string;
  title: string;
  description: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  currency: Currency;
  rating: number;
  reviewCount: number;
  images: string[];
  tags: string[];
  stock: number | null; // null = digital / unlimited
  isFeatured?: boolean;
  isNew?: boolean;
}

export const mockProducts: ProductModel[] = [
  {
    id: "p_1",
    slug: "premium-ui-kit",
    title: "Premium UI Kit",
    description: "A polished design system for modern SaaS.",
    category: "design",
    price: 49,
    compareAtPrice: 79,
    currency: "USD",
    rating: 4.9,
    reviewCount: 128,
    images: [],
    tags: ["figma", "design", "system"],
    stock: null,
    isFeatured: true,
  },
];

// ─── Services ──────────────────────────────────────────────────────────
export interface ServiceModel {
  id: ID;
  slug: string;
  title: string;
  summary: string;
  priceFrom: number;
  currency: Currency;
  duration: string; // ISO-8601 duration or human string
  category: string;
}

export const mockServices: ServiceModel[] = [
  {
    id: "s_1",
    slug: "landing-page-audit",
    title: "Landing Page Audit",
    summary: "Conversion review with a written report in 48h.",
    priceFrom: 199,
    currency: "USD",
    duration: "P2D",
    category: "consulting",
  },
];

// ─── Categories ────────────────────────────────────────────────────────
export interface CategoryModel {
  id: ID;
  slug: string;
  name: string;
  icon?: string;
  productCount: number;
}

export const mockCategories: CategoryModel[] = [
  { id: "c_1", slug: "design", name: "Design", productCount: 42 },
  { id: "c_2", slug: "development", name: "Development", productCount: 87 },
  { id: "c_3", slug: "marketing", name: "Marketing", productCount: 33 },
];

// ─── Orders ────────────────────────────────────────────────────────────
export type OrderStatus = "pending" | "paid" | "fulfilled" | "cancelled" | "failed";

export interface OrderModel {
  id: ID;
  userId: ID;
  createdAt: string;
  status: OrderStatus;
  total: number;
  currency: Currency;
  items: Array<{
    productId: ID;
    title: string;
    quantity: number;
    price: number;
  }>;
  paymentMethod?: string;
  invoiceId?: ID;
}

export const mockOrders: OrderModel[] = [
  {
    id: "o_1001",
    userId: "u_1",
    createdAt: "2026-06-20T09:15:00Z",
    status: "fulfilled",
    total: 128,
    currency: "USD",
    items: [{ productId: "p_1", title: "Premium UI Kit", quantity: 1, price: 49 }],
    paymentMethod: "card",
    invoiceId: "inv_1001",
  },
];

// ─── Licenses ──────────────────────────────────────────────────────────
export interface LicenseModel {
  id: ID;
  orderId: ID;
  productId: ID;
  key: string;
  seats: number;
  activatedSeats: number;
  expiresAt?: string;
  status: "active" | "expired" | "revoked";
}

export const mockLicenses: LicenseModel[] = [
  {
    id: "lic_1",
    orderId: "o_1001",
    productId: "p_1",
    key: "LMK-XXXX-XXXX-XXXX",
    seats: 3,
    activatedSeats: 1,
    status: "active",
  },
];

// ─── Downloads ─────────────────────────────────────────────────────────
export interface DownloadModel {
  id: ID;
  productId: ID;
  filename: string;
  sizeBytes: number;
  version: string;
  updatedAt: string;
  url: string; // signed URL placeholder
}

export const mockDownloads: DownloadModel[] = [
  {
    id: "d_1",
    productId: "p_1",
    filename: "premium-ui-kit-v2.4.zip",
    sizeBytes: 184_320_000,
    version: "2.4.0",
    updatedAt: "2026-06-01T00:00:00Z",
    url: "#",
  },
];

// ─── Reviews ───────────────────────────────────────────────────────────
export interface ReviewModel {
  id: ID;
  productId: ID;
  userId: ID;
  userName: string;
  rating: number;
  title?: string;
  body: string;
  createdAt: string;
  verifiedPurchase: boolean;
}

export const mockReviews: ReviewModel[] = [
  {
    id: "r_1",
    productId: "p_1",
    userId: "u_1",
    userName: "Ayu P.",
    rating: 5,
    title: "Best kit I've used",
    body: "Saved us weeks of design work.",
    createdAt: "2026-05-22T10:00:00Z",
    verifiedPurchase: true,
  },
];

// ─── Blog articles ─────────────────────────────────────────────────────
export interface ArticleModel {
  id: ID;
  slug: string;
  title: string;
  excerpt: string;
  authorId: ID;
  publishedAt: string;
  readingMinutes: number;
  tags: string[];
  cover?: string;
}

export const mockArticles: ArticleModel[] = [
  {
    id: "a_1",
    slug: "designing-checkout-that-converts",
    title: "Designing a checkout that converts",
    excerpt: "Reduce friction with these six patterns.",
    authorId: "u_1",
    publishedAt: "2026-06-10T09:00:00Z",
    readingMinutes: 7,
    tags: ["ux", "commerce"],
  },
];

// ─── Notifications ─────────────────────────────────────────────────────
export interface NotificationModel {
  id: ID;
  userId: ID;
  kind: "order" | "system" | "promo" | "message";
  title: string;
  body?: string;
  href?: string;
  read: boolean;
  createdAt: string;
}

export const mockNotifications: NotificationModel[] = [
  {
    id: "n_1",
    userId: "u_1",
    kind: "order",
    title: "Order fulfilled",
    body: "Order #1001 is ready to download.",
    href: "/dashboard/orders/o_1001",
    read: false,
    createdAt: "2026-06-20T10:00:00Z",
  },
];

// ─── Vouchers ──────────────────────────────────────────────────────────
export interface VoucherModel {
  id: ID;
  code: string;
  kind: "percent" | "fixed" | "shipping";
  value: number;
  minSubtotal?: number;
  expiresAt?: string;
  status: "active" | "used" | "expired";
}

export const mockVouchers: VoucherModel[] = [
  { id: "v_1", code: "WELCOME10", kind: "percent", value: 10, status: "active" },
];

// ─── Rewards & membership ──────────────────────────────────────────────
export interface RewardBalance {
  userId: ID;
  points: number;
  tier: UserModel["membershipTier"];
  nextTierAt: number;
}

export const mockRewardBalance: RewardBalance = {
  userId: "u_1",
  points: 1240,
  tier: "gold",
  nextTierAt: 2000,
};

export interface MembershipLevel {
  tier: UserModel["membershipTier"];
  threshold: number;
  perks: string[];
}

export const mockMembershipLevels: MembershipLevel[] = [
  { tier: "free", threshold: 0, perks: ["Community access"] },
  { tier: "silver", threshold: 500, perks: ["5% off", "Priority support"] },
  { tier: "gold", threshold: 1500, perks: ["10% off", "Early releases"] },
  { tier: "platinum", threshold: 5000, perks: ["15% off", "Dedicated manager"] },
];

// ─── Dashboard statistics ──────────────────────────────────────────────
export interface DashboardStats {
  totalSpend: number;
  activeLicenses: number;
  openTickets: number;
  wishlist: number;
  currency: Currency;
  points: number;
  series: Array<{ date: string; spend: number; orders: number }>;
}

export const mockDashboardStats: DashboardStats = {
  totalSpend: 1289,
  activeLicenses: 4,
  openTickets: 1,
  wishlist: 12,
  currency: "USD",
  points: 1240,
  series: Array.from({ length: 12 }, (_, i) => ({
    date: `2026-${String(i + 1).padStart(2, "0")}-01`,
    spend: 40 + Math.round(Math.random() * 200),
    orders: Math.round(Math.random() * 5),
  })),
};

// ─── Support tickets ───────────────────────────────────────────────────
export interface TicketMessage {
  id: ID;
  authorId: ID;
  authorRole: "user" | "agent";
  body: string;
  createdAt: string;
}

export interface TicketModel {
  id: ID;
  userId: ID;
  subject: string;
  status: "open" | "pending" | "resolved" | "closed";
  priority: "low" | "normal" | "high" | "urgent";
  createdAt: string;
  updatedAt: string;
  messages: TicketMessage[];
}

export const mockTickets: TicketModel[] = [
  {
    id: "t_1",
    userId: "u_1",
    subject: "License activation issue",
    status: "open",
    priority: "normal",
    createdAt: "2026-06-18T02:11:00Z",
    updatedAt: "2026-06-19T08:44:00Z",
    messages: [
      {
        id: "tm_1",
        authorId: "u_1",
        authorRole: "user",
        body: "The activation link seems expired.",
        createdAt: "2026-06-18T02:11:00Z",
      },
    ],
  },
];
