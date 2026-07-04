// Mock dashboard data for Lumakara customer portal.
import type { OrderStatus } from "@/lib/order-store";

export type DashOrder = {
  id: string;
  invoiceNo: string;
  transactionId: string;
  createdAt: string;
  status: OrderStatus;
  paymentStatus: "paid" | "pending" | "failed" | "refunded";
  kind: "product" | "service";
  items: { title: string; variant: string; qty: number; price: number }[];
  total: number;
  voucherDiscount?: number;
  pointsUsed?: number;
};

export const dashOrders: DashOrder[] = [
  {
    id: "LK-20260701-A1B2C3",
    invoiceNo: "INV/20260701/A1B2C3",
    transactionId: "TRX1719800001",
    createdAt: "2026-07-01T10:24:00Z",
    status: "delivered",
    paymentStatus: "paid",
    kind: "product",
    items: [
      { title: "Notion Ultimate OS Template", variant: "Pro", qty: 1, price: 149000 },
      { title: "AI Prompt Vault — 5,000 Prompts", variant: "Basic", qty: 1, price: 89000 },
    ],
    total: 238000,
    voucherDiscount: 20000,
  },
  {
    id: "LK-20260628-K7X9Q2",
    invoiceNo: "INV/20260628/K7X9Q2",
    transactionId: "TRX1719500002",
    createdAt: "2026-06-28T15:12:00Z",
    status: "pending",
    paymentStatus: "pending",
    kind: "product",
    items: [{ title: "Lumakara Design System Kit", variant: "Lifetime", qty: 1, price: 399000 }],
    total: 399000,
  },
  {
    id: "LK-20260620-M4N8P1",
    invoiceNo: "INV/20260620/M4N8P1",
    transactionId: "TRX1718900003",
    createdAt: "2026-06-20T09:00:00Z",
    status: "processing",
    paymentStatus: "paid",
    kind: "service",
    items: [
      { title: "Website Development — Landing Page", variant: "Standard", qty: 1, price: 4500000 },
    ],
    total: 4500000,
    pointsUsed: 5000,
  },
  {
    id: "LK-20260610-T2Z5V6",
    invoiceNo: "INV/20260610/T2Z5V6",
    transactionId: "TRX1718200004",
    createdAt: "2026-06-10T18:30:00Z",
    status: "completed",
    paymentStatus: "paid",
    kind: "product",
    items: [{ title: "Nova Figma UI Kit Pro", variant: "Pro", qty: 1, price: 199000 }],
    total: 199000,
  },
  {
    id: "LK-20260528-B8C1D3",
    invoiceNo: "INV/20260528/B8C1D3",
    transactionId: "TRX1717300005",
    createdAt: "2026-05-28T11:45:00Z",
    status: "cancelled",
    paymentStatus: "failed",
    kind: "product",
    items: [{ title: "Motion Graphics Preset Library", variant: "Basic", qty: 2, price: 289000 }],
    total: 578000,
  },
  {
    id: "LK-20260515-E9F2G4",
    invoiceNo: "INV/20260515/E9F2G4",
    transactionId: "TRX1716100006",
    createdAt: "2026-05-15T14:20:00Z",
    status: "finished",
    paymentStatus: "paid",
    kind: "product",
    items: [{ title: "Startup Pitch Deck Bundle", variant: "Standard", qty: 1, price: 179000 }],
    total: 179000,
  },
];

export type Download = {
  id: string;
  product: string;
  version: string;
  size: string;
  releasedAt: string;
  downloads: number;
  category: string;
};

export const downloads: Download[] = [
  {
    id: "d1",
    product: "Notion Ultimate OS Template",
    version: "v3.2.1",
    size: "24.6 MB",
    releasedAt: "2026-06-14",
    downloads: 4,
    category: "Template",
  },
  {
    id: "d2",
    product: "AI Prompt Vault — 5,000 Prompts",
    version: "v2.0.0",
    size: "8.2 MB",
    releasedAt: "2026-06-10",
    downloads: 2,
    category: "AI Tools",
  },
  {
    id: "d3",
    product: "Nova Figma UI Kit Pro",
    version: "v4.1.0",
    size: "142 MB",
    releasedAt: "2026-05-28",
    downloads: 1,
    category: "UI Kit",
  },
  {
    id: "d4",
    product: "Startup Pitch Deck Bundle",
    version: "v1.4.0",
    size: "56 MB",
    releasedAt: "2026-05-15",
    downloads: 3,
    category: "Docs",
  },
];

export type License = {
  id: string;
  product: string;
  key: string;
  status: "active" | "inactive" | "expired";
  activatedDevices: number;
  deviceLimit: number;
  expiresAt: string;
  plan: string;
};

