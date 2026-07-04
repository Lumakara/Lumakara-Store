// Admin backoffice mock data — placeholders ready for backend swap.
// UI-only; do not persist. Numbers are illustrative.

export type AdminStat = {
  key: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  delta?: number; // percent change
  tone?: "brand" | "accent" | "warn" | "danger" | "success";
};

export const adminStats: AdminStat[] = [
  {
    key: "revenue",
    label: "Total Revenue",
    value: 428900000,
    prefix: "Rp",
    delta: 12.4,
    tone: "brand",
  },
  { key: "orders", label: "Total Orders", value: 3421, delta: 8.1, tone: "brand" },
  { key: "customers", label: "Total Customers", value: 12840, delta: 4.6, tone: "brand" },
  { key: "products", label: "Total Products", value: 246, delta: 2.1, tone: "brand" },
  { key: "services", label: "Total Services", value: 38, delta: 1.2, tone: "brand" },
  { key: "licenses", label: "Active Licenses", value: 5820, delta: 6.3, tone: "success" },
  { key: "pendingOrders", label: "Pending Orders", value: 47, delta: -3.2, tone: "warn" },
  { key: "pendingPayments", label: "Pending Payments", value: 22, delta: -1.4, tone: "warn" },
  { key: "completed", label: "Completed Orders", value: 3182, delta: 9.7, tone: "success" },
  { key: "downloads", label: "Total Downloads", value: 48210, delta: 14.5, tone: "brand" },
  { key: "aov", label: "Avg Order Value", value: 125300, prefix: "Rp", delta: 2.9, tone: "accent" },
  { key: "conv", label: "Conversion Rate", value: 3.7, suffix: "%", delta: 0.4, tone: "accent" },
  {
    key: "returning",
    label: "Returning Customers",
    value: 42,
    suffix: "%",
    delta: 1.8,
    tone: "accent",
  },
  { key: "refunds", label: "Refund Rate", value: 0.8, suffix: "%", delta: -0.2, tone: "success" },
  { key: "promotions", label: "Active Promotions", value: 14, delta: 3, tone: "brand" },
  { key: "articles", label: "Blog Articles", value: 128, delta: 5, tone: "brand" },
  { key: "tickets", label: "Support Tickets", value: 63, delta: -8, tone: "warn" },
  {
    key: "monthlySales",
    label: "Monthly Sales",
    value: 82400000,
    prefix: "Rp",
    delta: 11.2,
    tone: "success",
  },
  {
    key: "weeklySales",
    label: "Weekly Sales",
    value: 18900000,
    prefix: "Rp",
    delta: 4.4,
    tone: "success",
  },
  {
    key: "dailySales",
    label: "Daily Sales",
    value: 2740000,
    prefix: "Rp",
    delta: 1.1,
    tone: "success",
  },
];

export type AdminProduct = {
  id: string;
  title: string;
  slug: string;
  category: string;
  price: number;
  stock: number | null;
  status: "published" | "draft" | "scheduled" | "archived";
  featured: boolean;
  updatedAt: string;
  sales: number;
};

export const adminProducts: AdminProduct[] = [
  {
    id: "p_1001",
    title: "Notion Ultimate OS Template",
    slug: "notion-ultimate-os",
    category: "Templates",
    price: 149000,
    stock: null,
    status: "published",
    featured: true,
    updatedAt: "2026-06-28T10:00:00Z",
    sales: 421,
  },
  {
    id: "p_1002",
    title: "AI Prompt Vault — 5,000 Prompts",
    slug: "ai-prompt-vault",
    category: "AI Tools",
    price: 89000,
    stock: null,
    status: "published",
    featured: true,
    updatedAt: "2026-06-25T09:00:00Z",
    sales: 812,
  },
  {
    id: "p_1003",
    title: "Lumakara UI Kit v3",
    slug: "lumakara-ui-kit-v3",
    category: "UI Kits",
    price: 249000,
    stock: null,
    status: "scheduled",
    featured: false,
    updatedAt: "2026-06-30T14:00:00Z",
    sales: 92,
  },
  {
    id: "p_1004",
    title: "Startup Pitch Deck",
    slug: "startup-pitch-deck",
    category: "Templates",
    price: 79000,
    stock: null,
    status: "draft",
    featured: false,
    updatedAt: "2026-06-29T11:00:00Z",
    sales: 0,
  },
  {
    id: "p_1005",
    title: "SaaS Metrics Dashboard",
    slug: "saas-metrics-dashboard",
    category: "Templates",
    price: 199000,
    stock: null,
    status: "published",
    featured: false,
    updatedAt: "2026-06-20T08:00:00Z",
    sales: 218,
  },
  {
    id: "p_1006",
    title: "Icon Library — 2000 Icons",
    slug: "icon-library-2000",
    category: "Design",
    price: 129000,
    stock: null,
    status: "archived",
    featured: false,
    updatedAt: "2026-05-11T08:00:00Z",
    sales: 341,
  },
  {
    id: "p_1007",
    title: "Framer Landing Bundle",
    slug: "framer-landing-bundle",
    category: "Templates",
    price: 179000,
    stock: null,
    status: "published",
    featured: true,
    updatedAt: "2026-06-18T08:00:00Z",
    sales: 156,
  },
];

