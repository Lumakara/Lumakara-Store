// Content ecosystem data for Phase 7.

export type Author = {
  id: string;
  name: string;
  role: string;
  bio: string;
  articles: number;
  twitter?: string;
  github?: string;
  website?: string;
};

export const authors: Record<string, Author> = {
  "lumakara-team": {
    id: "lumakara-team",
    name: "Lumakara Team",
    role: "Editorial",
    bio: "The core team behind Lumakara Store — writing about design, engineering, and the craft of digital products.",
    articles: 12,
    twitter: "@lumakara",
    website: "https://lumakara.example",
  },
  "aditya-p": {
    id: "aditya-p",
    name: "Aditya Pratama",
    role: "Founder",
    bio: "Founder of Lumakara. Obsessed with beautiful software and thoughtful defaults.",
    articles: 8,
    twitter: "@adityap",
  },
  "nadia-k": {
    id: "nadia-k",
    name: "Nadia Kusuma",
    role: "Head of Marketing",
    bio: "Writes about growth, brand, and community for modern digital businesses.",
    articles: 6,
    twitter: "@nadiak",
  },
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  authorId: keyof typeof authors;
  date: string;
  updated?: string;
  readTime: string;
  views: number;
  featured?: boolean;
  content: ArticleBlock[];
};

export type ArticleBlock =
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; id: string; text: string }
  | { type: "p"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "code"; lang: string; code: string }
  | { type: "callout"; tone: "info" | "success" | "warn"; title: string; text: string }
  | { type: "image"; caption?: string }
  | { type: "table"; head: string[]; rows: string[][] };

export const blogCategories = [
  "Tutorials",
  "News",
  "Updates",
  "Promotions",
  "Development",
  "Tips & Tricks",
  "VPS",
  "Hosting",
  "APIs",
  "Scripts",
  "Automation",
  "Web Development",
  "UI/UX",
  "Company News",
];

const sampleContent: ArticleBlock[] = [
  {
    type: "p",
    text: "Building great digital products is less about clever tricks and more about the accumulation of small, thoughtful decisions. In this article we share the mental models we use across the Lumakara team.",
  },
  { type: "h2", id: "principles", text: "Our guiding principles" },
  {
    type: "p",
    text: "We treat every product as if it were a small physical object — something you hold, turn over, and inspect. Every edge should feel intentional.",
  },
  {
    type: "list",
    items: [
      "Consistency compounds — small mismatches feel loud",
      "Motion communicates hierarchy",
      "Whitespace is a feature, not empty space",
      "Defaults are the product",
    ],
  },
  {
    type: "callout",
    tone: "info",
    title: "Design tip",
    text: "When in doubt, remove one element. Then remove another. What remains is the essence.",
  },
  { type: "h2", id: "workflow", text: "The workflow we recommend" },
  {
    type: "p",
    text: "Our team follows a lightweight loop: sketch, prototype, ship, measure. Nothing exotic — just relentless application of the fundamentals.",
  },
  {
    type: "code",
    lang: "ts",
    code: "// A tiny utility we use everywhere\nexport function classNames(...xs: (string | false | undefined)[]) {\n  return xs.filter(Boolean).join(' ');\n}",
  },
  { type: "h3", id: "measuring", text: "Measuring what matters" },
  {
    type: "p",
    text: "Vanity metrics feel good but rarely change decisions. We focus on activation, retention, and qualitative feedback from real users.",
  },
  { type: "quote", text: "Simplicity is the ultimate sophistication.", cite: "Leonardo da Vinci" },
  {
    type: "table",
    head: ["Metric", "Target", "Why"],
    rows: [
      ["Activation", "> 60%", "Users find the aha moment"],
      ["D7 retention", "> 40%", "Product delivers repeat value"],
      ["NPS", "> 50", "Users would recommend it"],
    ],
  },
  { type: "h2", id: "closing", text: "Closing thoughts" },
  {
    type: "p",
    text: "Great products aren't accidents. They're the result of caring — obsessively — about the details that other teams overlook.",
  },
];

