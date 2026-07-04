// Mock demo data for the Lumakara homepage.

export type Product = {
  id: string;
  title: string;
  category: string;
  description?: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  sold: number;
  tag?: "new" | "hot" | "flash" | "best";
  stockLeft?: number;
  stockTotal?: number;
  verified?: boolean;
  createdAt?: string;
};

export const flashSaleProducts: Product[] = [
  {
    id: "fs1",
    title: "Notion Ultimate OS Template",
    category: "Template",
    price: 149000,
    originalPrice: 349000,
    rating: 4.9,
    reviews: 1284,
    sold: 2314,
    tag: "flash",
    stockLeft: 12,
    stockTotal: 100,
  },
  {
    id: "fs2",
    title: "AI Prompt Vault — 5,000 Prompts",
    category: "AI Tools",
    price: 89000,
    originalPrice: 249000,
    rating: 4.8,
    reviews: 942,
    sold: 1820,
    tag: "flash",
    stockLeft: 34,
    stockTotal: 200,
  },
  {
    id: "fs3",
    title: "Nova Figma UI Kit Pro",
    category: "UI Kit",
    price: 199000,
    originalPrice: 499000,
    rating: 4.9,
    reviews: 733,
    sold: 908,
    tag: "flash",
    stockLeft: 5,
    stockTotal: 50,
  },
  {
    id: "fs4",
    title: "SaaS Landing Framer Pack",
    category: "Framer",
    price: 129000,
    originalPrice: 299000,
    rating: 4.7,
    reviews: 421,
    sold: 615,
    tag: "flash",
    stockLeft: 47,
    stockTotal: 100,
  },
  {
    id: "fs5",
    title: "Instagram Reels Preset Pack",
    category: "Presets",
    price: 59000,
    originalPrice: 149000,
    rating: 4.8,
    reviews: 588,
    sold: 1042,
    tag: "flash",
    stockLeft: 78,
    stockTotal: 200,
  },
  {
    id: "fs6",
    title: "Startup Pitch Deck Bundle",
    category: "Docs",
    price: 179000,
    originalPrice: 399000,
    rating: 4.9,
    reviews: 312,
    sold: 456,
    tag: "flash",
    stockLeft: 20,
    stockTotal: 80,
  },
];

export const featuredProducts: Product[] = [
  {
    id: "fp1",
    title: "Lumakara Design System Kit",
    category: "UI Kit",
    price: 399000,
    originalPrice: 599000,
    rating: 5.0,
    reviews: 214,
    sold: 512,
    tag: "best",
  },
  {
    id: "fp2",
    title: "Complete Next.js SaaS Starter",
    category: "Boilerplate",
    price: 649000,
    originalPrice: 899000,
    rating: 4.9,
    reviews: 388,
    sold: 720,
  },
  {
    id: "fp3",
    title: "Motion Graphics Preset Library",
    category: "Motion",
    price: 289000,
    originalPrice: 449000,
    rating: 4.8,
    reviews: 176,
    sold: 302,
    tag: "hot",
  },
  {
    id: "fp4",
    title: "AI Content Studio Toolkit",
    category: "AI Tools",
    price: 249000,
    originalPrice: 399000,
    rating: 4.9,
    reviews: 421,
    sold: 618,
  },
];

export const bestSellers: Product[] = [
  {
    id: "bs1",
    title: "Freelancer Invoice OS",
    category: "Template",
    price: 129000,
    rating: 4.9,
    reviews: 2104,
    sold: 5432,
    tag: "best",
  },
  {
    id: "bs2",
    title: "AI Prompt Vault Pro",
    category: "AI Tools",
    price: 189000,
    rating: 4.8,
    reviews: 1842,
    sold: 4210,
  },
  {
    id: "bs3",
    title: "Framer Portfolio Kit",
    category: "Framer",
    price: 219000,
    rating: 4.9,
    reviews: 1524,
    sold: 3820,
  },
  {
    id: "bs4",
    title: "Notion CRM Deluxe",
    category: "Template",
    price: 149000,
    rating: 4.8,
    reviews: 1298,
    sold: 3204,
  },
];