export type AdminOrder = {
  id: string;
  invoice: string;
  customer: string;
  email: string;
  total: number;
  status:
    | "pending"
    | "verification"
    | "processing"
    | "completed"
    | "cancelled"
    | "refunded"
    | "expired"
    | "failed"
    | "archived";
  paymentMethod: string;
  createdAt: string;
};

export const adminOrders: AdminOrder[] = [
  {
    id: "o_9001",
    invoice: "INV/20260701/A1B2C3",
    customer: "Ayu Pratiwi",
    email: "ayu@example.com",
    total: 238000,
    status: "completed",
    paymentMethod: "QRIS",
    createdAt: "2026-07-01T10:24:00Z",
  },
  {
    id: "o_9002",
    invoice: "INV/20260701/D4E5F6",
    customer: "Budi Santoso",
    email: "budi@example.com",
    total: 149000,
    status: "processing",
    paymentMethod: "QRIS",
    createdAt: "2026-07-01T09:12:00Z",
  },
  {
    id: "o_9003",
    invoice: "INV/20260630/G7H8I9",
    customer: "Citra Dewi",
    email: "citra@example.com",
    total: 89000,
    status: "pending",
    paymentMethod: "QRIS",
    createdAt: "2026-06-30T22:41:00Z",
  },
  {
    id: "o_9004",
    invoice: "INV/20260630/J1K2L3",
    customer: "Dedi Kurniawan",
    email: "dedi@example.com",
    total: 399000,
    status: "verification",
    paymentMethod: "Bank Transfer",
    createdAt: "2026-06-30T18:03:00Z",
  },
  {
    id: "o_9005",
    invoice: "INV/20260629/M4N5O6",
    customer: "Eka Wulandari",
    email: "eka@example.com",
    total: 249000,
    status: "cancelled",
    paymentMethod: "QRIS",
    createdAt: "2026-06-29T12:55:00Z",
  },
  {
    id: "o_9006",
    invoice: "INV/20260628/P7Q8R9",
    customer: "Fajar Nugroho",
    email: "fajar@example.com",
    total: 179000,
    status: "completed",
    paymentMethod: "QRIS",
    createdAt: "2026-06-28T11:20:00Z",
  },
  {
    id: "o_9007",
    invoice: "INV/20260627/S1T2U3",
    customer: "Gita Rahmawati",
    email: "gita@example.com",
    total: 129000,
    status: "failed",
    paymentMethod: "QRIS",
    createdAt: "2026-06-27T20:14:00Z",
  },
  {
    id: "o_9008",
    invoice: "INV/20260626/V4W5X6",
    customer: "Hendra Wijaya",
    email: "hendra@example.com",
    total: 199000,
    status: "refunded",
    paymentMethod: "QRIS",
    createdAt: "2026-06-26T09:41:00Z",
  },
];

export type AdminCustomer = {
  id: string;
  name: string;
  email: string;
  membership: "free" | "silver" | "gold" | "platinum";
  orders: number;
  spent: number;
  points: number;
  status: "active" | "suspended" | "invited";
  joined: string;
};