export const licenses: License[] = [
  {
    id: "l1",
    product: "Lumakara Design System Kit",
    key: "LUMA-DSKT-9F3A-B721-CX45-8P02",
    status: "active",
    activatedDevices: 2,
    deviceLimit: 3,
    expiresAt: "Lifetime",
    plan: "Lifetime",
  },
  {
    id: "l2",
    product: "Nova Figma UI Kit Pro",
    key: "NOVA-UIKIT-2K88-QW1E-M4T7-Z9BC",
    status: "active",
    activatedDevices: 1,
    deviceLimit: 2,
    expiresAt: "2027-05-28",
    plan: "Pro Annual",
  },
  {
    id: "l3",
    product: "AI Prompt Vault — 5,000 Prompts",
    key: "APV5-BASIC-4Y21-D8H0-JJ76-LM3F",
    status: "active",
    activatedDevices: 1,
    deviceLimit: 1,
    expiresAt: "Lifetime",
    plan: "Basic",
  },
  {
    id: "l4",
    product: "Motion Graphics Preset Library",
    key: "MGPL-STD-77KK-A1B2-C3D4-E5F6",
    status: "expired",
    activatedDevices: 0,
    deviceLimit: 2,
    expiresAt: "2026-04-01",
    plan: "Standard",
  },
];

export type ServiceProject = {
  id: string;
  name: string;
  progress: number;
  status: "brief" | "design" | "build" | "review" | "delivered";
  eta: string;
  latestUpdate: string;
  latestUpdateAt: string;
  assignee: string;
};

export const serviceProjects: ServiceProject[] = [
  {
    id: "sv1",
    name: "Website Development — Landing Page",
    progress: 62,
    status: "build",
    eta: "2026-07-14",
    latestUpdate: "Homepage sections implemented, animations wired up.",
    latestUpdateAt: "2026-07-01T09:12:00Z",
    assignee: "Team Aurora",
  },
  {
    id: "sv2",
    name: "WhatsApp Bot — Order Automation",
    progress: 30,
    status: "design",
    eta: "2026-07-22",
    latestUpdate: "Flow diagram approved, moving into implementation.",
    latestUpdateAt: "2026-06-29T16:40:00Z",
    assignee: "Team Nebula",
  },
];

export type Notification = {
  id: string;
  category: "orders" | "payments" | "services" | "products" | "promotions" | "security" | "system";
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
};

export const notifications: Notification[] = [
  {
    id: "n1",
    category: "orders",
    title: "Order delivered",
    body: "INV/20260701/A1B2C3 has been delivered to your account.",
    createdAt: new Date(Date.now() - 3 * 3600_000).toISOString(),
    read: false,
  },
  {
    id: "n2",
    category: "payments",
    title: "Payment received",
    body: "Rp 238.000 payment confirmed via QRIS.",
    createdAt: new Date(Date.now() - 5 * 3600_000).toISOString(),
    read: false,
  },
  {
    id: "n3",
    category: "services",
    title: "Service update — Landing Page",
    body: "Team Aurora shipped 62% of the milestones.",
    createdAt: new Date(Date.now() - 28 * 3600_000).toISOString(),
    read: false,
  },
  {
    id: "n4",
    category: "promotions",
    title: "Voucher unlocked",
    body: "You unlocked PRO25 — 25% off Pro licenses.",
    createdAt: new Date(Date.now() - 2 * 86400_000).toISOString(),
    read: true,
  },
  {
    id: "n5",
    category: "security",
    title: "New sign-in from Jakarta",
    body: "Chrome on macOS · Confirmed as you.",
    createdAt: new Date(Date.now() - 4 * 86400_000).toISOString(),
    read: true,
  },
  {
    id: "n6",
    category: "system",
    title: "Platform update v3.4",
    body: "Faster checkout, refreshed dashboard, and new download center.",
    createdAt: new Date(Date.now() - 10 * 86400_000).toISOString(),
    read: true,
  },
];

export type Activity = {
  id: string;
  kind: "login" | "purchase" | "download" | "wishlist" | "profile" | "security";
  label: string;
  at: string;
};

export const activityFeed: Activity[] = [
  {
    id: "a1",
    kind: "purchase",
    label: "Purchased Notion Ultimate OS Template",
    at: new Date(Date.now() - 3 * 3600_000).toISOString(),
  },
  {
    id: "a2",
    kind: "download",
    label: "Downloaded Nova Figma UI Kit Pro v4.1.0",
    at: new Date(Date.now() - 8 * 3600_000).toISOString(),
  },
  {
    id: "a3",
    kind: "wishlist",
    label: "Saved SaaS Landing Framer Pack to wishlist",
    at: new Date(Date.now() - 26 * 3600_000).toISOString(),
  },
  {
    id: "a4",
    kind: "login",
    label: "Signed in from Jakarta · Chrome",
    at: new Date(Date.now() - 32 * 3600_000).toISOString(),
  },
  {
    id: "a5",
    kind: "profile",
    label: "Updated your language preference",
    at: new Date(Date.now() - 3 * 86400_000).toISOString(),
  },
  {
    id: "a6",
    kind: "security",
    label: "Enabled two-factor authentication",
    at: new Date(Date.now() - 8 * 86400_000).toISOString(),
  },
];