export const articles: Article[] = [
  {
    slug: "designing-digital-products-people-trust",
    title: "Designing digital products people actually trust",
    excerpt:
      "Trust isn't a marketing exercise — it's the sum of thousands of small design decisions. Here's how we approach it at Lumakara.",
    category: "UI/UX",
    tags: ["design", "trust", "product"],
    authorId: "lumakara-team",
    date: "2026-06-24",
    updated: "2026-06-26",
    readTime: "6 min",
    views: 12840,
    featured: true,
    content: sampleContent,
  },
  {
    slug: "the-ai-workflow-stack-2026",
    title: "The AI workflow stack we use in 2026",
    excerpt: "A pragmatic tour of the AI tools, prompts, and agents powering our day-to-day work.",
    category: "Automation",
    tags: ["ai", "workflow", "tools"],
    authorId: "aditya-p",
    date: "2026-06-18",
    readTime: "8 min",
    views: 9420,
    content: sampleContent,
  },
  {
    slug: "shipping-faster-without-shipping-worse",
    title: "Shipping faster without shipping worse",
    excerpt:
      "Speed and quality aren't opposites. They're outcomes of the same disciplines — practiced consistently.",
    category: "Development",
    tags: ["engineering", "shipping"],
    authorId: "nadia-k",
    date: "2026-06-10",
    readTime: "5 min",
    views: 7210,
    content: sampleContent,
  },
  {
    slug: "vps-hardening-checklist",
    title: "The VPS hardening checklist we run on every server",
    excerpt: "A step-by-step guide to securing a fresh Linux VPS in under 30 minutes.",
    category: "VPS",
    tags: ["security", "linux", "vps"],
    authorId: "aditya-p",
    date: "2026-05-30",
    readTime: "10 min",
    views: 15420,
    content: sampleContent,
  },
  {
    slug: "whatsapp-bot-patterns",
    title: "Five WhatsApp bot patterns that actually convert",
    excerpt:
      "From lead qualification to abandoned cart recovery — practical automation that pays for itself.",
    category: "Automation",
    tags: ["whatsapp", "automation", "conversion"],
    authorId: "nadia-k",
    date: "2026-05-18",
    readTime: "7 min",
    views: 6320,
    content: sampleContent,
  },
  {
    slug: "notion-templates-that-scale",
    title: "Notion templates that scale with your team",
    excerpt:
      "Why most Notion templates break past 10 people — and the principles that let ours grow with you.",
    category: "Tips & Tricks",
    tags: ["notion", "productivity"],
    authorId: "lumakara-team",
    date: "2026-05-04",
    readTime: "6 min",
    views: 8940,
    content: sampleContent,
  },
  {
    slug: "figma-to-production-in-a-week",
    title: "Figma to production in a week",
    excerpt: "A realistic timeline and process for shipping a polished web product in seven days.",
    category: "Web Development",
    tags: ["figma", "shipping", "process"],
    authorId: "aditya-p",
    date: "2026-04-22",
    readTime: "9 min",
    views: 11230,
    content: sampleContent,
  },
  {
    slug: "hosting-lessons-500k-users",
    title: "Hosting lessons from 500k users",
    excerpt:
      "What we learned scaling from side-project to serious traffic — without a devops team.",
    category: "Hosting",
    tags: ["hosting", "scale", "ops"],
    authorId: "aditya-p",
    date: "2026-04-08",
    readTime: "12 min",
    views: 18420,
    content: sampleContent,
  },
  {
    slug: "june-2026-updates",
    title: "What's new at Lumakara — June 2026",
    excerpt:
      "Fresh templates, a new services tier, and a refreshed dashboard. Here's everything shipped this month.",
    category: "Company News",
    tags: ["release", "updates"],
    authorId: "lumakara-team",
    date: "2026-06-30",
    readTime: "4 min",
    views: 3120,
    content: sampleContent,
  },
];

export type FaqItem = { q: string; a: string };
export type FaqGroup = { id: string; title: string; items: FaqItem[] };