export const newArrivals: Product[] = [
  {
    id: "na1",
    title: "Agentic AI Workflow Pack",
    category: "AI Tools",
    price: 349000,
    rating: 4.8,
    reviews: 24,
    sold: 42,
    tag: "new",
  },
  {
    id: "na2",
    title: "Bento Grid Web Templates",
    category: "Template",
    price: 179000,
    rating: 4.9,
    reviews: 18,
    sold: 33,
    tag: "new",
  },
  {
    id: "na3",
    title: "Whimsical Icon Library v3",
    category: "Icons",
    price: 99000,
    rating: 5.0,
    reviews: 12,
    sold: 27,
    tag: "new",
  },
  {
    id: "na4",
    title: "Lofi Producer Sample Pack",
    category: "Audio",
    price: 129000,
    rating: 4.7,
    reviews: 9,
    sold: 18,
    tag: "new",
  },
];

export type Service = {
  id: string;
  title: string;
  description: string;
  from: number;
  icon: string;
  eta: string;
};

export const services: Service[] = [
  {
    id: "s1",
    title: "Website Development",
    description: "Custom, high-conversion websites with modern stack.",
    from: 4500000,
    icon: "Globe",
    eta: "7-21 days",
  },
  {
    id: "s2",
    title: "WhatsApp Bot",
    description: "Automated messaging, orders, and lead qualification.",
    from: 1500000,
    icon: "MessageCircle",
    eta: "3-7 days",
  },
  {
    id: "s3",
    title: "VPS Setup & Hosting",
    description: "Production-grade VPS deployment and hardening.",
    from: 750000,
    icon: "Server",
    eta: "1-2 days",
  },
  {
    id: "s4",
    title: "API Integration",
    description: "Connect any service — payment, CRM, analytics.",
    from: 2500000,
    icon: "Plug",
    eta: "3-10 days",
  },
  {
    id: "s5",
    title: "UI/UX Design",
    description: "Product design that feels handcrafted and premium.",
    from: 3500000,
    icon: "PenTool",
    eta: "5-14 days",
  },
  {
    id: "s6",
    title: "Maintenance",
    description: "Monthly care, updates, monitoring, and support.",
    from: 500000,
    icon: "Wrench",
    eta: "Ongoing",
  },
];

export type Category = {
  id: string;
  title: string;
  description: string;
  count: number;
  icon: string;
  kind: "product" | "service";
};

export const categories: Category[] = [
  {
    id: "c1",
    title: "Templates",
    description: "Notion, Figma, Framer & more",
    count: 428,
    icon: "LayoutTemplate",
    kind: "product",
  },
  {
    id: "c2",
    title: "AI Tools",
    description: "Prompts, agents, workflows",
    count: 192,
    icon: "Sparkles",
    kind: "product",
  },
  {
    id: "c3",
    title: "UI Kits",
    description: "Design systems & components",
    count: 154,
    icon: "Palette",
    kind: "product",
  },
  {
    id: "c4",
    title: "Web Development",
    description: "Full-stack, custom builds",
    count: 62,
    icon: "Code2",
    kind: "service",
  },
  {
    id: "c5",
    title: "Automation",
    description: "Bots, integrations, workflows",
    count: 48,
    icon: "Bot",
    kind: "service",
  },
  {
    id: "c6",
    title: "Design Services",
    description: "Branding, UI, and beyond",
    count: 71,
    icon: "PenTool",
    kind: "service",
  },
];

export type Voucher = {
  code: string;
  title: string;
  amount: string;
  minOrder: string;
  expires: string;
};

export const vouchers: Voucher[] = [
  {
    code: "LUMA50",
    title: "First Order 50% Off",
    amount: "50%",
    minOrder: "Rp 200K",
    expires: "2025-12-31",
  },
  {
    code: "FLASH100",
    title: "Flash Sale Booster",
    amount: "Rp 100K",
    minOrder: "Rp 500K",
    expires: "2025-11-30",
  },
  {
    code: "SERVICE20",
    title: "Service Package",
    amount: "20%",
    minOrder: "Rp 2M",
    expires: "2025-12-15",
  },
];

export type Review = {
  name: string;
  role: string;
  rating: number;
  text: string;
  verified: boolean;
};

export const reviews: Review[] = [
  {
    name: "Aditya Pratama",
    role: "Founder, Kopi Nusa",
    rating: 5,
    text: "The Notion template shipped by Lumakara saved us weeks. Setup felt like unboxing an Apple product.",
    verified: true,
  },
  {
    name: "Siti Rahayu",
    role: "Product Designer",
    rating: 5,
    text: "Instant delivery, thoughtful details, and support that actually replies. The UI kit is my daily driver.",
    verified: true,
  },
  {
    name: "Bagas Wicaksono",
    role: "Indie Hacker",
    rating: 4.9,
    text: "Bought the SaaS starter and launched in 8 days. Everything just... works. Beautiful defaults.",
    verified: true,
  },
  {
    name: "Nadia Kusuma",
    role: "Marketing Lead",
    rating: 5,
    text: "The prompt vault is gold. Our content velocity 3x'd. Vouchers made the first month effectively free.",
    verified: true,
  },
  {
    name: "Rizki Hadi",
    role: "Agency Owner",
    rating: 5,
    text: "Hired their team for a WhatsApp bot — clean handoff, thorough docs, zero surprises.",
    verified: true,
  },
];