export type Ticket = {
  id: string;
  subject: string;
  category: string;
  status: "open" | "waiting" | "progress" | "resolved" | "closed";
  updatedAt: string;
  messages: { from: "you" | "support"; body: string; at: string }[];
  assignee?: string;
};

export const tickets: Ticket[] = [
  {
    id: "T-2418",
    subject: "License activation on my second laptop",
    category: "Licensing",
    status: "waiting",
    updatedAt: new Date(Date.now() - 6 * 3600_000).toISOString(),
    assignee: "Rania (Support)",
    messages: [
      {
        from: "you",
        body: "Hi team, I can't activate the Nova UI Kit on my second laptop — it says limit reached.",
        at: new Date(Date.now() - 26 * 3600_000).toISOString(),
      },
      {
        from: "support",
        body: "Thanks for reaching out! I've reset your activations — please try again and let me know.",
        at: new Date(Date.now() - 24 * 3600_000).toISOString(),
      },
      {
        from: "you",
        body: "Still shows expired. Screenshot attached.",
        at: new Date(Date.now() - 6 * 3600_000).toISOString(),
      },
    ],
  },
  {
    id: "T-2401",
    subject: "Invoice for company reimbursement",
    category: "Billing",
    status: "resolved",
    updatedAt: new Date(Date.now() - 3 * 86400_000).toISOString(),
    assignee: "Ivan (Billing)",
    messages: [
      {
        from: "you",
        body: "I need an invoice with company name for reimbursement.",
        at: new Date(Date.now() - 5 * 86400_000).toISOString(),
      },
      {
        from: "support",
        body: "Sent to your email. Let me know if adjustments are needed.",
        at: new Date(Date.now() - 3 * 86400_000).toISOString(),
      },
    ],
  },
];

export type RewardEvent = {
  id: string;
  kind: "earn" | "spend";
  amount: number;
  reason: string;
  at: string;
};

export const rewardHistory: RewardEvent[] = [
  {
    id: "r1",
    kind: "earn",
    amount: 240,
    reason: "Purchase reward · INV/20260701/A1B2C3",
    at: "2026-07-01",
  },
  {
    id: "r2",
    kind: "spend",
    amount: -5000,
    reason: "Applied to Website Development order",
    at: "2026-06-20",
  },
  {
    id: "r3",
    kind: "earn",
    amount: 4500,
    reason: "Purchase reward · INV/20260620/M4N8P1",
    at: "2026-06-20",
  },
  {
    id: "r4",
    kind: "earn",
    amount: 199,
    reason: "Purchase reward · INV/20260610/T2Z5V6",
    at: "2026-06-10",
  },
  { id: "r5", kind: "earn", amount: 500, reason: "Signup bonus", at: "2026-04-02" },
];

export type Redemption = {
  id: string;
  title: string;
  description: string;
  cost: number;
};

export const redemptions: Redemption[] = [
  {
    id: "rd1",
    title: "Rp 25.000 voucher",
    description: "Redeem for a one-time discount",
    cost: 2500,
  },
  { id: "rd2", title: "Rp 75.000 voucher", description: "Great for premium templates", cost: 7500 },
  {
    id: "rd3",
    title: "Pro membership · 1 month",
    description: "Unlock Pro perks temporarily",
    cost: 15000,
  },
];

export type DashVoucher = {
  code: string;
  label: string;
  state: "available" | "used" | "expired";
  expiresAt: string;
  savings?: number;
};

export const dashVouchers: DashVoucher[] = [
  { code: "WELCOME10", label: "10% off first order", state: "available", expiresAt: "2026-12-31" },
  { code: "LUMA50K", label: "Rp 50,000 off", state: "available", expiresAt: "2026-12-31" },
  {
    code: "FLASH15",
    label: "15% off flash sale",
    state: "used",
    expiresAt: "2026-08-31",
    savings: 45000,
  },
  { code: "SUMMER20", label: "20% off summer bundle", state: "expired", expiresAt: "2026-03-31" },
];

export const dashboardStats = {
  totalOrders: 12,
  activeServices: 2,
  purchasedProducts: 9,
  rewardPoints: 12500,
  wishlistItems: 4,
  activeLicenses: 6,
  pendingOrders: 1,
  notifications: 3,
};