export const adminCustomers: AdminCustomer[] = [
  {
    id: "u_1",
    name: "Ayu Pratiwi",
    email: "ayu@example.com",
    membership: "gold",
    orders: 12,
    spent: 3200000,
    points: 4200,
    status: "active",
    joined: "2025-01-14",
  },
  {
    id: "u_2",
    name: "Budi Santoso",
    email: "budi@example.com",
    membership: "silver",
    orders: 4,
    spent: 640000,
    points: 820,
    status: "active",
    joined: "2025-04-02",
  },
  {
    id: "u_3",
    name: "Citra Dewi",
    email: "citra@example.com",
    membership: "free",
    orders: 1,
    spent: 89000,
    points: 120,
    status: "active",
    joined: "2026-06-11",
  },
  {
    id: "u_4",
    name: "Dedi Kurniawan",
    email: "dedi@example.com",
    membership: "platinum",
    orders: 28,
    spent: 8900000,
    points: 12400,
    status: "active",
    joined: "2024-08-20",
  },
  {
    id: "u_5",
    name: "Eka Wulandari",
    email: "eka@example.com",
    membership: "free",
    orders: 0,
    spent: 0,
    points: 0,
    status: "invited",
    joined: "2026-06-30",
  },
  {
    id: "u_6",
    name: "Fajar Nugroho",
    email: "fajar@example.com",
    membership: "gold",
    orders: 9,
    spent: 2100000,
    points: 3100,
    status: "suspended",
    joined: "2025-09-05",
  },
];

export type AdminActivity = {
  id: string;
  actor: string;
  action: string;
  target: string;
  at: string;
  kind: "order" | "product" | "user" | "content" | "security" | "system";
};

export const adminActivities: AdminActivity[] = [
  {
    id: "a_1",
    actor: "Admin",
    action: "published",
    target: "Framer Landing Bundle",
    at: "2026-07-01T10:15:00Z",
    kind: "product",
  },
  {
    id: "a_2",
    actor: "System",
    action: "flagged",
    target: "Order INV/20260630/G7H8I9 payment pending",
    at: "2026-07-01T09:50:00Z",
    kind: "order",
  },
  {
    id: "a_3",
    actor: "Moderator",
    action: "approved",
    target: "Review #452 — Notion Ultimate OS",
    at: "2026-06-30T17:22:00Z",
    kind: "content",
  },
  {
    id: "a_4",
    actor: "Admin",
    action: "created",
    target: "Voucher LUMA20",
    at: "2026-06-30T14:10:00Z",
    kind: "content",
  },
  {
    id: "a_5",
    actor: "System",
    action: "backup completed",
    target: "Daily backup 2026-06-30",
    at: "2026-06-30T02:00:00Z",
    kind: "system",
  },
  {
    id: "a_6",
    actor: "Support",
    action: "responded",
    target: "Ticket #TK-2201",
    at: "2026-06-29T11:00:00Z",
    kind: "content",
  },
];

export const salesTrend = [
  { d: "Mon", v: 12 },
  { d: "Tue", v: 18 },
  { d: "Wed", v: 15 },
  { d: "Thu", v: 22 },
  { d: "Fri", v: 28 },
  { d: "Sat", v: 34 },
  { d: "Sun", v: 31 },
];

export const revenueTrend = [
  { m: "Jan", v: 42 },
  { m: "Feb", v: 58 },
  { m: "Mar", v: 71 },
  { m: "Apr", v: 66 },
  { m: "May", v: 84 },
  { m: "Jun", v: 92 },
  { m: "Jul", v: 108 },
];

export const topCategories = [
  { label: "Templates", value: 38 },
  { label: "AI Tools", value: 24 },
  { label: "UI Kits", value: 18 },
  { label: "Services", value: 12 },
  { label: "Design", value: 8 },
];

export type AdminVoucher = {
  code: string;
  type: "percent" | "fixed";
  value: number;
  minPurchase: number;
  used: number;
  limit: number;
  expiresAt: string;
  active: boolean;
};