export const partners = [
  "Kopi Nusa",
  "Studio Lumen",
  "Bumi Digital",
  "Nara Creative",
  "Pixelform",
  "Rimba Labs",
  "Kanvas Co",
  "Aksara Tech",
];

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "designing-for-trust",
    title: "Designing digital products people actually trust",
    category: "Design",
    author: "Lumakara Team",
    date: "2026-06-24",
    readTime: "6 min",
  },
  {
    slug: "ai-workflow-2026",
    title: "The AI workflow stack we use in 2026",
    category: "AI Tools",
    author: "Aditya P.",
    date: "2026-06-18",
    readTime: "8 min",
  },
  {
    slug: "ship-faster",
    title: "Shipping faster without shipping worse",
    category: "Engineering",
    author: "Nadia K.",
    date: "2026-06-10",
    readTime: "5 min",
  },
];

export type Banner = {
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
  hue: [string, string];
  countdownTo?: string;
};

export const banners: Banner[] = [
  {
    eyebrow: "Featured launch",
    title: "The Lumakara Design System",
    subtitle:
      "A premium foundation for digital products & services. Crafted like an Apple product.",
    cta: "Explore the kit",
    hue: ["#235347", "#8EB69B"],
  },
  {
    eyebrow: "Flash sale · 24 hours",
    title: "Up to 60% off premium templates",
    subtitle: "Handpicked Notion, Figma, and Framer bundles — instant delivery, lifetime updates.",
    cta: "Shop the sale",
    hue: ["#0B2B26", "#235347"],
    countdownTo: new Date(Date.now() + 1000 * 60 * 60 * 12).toISOString(),
  },
  {
    eyebrow: "New services",
    title: "Ship your idea. We handle the rest.",
    subtitle: "Website, bot, VPS, API — production-grade services from a team you can trust.",
    cta: "Browse services",
    hue: ["#163832", "#0B2B26"],
  },
];

export function formatRupiah(n: number) {
  return "Rp " + n.toLocaleString("id-ID");
}