export const faqGroups: FaqGroup[] = [
  {
    id: "account",
    title: "Account",
    items: [
      {
        q: "How do I create a Lumakara account?",
        a: "Click Sign in in the top right, then choose Create account. You can register with email or continue as a guest.",
      },
      {
        q: "How do I reset my password?",
        a: "Go to the sign-in page and select Forgot password. We'll send a secure reset link to your email.",
      },
      {
        q: "Can I use one account across devices?",
        a: "Yes. Sign in on any device to access your library, licenses, and order history in real time.",
      },
    ],
  },
  {
    id: "orders",
    title: "Orders",
    items: [
      {
        q: "Where can I see my orders?",
        a: "Open your Dashboard → Orders. You'll find every order with its full timeline.",
      },
      {
        q: "Can I cancel an order?",
        a: "Yes, before payment is verified. After delivery, digital goods can't be cancelled but can be reviewed.",
      },
      {
        q: "Do you support recurring orders?",
        a: "Memberships renew automatically. One-off products are single purchases.",
      },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    items: [
      {
        q: "What payment methods do you accept?",
        a: "QRIS, bank transfer, virtual accounts, and select international cards. More methods are being added.",
      },
      {
        q: "How long until my payment is verified?",
        a: "QRIS is typically instant. Bank transfers verify within minutes during business hours.",
      },
      {
        q: "Is my payment information secure?",
        a: "Payments are processed by trusted providers. We never store your card details on our servers.",
      },
    ],
  },
  {
    id: "products",
    title: "Products",
    items: [
      {
        q: "Are downloads instant?",
        a: "Yes — once payment is verified you can download from Dashboard → Downloads immediately.",
      },
      {
        q: "Do products include lifetime updates?",
        a: "Most digital products include lifetime updates. Individual product pages state the update policy.",
      },
      {
        q: "Can I use products for client projects?",
        a: "Yes, under our standard license. Extended licenses are available for redistribution use cases.",
      },
    ],
  },
  {
    id: "services",
    title: "Services",
    items: [
      {
        q: "How do custom services work?",
        a: "Pick a service, share your brief, and we scope the work together. You'll see progress in Dashboard → Services.",
      },
      {
        q: "What's the typical timeline?",
        a: "Most services deliver within 1–3 weeks depending on scope. Every service page lists an estimated ETA.",
      },
      {
        q: "Can I request revisions?",
        a: "Yes — every service package includes a defined number of revision rounds.",
      },
    ],
  },
  {
    id: "downloads",
    title: "Downloads",
    items: [
      {
        q: "Where do I find my files?",
        a: "Dashboard → Downloads shows every purchased product with the latest version and previous releases.",
      },
      {
        q: "How long are downloads available?",
        a: "Downloads never expire for purchased products. Re-download anytime from your dashboard.",
      },
    ],
  },
  {
    id: "licenses",
    title: "Licenses",
    items: [
      {
        q: "How do I activate a license?",
        a: "Copy the license key from Dashboard → Licenses and paste it into the product you're activating.",
      },
      {
        q: "Can I transfer a license?",
        a: "Standard licenses are non-transferable. Contact support if you need an exception.",
      },
    ],
  },
  {
    id: "support",
    title: "Support",
    items: [
      {
        q: "How can I contact support?",
        a: "Open a ticket from Dashboard → Tickets, or message us on WhatsApp and Telegram.",
      },
      {
        q: "What are your support hours?",
        a: "Mon–Fri, 9:00–18:00 (WIB). Priority members get 24/7 response.",
      },
    ],
  },
  {
    id: "refund",
    title: "Refund policy",
    items: [
      {
        q: "Do you offer refunds?",
        a: "Digital goods aren't refundable once delivered. Services are covered by our satisfaction policy — see the product page for details.",
      },
    ],
  },
  {
    id: "general",
    title: "General",
    items: [
      {
        q: "Where is Lumakara based?",
        a: "We're a distributed team headquartered in Indonesia, serving customers worldwide.",
      },
      { q: "Do you have an affiliate program?", a: "Yes — visit the Affiliate page to apply." },
    ],
  },
];

export type Announcement = {
  id: string;
  title: string;
  date: string;
  type: "release" | "notice" | "event" | "promotion";
  summary: string;
};

export const announcements: Announcement[] = [
  {
    id: "a01",
    title: "New dashboard live",
    date: "2026-06-30",
    type: "release",
    summary: "Refreshed customer dashboard with orders, licenses, and analytics in one place.",
  },
  {
    id: "a02",
    title: "Scheduled maintenance",
    date: "2026-06-22",
    type: "notice",
    summary:
      "We'll perform infrastructure upgrades on Sunday from 02:00–04:00 WIB. Expect brief downtime.",
  },
  {
    id: "a03",
    title: "Community launch",
    date: "2026-06-10",
    type: "event",
    summary: "Our new community space opens next month. Sign up to get early access.",
  },
  {
    id: "a04",
    title: "Flash sale weekend",
    date: "2026-06-04",
    type: "promotion",
    summary: "Up to 60% off premium templates for 48 hours only.",
  },
];

export type ReleaseNote = {
  version: string;
  date: string;
  highlights: string[];
  changes: { kind: "new" | "improved" | "fixed"; text: string }[];
};

export const releaseNotes: ReleaseNote[] = [
  {
    version: "2026.6",
    date: "2026-06-30",
    highlights: ["New dashboard experience", "Membership tiers refreshed", "Faster search results"],
    changes: [
      { kind: "new", text: "Analytics module with spending & category breakdown" },
      { kind: "new", text: "License activation tracker" },
      { kind: "improved", text: "Product filters redesigned for smoother scrolling" },
      { kind: "fixed", text: "Occasional flash of unstyled content on first visit" },
    ],
  },
  {
    version: "2026.5",
    date: "2026-05-28",
    highlights: ["Cart save-for-later", "QRIS instant verification", "New author profiles"],
    changes: [
      { kind: "new", text: "Save for later from cart" },
      { kind: "improved", text: "QRIS verification is now near-instant" },
      { kind: "fixed", text: "Coupon codes retaining case sensitivity" },
    ],
  },
  {
    version: "2026.4",
    date: "2026-04-20",
    highlights: ["Blog launch", "New service categories", "Improved product search"],
    changes: [
      { kind: "new", text: "Lumakara Blog with editorial content" },
      { kind: "new", text: "Web dev and automation service categories" },
      { kind: "improved", text: "Search ranking now weighs recency more strongly" },
    ],
  },
];

export type SystemComponent = {
  name: string;
  status: "operational" | "degraded" | "outage";
  description: string;
};

export const systemStatus: SystemComponent[] = [
  {
    name: "Marketplace",
    status: "operational",
    description: "Product listings, search, and product pages",
  },
  {
    name: "Checkout & Payments",
    status: "operational",
    description: "Cart, checkout, and payment processing",
  },
  {
    name: "Downloads & Licenses",
    status: "operational",
    description: "File downloads and license activation",
  },
  {
    name: "Customer Dashboard",
    status: "operational",
    description: "Orders, licenses, analytics, and tickets",
  },
  { name: "Support Center", status: "operational", description: "Ticketing, WhatsApp, Telegram" },
];

export type Promotion = {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  cta: string;
  expires: string;
  hue: [string, string];
};

export const promotions: Promotion[] = [
  {
    id: "pr1",
    title: "First order 50% off",
    eyebrow: "New members",
    description: "Welcome to Lumakara. Enjoy half off your very first purchase.",
    cta: "Claim voucher",
    expires: "2026-12-31",
    hue: ["#235347", "#8EB69B"],
  },
  {
    id: "pr2",
    title: "Flash sale — 48h only",
    eyebrow: "Limited",
    description: "Up to 60% off handpicked premium templates.",
    cta: "Shop the sale",
    expires: "2026-07-06",
    hue: ["#0B2B26", "#235347"],
  },
  {
    id: "pr3",
    title: "Membership double points",
    eyebrow: "Members",
    description: "Earn 2x reward points on every purchase this month.",
    cta: "Learn more",
    expires: "2026-07-31",
    hue: ["#163832", "#0B2B26"],
  },
];

export type Milestone = { year: string; title: string; text: string };
export const milestones: Milestone[] = [
  {
    year: "2023",
    title: "Lumakara begins",
    text: "Founded as a small studio building thoughtful digital tools.",
  },
  {
    year: "2024",
    title: "First 10k customers",
    text: "Reached 10,000 makers using our templates worldwide.",
  },
  {
    year: "2025",
    title: "Services launch",
    text: "Expanded into custom development, design, and automation services.",
  },
  {
    year: "2026",
    title: "Premium marketplace",
    text: "Relaunched as a full digital marketplace with a curated seller network.",
  },
];

export function articleUrl(slug: string) {
  return `/blog/${slug}`;
}

export function readingProgressForHeadings(content: ArticleBlock[]) {
  return content
    .filter(
      (b): b is Extract<ArticleBlock, { type: "h2" | "h3" }> => b.type === "h2" || b.type === "h3",
    )
    .map((b) => ({ id: b.id, text: b.text, level: b.type === "h2" ? 2 : 3 }));
}