export const adminVouchers: AdminVoucher[] = [
  {
    code: "LUMA20",
    type: "percent",
    value: 20,
    minPurchase: 100000,
    used: 214,
    limit: 1000,
    expiresAt: "2026-08-31",
    active: true,
  },
  {
    code: "WELCOME50K",
    type: "fixed",
    value: 50000,
    minPurchase: 200000,
    used: 118,
    limit: 500,
    expiresAt: "2026-07-31",
    active: true,
  },
  {
    code: "GOLDONLY15",
    type: "percent",
    value: 15,
    minPurchase: 0,
    used: 44,
    limit: 200,
    expiresAt: "2026-09-30",
    active: true,
  },
  {
    code: "SUMMER10",
    type: "percent",
    value: 10,
    minPurchase: 50000,
    used: 500,
    limit: 500,
    expiresAt: "2026-06-30",
    active: false,
  },
];

export type AdminArticle = {
  id: string;
  title: string;
  author: string;
  category: string;
  status: "published" | "draft" | "scheduled";
  publishedAt: string;
  views: number;
};

export const adminArticles: AdminArticle[] = [
  {
    id: "b_1",
    title: "The 2026 Digital Product Playbook",
    author: "Ayu Pratiwi",
    category: "Insights",
    status: "published",
    publishedAt: "2026-06-24",
    views: 12400,
  },
  {
    id: "b_2",
    title: "How to Price Your First Template",
    author: "Budi Santoso",
    category: "Guides",
    status: "published",
    publishedAt: "2026-06-20",
    views: 8210,
  },
  {
    id: "b_3",
    title: "Behind the Scenes of Lumakara UI Kit v3",
    author: "Dedi Kurniawan",
    category: "Product",
    status: "scheduled",
    publishedAt: "2026-07-05",
    views: 0,
  },
  {
    id: "b_4",
    title: "AI Prompts for Founders",
    author: "Citra Dewi",
    category: "AI",
    status: "draft",
    publishedAt: "",
    views: 0,
  },
];

export type AdminTicket = {
  id: string;
  subject: string;
  customer: string;
  priority: "low" | "normal" | "high" | "urgent";
  status: "open" | "pending" | "resolved" | "closed";
  assignedTo?: string;
  updatedAt: string;
};

export const adminTickets: AdminTicket[] = [
  {
    id: "TK-2201",
    subject: "License activation issue",
    customer: "Ayu Pratiwi",
    priority: "high",
    status: "open",
    assignedTo: "Support A",
    updatedAt: "2026-07-01T08:00:00Z",
  },
  {
    id: "TK-2202",
    subject: "Refund request for order LK-9002",
    customer: "Budi Santoso",
    priority: "urgent",
    status: "pending",
    assignedTo: "Finance",
    updatedAt: "2026-06-30T20:00:00Z",
  },
  {
    id: "TK-2203",
    subject: "How do I upgrade membership?",
    customer: "Citra Dewi",
    priority: "low",
    status: "open",
    updatedAt: "2026-06-30T10:00:00Z",
  },
  {
    id: "TK-2204",
    subject: "Missing download link",
    customer: "Fajar Nugroho",
    priority: "normal",
    status: "resolved",
    assignedTo: "Support B",
    updatedAt: "2026-06-28T15:00:00Z",
  },
];

export const adminRoles = [
  {
    key: "super",
    label: "Super Admin",
    members: 2,
    description: "Full unrestricted access to every module.",
  },
  {
    key: "admin",
    label: "Administrator",
    members: 4,
    description: "Manage products, orders, customers, and content.",
  },
  {
    key: "moderator",
    label: "Moderator",
    members: 3,
    description: "Moderate reviews, comments, and community.",
  },
  {
    key: "support",
    label: "Customer Support",
    members: 6,
    description: "Handle tickets and customer inquiries.",
  },
  {
    key: "marketing",
    label: "Marketing",
    members: 3,
    description: "Manage campaigns, banners, and promotions.",
  },
  {
    key: "content",
    label: "Content Manager",
    members: 2,
    description: "Manage blog, FAQ, and CMS content.",
  },
  {
    key: "finance",
    label: "Finance",
    members: 2,
    description: "View revenue, refunds, and financial reports.",
  },
  {
    key: "dev",
    label: "Developer",
    members: 1,
    description: "Access API keys and technical settings.",
  },
];

export function formatRp(n: number): string {
  return "Rp" + n.toLocaleString("id-ID");
}