// Full catalog for the /products discovery page.
export const allProducts: Product[] = [
  {
    id: "p01",
    title: "Lumakara Design System Kit",
    category: "UI Kit",
    description: "Complete design system with 200+ components, tokens, and templates.",
    price: 399000,
    originalPrice: 599000,
    rating: 5.0,
    reviews: 214,
    sold: 512,
    tag: "best",
    verified: true,
    createdAt: "2026-05-14",
  },
  {
    id: "p02",
    title: "Complete Next.js SaaS Starter",
    category: "Boilerplate",
    description: "Auth, billing, teams, and CMS — production-ready in a day.",
    price: 649000,
    originalPrice: 899000,
    rating: 4.9,
    reviews: 388,
    sold: 720,
    verified: true,
    createdAt: "2026-04-22",
  },
  {
    id: "p03",
    title: "Motion Graphics Preset Library",
    category: "Motion",
    description: "300+ After Effects presets for social and product motion.",
    price: 289000,
    originalPrice: 449000,
    rating: 4.8,
    reviews: 176,
    sold: 302,
    tag: "hot",
    createdAt: "2026-03-11",
  },
  {
    id: "p04",
    title: "AI Content Studio Toolkit",
    category: "AI Tools",
    description: "Multi-model prompt library with content workflows.",
    price: 249000,
    originalPrice: 399000,
    rating: 4.9,
    reviews: 421,
    sold: 618,
    verified: true,
    createdAt: "2026-05-28",
  },
  {
    id: "p05",
    title: "Notion Ultimate OS Template",
    category: "Template",
    description: "Personal OS with tasks, notes, goals, and finance dashboards.",
    price: 149000,
    originalPrice: 349000,
    rating: 4.9,
    reviews: 1284,
    sold: 2314,
    tag: "flash",
    stockLeft: 12,
    stockTotal: 100,
    verified: true,
    createdAt: "2026-02-01",
  },
  {
    id: "p06",
    title: "AI Prompt Vault — 5,000 Prompts",
    category: "AI Tools",
    description: "Curated prompts for writing, design, coding, and research.",
    price: 89000,
    originalPrice: 249000,
    rating: 4.8,
    reviews: 942,
    sold: 1820,
    tag: "flash",
    stockLeft: 34,
    stockTotal: 200,
    createdAt: "2026-04-02",
  },
  {
    id: "p07",
    title: "Nova Figma UI Kit Pro",
    category: "UI Kit",
    description: "Elegant enterprise UI kit with dark & light variants.",
    price: 199000,
    originalPrice: 499000,
    rating: 4.9,
    reviews: 733,
    sold: 908,
    tag: "flash",
    stockLeft: 5,
    stockTotal: 50,
    verified: true,
    createdAt: "2026-03-24",
  },
  {
    id: "p08",
    title: "SaaS Landing Framer Pack",
    category: "Framer",
    description: "12 conversion-tested Framer landing templates.",
    price: 129000,
    originalPrice: 299000,
    rating: 4.7,
    reviews: 421,
    sold: 615,
    createdAt: "2026-04-19",
  },
  {
    id: "p09",
    title: "Instagram Reels Preset Pack",
    category: "Presets",
    description: "Cinematic LUTs and motion presets for Reels creators.",
    price: 59000,
    originalPrice: 149000,
    rating: 4.8,
    reviews: 588,
    sold: 1042,
    createdAt: "2026-05-02",
  },
  {
    id: "p10",
    title: "Startup Pitch Deck Bundle",
    category: "Docs",
    description: "40+ investor-ready slide layouts with dark & light modes.",
    price: 179000,
    originalPrice: 399000,
    rating: 4.9,
    reviews: 312,
    sold: 456,
    verified: true,
    createdAt: "2026-03-30",
  },
  {
    id: "p11",
    title: "Freelancer Invoice OS",
    category: "Template",
    description: "Notion-powered invoicing with proposals and clients.",
    price: 129000,
    rating: 4.9,
    reviews: 2104,
    sold: 5432,
    tag: "best",
    verified: true,
    createdAt: "2025-12-04",
  },
  {
    id: "p12",
    title: "Framer Portfolio Kit",
    category: "Framer",
    description: "Beautiful Framer portfolio templates for designers.",
    price: 219000,
    rating: 4.9,
    reviews: 1524,
    sold: 3820,
    createdAt: "2026-01-15",
  },
  {
    id: "p13",
    title: "Notion CRM Deluxe",
    category: "Template",
    description: "Track leads, pipelines, tasks, and follow-ups in Notion.",
    price: 149000,
    rating: 4.8,
    reviews: 1298,
    sold: 3204,
    verified: true,
    createdAt: "2025-11-20",
  },
  {
    id: "p14",
    title: "Agentic AI Workflow Pack",
    category: "AI Tools",
    description: "Ready-made agents for research, sales, and ops.",
    price: 349000,
    rating: 4.8,
    reviews: 24,
    sold: 42,
    tag: "new",
    verified: true,
    createdAt: "2026-06-22",
  },
  {
    id: "p15",
    title: "Bento Grid Web Templates",
    category: "Template",
    description: "Modern bento grid landings with clean typography.",
    price: 179000,
    rating: 4.9,
    reviews: 18,
    sold: 33,
    tag: "new",
    createdAt: "2026-06-20",
  },
  {
    id: "p16",
    title: "Whimsical Icon Library v3",
    category: "Icons",
    description: "1,200+ hand-crafted icons in stroke and filled styles.",
    price: 99000,
    rating: 5.0,
    reviews: 12,
    sold: 27,
    tag: "new",
    verified: true,
    createdAt: "2026-06-25",
  },
  {
    id: "p17",
    title: "Lofi Producer Sample Pack",
    category: "Audio",
    description: "500 chill samples and loops for lofi producers.",
    price: 129000,
    rating: 4.7,
    reviews: 9,
    sold: 18,
    tag: "new",
    createdAt: "2026-06-18",
  },
  {
    id: "p18",
    title: "Analytics Dashboard Kit",
    category: "UI Kit",
    description: "Charts, tables, and layouts for data-heavy apps.",
    price: 229000,
    originalPrice: 349000,
    rating: 4.8,
    reviews: 187,
    sold: 402,
    verified: true,
    createdAt: "2026-02-28",
  },
  {
    id: "p19",
    title: "Email Newsletter Templates",
    category: "Template",
    description: "20 responsive email templates for creators and SaaS.",
    price: 89000,
    rating: 4.6,
    reviews: 245,
    sold: 812,
    createdAt: "2026-01-08",
  },
  {
    id: "p20",
    title: "Brand Guidelines Template",
    category: "Docs",
    description: "Fully editable brand guide for Figma and Notion.",
    price: 159000,
    originalPrice: 239000,
    rating: 4.9,
    reviews: 134,
    sold: 289,
    verified: true,
    createdAt: "2026-03-05",
  },
  {
    id: "p21",
    title: "Mobile App UI Kit — Onyx",
    category: "UI Kit",
    description: "80 dark, minimal mobile screens for iOS/Android.",
    price: 279000,
    rating: 4.8,
    reviews: 92,
    sold: 174,
    createdAt: "2026-05-11",
  },
  {
    id: "p22",
    title: "3D Icon Pack — Volume",
    category: "Icons",
    description: "150 premium 3D icons in .glb, .png, and .fig.",
    price: 149000,
    originalPrice: 229000,
    rating: 4.9,
    reviews: 66,
    sold: 138,
    verified: true,
    createdAt: "2026-04-30",
  },
  {
    id: "p23",
    title: "Content Calendar OS",
    category: "Template",
    description: "Plan and publish content across channels in Notion.",
    price: 99000,
    rating: 4.7,
    reviews: 512,
    sold: 1420,
    createdAt: "2025-10-14",
  },
  {
    id: "p24",
    title: "Chart & Data Viz Kit",
    category: "Motion",
    description: "Motion-ready chart components for After Effects.",
    price: 199000,
    rating: 4.6,
    reviews: 41,
    sold: 92,
    createdAt: "2026-02-18",
  },
];

export const trendingSearches = [
  "Bento templates",
  "AI agents",
  "Framer portfolio",
  "Landing page kit",
  "Notion CRM",
  "3D icons",
];

export const popularKeywords = [
  "Notion",
  "Figma",
  "AI Prompts",
  "SaaS Starter",
  "Framer",
  "UI Kit",
  "Bot",
  "Landing Page",
];

export const productCategories = [
  "Template",
  "UI Kit",
  "AI Tools",
  "Framer",
  "Presets",
  "Docs",
  "Motion",
  "Icons",
  "Audio",
  "Boilerplate",
];

export const serviceCategories = [
  "Web Development",
  "Automation",
  "Design Services",
  "Hosting & Infra",
  "Maintenance",
];

export type SortKey =
  | "recommended"
  | "popular"
  | "best-selling"
  | "highest-rating"
  | "lowest-price"
  | "highest-price"
  | "newest"
  | "oldest"
  | "highest-discount";

export const sortOptions: { key: SortKey; label: string }[] = [
  { key: "recommended", label: "Recommended" },
  { key: "popular", label: "Most Popular" },
  { key: "best-selling", label: "Best Selling" },
  { key: "highest-rating", label: "Highest Rating" },
  { key: "lowest-price", label: "Lowest Price" },
  { key: "highest-price", label: "Highest Price" },
  { key: "newest", label: "Newest" },
  { key: "oldest", label: "Oldest" },
  { key: "highest-discount", label: "Highest Discount" },
];

export type CategoryDetail = {
  slug: string;
  title: string;
  description: string;
  hue: [string, string];
  parentKind: "product" | "service";
  subcategories: string[];
};

export const categoryDetails: Record<string, CategoryDetail> = {
  templates: {
    slug: "templates",
    title: "Templates",
    description: "Notion, Figma, and Framer templates crafted by top makers.",
    hue: ["#235347", "#8EB69B"],
    parentKind: "product",
    subcategories: ["Notion", "Figma", "Framer", "Docs", "Email"],
  },
  "ai-tools": {
    slug: "ai-tools",
    title: "AI Tools",
    description: "Prompts, agents, and workflows to supercharge your output.",
    hue: ["#163832", "#8EB69B"],
    parentKind: "product",
    subcategories: ["Prompts", "Agents", "Workflows", "Fine-tunes"],
  },
  "ui-kits": {
    slug: "ui-kits",
    title: "UI Kits",
    description: "Elegant, production-ready design systems for any product.",
    hue: ["#0B2B26", "#235347"],
    parentKind: "product",
    subcategories: ["Web", "Mobile", "Dashboard", "Marketing"],
  },
  services: {
    slug: "services",
    title: "Services",
    description: "Professional teams to build, ship, and maintain your product.",
    hue: ["#051F20", "#235347"],
    parentKind: "service",
    subcategories: ["Development", "Design", "Automation", "Infra"],
  },
};
