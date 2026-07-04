import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Star,
  Heart,
  ShoppingBag,
  Zap,
  BadgeCheck,
  ImageIcon,
  Check,
  Share2,
  Copy,
  Scale,
  MessageCircle,
  Flag,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Shield,
  Truck,
  RefreshCcw,
  Clock,
  HeartHandshake,
  ThumbsUp,
  ChevronDown,
  Search,
  X,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";
import { AppFooter } from "@/components/sections/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductCard } from "@/components/product-card";
import { ProductQuickPreview } from "@/components/product-quick-preview";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCountdown, pad } from "@/hooks/use-countdown";
import { allProducts, formatRupiah, type Product } from "@/lib/home-data";
import { addToCart, toggleWishlist, useWishlist } from "@/lib/cart-store";
import { pushRecentlyViewed, useRecentlyViewed } from "@/lib/history-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = allProducts.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  component: ProductDetailPage,
  errorComponent: ({ error, reset }) => (
    <ErrorState message={error.message} reset={reset} />
  ),
  notFoundComponent: () => <NotFoundState />,
  head: ({ loaderData, params }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.title} — Lumakara Store` },
          {
            name: "description",
            content:
              loaderData.product.description ??
              `${loaderData.product.title} — premium digital product with instant delivery.`,
          },
          { property: "og:title", content: `${loaderData.product.title} — Lumakara Store` },
          {
            property: "og:description",
            content: loaderData.product.description ?? "Premium digital product",
          },
          { property: "og:type", content: "product" },
          { property: "og:url", content: `/product/${params.id}` },
        ]
      : [{ title: "Product — Lumakara Store" }, { name: "robots", content: "noindex" }],
    links: loaderData
      ? [{ rel: "canonical", href: `/product/${params.id}` }]
      : [],
    scripts: loaderData
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              name: loaderData.product.title,
              description: loaderData.product.description,
              category: loaderData.product.category,
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: loaderData.product.rating,
                reviewCount: loaderData.product.reviews,
              },
              offers: {
                "@type": "Offer",
                priceCurrency: "IDR",
                price: loaderData.product.price,
                availability:
                  loaderData.product.stockLeft === 0
                    ? "https://schema.org/OutOfStock"
                    : "https://schema.org/InStock",
              },
            }),
          },
        ]
      : [],
  }),
});

function ErrorState({ message, reset }: { message: string; reset: () => void }) {
  const router = useRouter();
  return (
    <div className="flex min-h-dvh items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h2 className="text-lg font-semibold">Couldn't load this product</h2>
        <p className="mt-1 text-sm text-muted-foreground">{message}</p>
        <Button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="press mt-6 rounded-full"
        >
          <RefreshCcw className="h-4 w-4" /> Try again
        </Button>
      </div>
    </div>
  );
}

function NotFoundState() {
  return (
    <div className="flex min-h-dvh items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h2 className="text-xl font-semibold">Product not found</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Browse the full catalog to discover more.
        </p>
        <Link
          to="/products"
          className="press mt-6 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
        >
          Browse products
        </Link>
      </div>
    </div>
  );
}

// ============ Static demo data for detail page ============

type Variant = {
  name: string;
  priceMultiplier: number;
  features: string[];
  badge?: string;
};

const variants: Variant[] = [
  {
    name: "Basic",
    priceMultiplier: 1,
    features: ["Personal license", "1 device", "6 months of updates", "Community support"],
  },
  {
    name: "Standard",
    priceMultiplier: 1.6,
    badge: "Popular",
    features: [
      "Personal license",
      "3 devices",
      "12 months of updates",
      "Priority email support",
      "Source files included",
    ],
  },
  {
    name: "Pro",
    priceMultiplier: 2.4,
    features: [
      "Team license (up to 5)",
      "Unlimited devices",
      "Lifetime updates",
      "Priority Slack support",
      "White-label rights",
      "Commercial use",
    ],
  },
  {
    name: "Lifetime",
    priceMultiplier: 3.2,
    features: [
      "Extended team license",
      "Unlimited devices",
      "Lifetime updates",
      "Dedicated onboarding",
      "White-label rights",
      "Full commercial use",
    ],
  },
];

const specs: { label: string; value: string }[] = [
  { label: "Version", value: "3.2.1" },
  { label: "Platform", value: "Web · macOS · Windows" },
  { label: "File size", value: "128 MB" },
  { label: "Compatibility", value: "Modern browsers, Node 18+" },
  { label: "Language", value: "TypeScript · React" },
  { label: "Framework", value: "Next.js, Tailwind" },
  { label: "Updates", value: "Monthly release cycle" },
  { label: "License", value: "Personal & Commercial" },
  { label: "Install", value: "Download · Guide included" },
  { label: "Docs", value: "Included · Online" },
];

const changelog: { version: string; date: string; notes: string[] }[] = [
  {
    version: "3.2.1",
    date: "2026-06-14",
    notes: [
      "Added dark mode refinements for high-contrast",
      "New OKLCH color tokens",
      "Fixed rare hydration warning on Safari",
    ],
  },
  {
    version: "3.2.0",
    date: "2026-05-02",
    notes: ["Introduced 12 new components", "Refined typography scale", "Improved bundle size by 14%"],
  },
  {
    version: "3.1.0",
    date: "2026-03-18",
    notes: ["Motion presets overhaul", "New chart primitives", "A11y audit fixes"],
  },
  {
    version: "3.0.0",
    date: "2026-01-05",
    notes: ["Major rewrite for v3", "New design tokens", "Breaking API changes documented"],
  },
];

const faqs: { q: string; a: string }[] = [
  {
    q: "How do I access the product after purchase?",
    a: "Access is instant — a download link is emailed and available in your dashboard immediately after payment confirmation.",
  },
  {
    q: "Do I get lifetime updates?",
    a: "Standard and Pro include 12 months of updates. Lifetime license unlocks all future versions forever.",
  },
  {
    q: "Can I use this in client projects?",
    a: "Yes. Pro and Lifetime include commercial and white-label rights across unlimited client projects.",
  },
  {
    q: "What's your refund policy?",
    a: "Full refund within 14 days if the product doesn't fit your needs — no questions asked.",
  },
  {
    q: "Do you offer support?",
    a: "All tiers include support. Pro and Lifetime include priority Slack access with response within 24h on business days.",
  },
];

const demoReviews = [
  {
    id: "r1",
    name: "Aditya Pratama",
    rating: 5,
    verified: true,
    date: "2026-06-20",
    text: "Feels like unboxing an Apple product. The details, the typography, the components — everything is thoughtful. Shipped our MVP in 5 days.",
    helpful: 42,
  },
  {
    id: "r2",
    name: "Siti Rahayu",
    rating: 5,
    verified: true,
    date: "2026-06-11",
    text: "The design system is my daily driver now. Dark mode is stunning, and updates are frequent and meaningful.",
    helpful: 28,
  },
  {
    id: "r3",
    name: "Bagas W.",
    rating: 4,
    verified: true,
    date: "2026-05-30",
    text: "Great value. Would love more mobile-first patterns, but what's here is excellent.",
    helpful: 15,
  },
  {
    id: "r4",
    name: "Nadia K.",
    rating: 5,
    verified: false,
    date: "2026-05-18",
    text: "Documentation is superb. Setup took minutes.",
    helpful: 9,
  },
  {
    id: "r5",
    name: "Rizki H.",
    rating: 5,
    verified: true,
    date: "2026-05-02",
    text: "Best purchase this year. Clean handoff, thorough docs, zero surprises.",
    helpful: 22,
  },
  {
    id: "r6",
    name: "Prita M.",
    rating: 3,
    verified: true,
    date: "2026-04-14",
    text: "Solid, but I hit a compatibility snag on older Safari. Support resolved it within a day.",
    helpful: 4,
  },
];

const demoQA = [
  {
    id: "q1",
    q: "Does this work with a Vite + React 18 setup?",
    a: "Yes — tokens are framework agnostic. Components ship as compiled TypeScript.",
    asked: "2026-05-20",
    answered: true,
  },
  {
    id: "q2",
    q: "Is there a Sketch export?",
    a: "Not officially — Figma is the source of truth. You can copy tokens via CSS.",
    asked: "2026-04-10",
    answered: true,
  },
];

// =====================================================

function ProductDetailPage() {
  const { product } = Route.useLoaderData();
  const router = useRouter();
  const wishlist = useWishlist();
  const isWished = wishlist.has(product.id);
  const recentlyViewedIds = useRecentlyViewed();

  const [variant, setVariant] = useState<Variant>(variants[1]);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [tab, setTab] = useState<"description" | "specs" | "changelog" | "reviews" | "faq">(
    "description",
  );
  const [shareOpen, setShareOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [preview, setPreview] = useState<Product | null>(null);
  const [reviewFilter, setReviewFilter] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [reviewSort, setReviewSort] = useState<"recent" | "helpful" | "high" | "low">("recent");
  const [helpfulSet, setHelpfulSet] = useState<Set<string>>(new Set());
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [reviewsLoaded, setReviewsLoaded] = useState(false);
  const [flyingHeart, setFlyingHeart] = useState(false);

  const cartBtnRef = useRef<HTMLButtonElement | null>(null);
  const buyImgRef = useRef<HTMLDivElement | null>(null);
  const [flyKey, setFlyKey] = useState(0);
  const [flyOrigin, setFlyOrigin] = useState<{ x: number; y: number } | null>(null);

  // Register recently viewed and simulate lazy reviews load
  useEffect(() => {
    pushRecentlyViewed(product.id);
    const id = window.setTimeout(() => setReviewsLoaded(true), 400);
    return () => window.clearTimeout(id);
  }, [product.id]);

  // Countdown for promo
  const countdown = useCountdown(
    product.tag === "flash"
      ? new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString()
      : undefined,
  );

  const currentPrice = Math.round(product.price * variant.priceMultiplier);
  const currentOriginal = product.originalPrice
    ? Math.round(product.originalPrice * variant.priceMultiplier)
    : undefined;
  const discount = currentOriginal
    ? Math.round(100 - (currentPrice / currentOriginal) * 100)
    : 0;
  const savings = currentOriginal ? currentOriginal - currentPrice : 0;
  const total = currentPrice * qty;

  const relatedByCategory = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  const similar = allProducts.filter((p) => p.id !== product.id).slice(0, 4);
  const alsoBought = [...allProducts]
    .filter((p) => p.id !== product.id)
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 4);
  const recentlyViewed = recentlyViewedIds
    .map((id) => allProducts.find((p) => p.id === id))
    .filter((p): p is Product => !!p && p.id !== product.id)
    .slice(0, 4);
  const moreFromSeller = allProducts
    .filter((p) => p.id !== product.id && p.verified)
    .slice(0, 4);

  const ratingBreakdown = useMemo(() => {
    const buckets = [0, 0, 0, 0, 0];
    demoReviews.forEach((r) => {
      buckets[r.rating - 1]++;
    });
    const total = demoReviews.length || 1;
    return buckets
      .map((count, i) => ({ stars: i + 1, count, pct: Math.round((count / total) * 100) }))
      .reverse();
  }, []);

  const filteredReviews = useMemo(() => {
    let list = demoReviews.filter((r) => (reviewFilter ? r.rating === reviewFilter : true));
    switch (reviewSort) {
      case "helpful":
        list = [...list].sort((a, b) => b.helpful - a.helpful);
        break;
      case "high":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case "low":
        list = [...list].sort((a, b) => a.rating - b.rating);
        break;
      default:
        list = [...list].sort((a, b) => b.date.localeCompare(a.date));
    }
    return list;
  }, [reviewFilter, reviewSort]);

  const displayedReviews = showAllReviews ? filteredReviews : filteredReviews.slice(0, 4);

  const triggerBuy = (e?: React.MouseEvent) => {
    addToCart(product, { variant: variant.name.toLowerCase(), qty });
    if (e) {
      setFlyOrigin({ x: e.clientX, y: e.clientY });
      setFlyKey((k) => k + 1);
    }
    toast.success("Added to cart", {
      description: `${product.title} · ${variant.name} × ${qty}`,
    });
  };

  const onBuyNow = () => {
    addToCart(product, { variant: variant.name.toLowerCase(), qty });
    toast.success("Redirecting to checkout…", {
      description: `${product.title} · ${variant.name}`,
    });
    router.navigate({ to: "/checkout" });
  };


  const onWishlist = () => {
    toggleWishlist(product.id);
    if (!isWished) {
      setFlyingHeart(true);
      window.setTimeout(() => setFlyingHeart(false), 500);
      toast.success("Saved to wishlist", { description: product.title });
    }
  };

  const onShare = async (channel: string) => {
    const url =
      typeof window !== "undefined" ? window.location.href : `/product/${product.id}`;
    if (channel === "copy") {
      try {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied");
      } catch {
        toast.error("Couldn't copy link");
      }
      return;
    }
    toast.success(`Sharing to ${channel}…`);
  };

  const onReport = () => {
    toast.info("Report submitted", { description: "Thanks — our team will review." });
  };

  const onHelpful = (id: string) => {
    setHelpfulSet((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const secure = [
    { icon: Zap, label: "Instant delivery" },
    { icon: Shield, label: "Secure payment" },
    { icon: BadgeCheck, label: "Verified product" },
    { icon: RefreshCcw, label: "Regular updates" },
    { icon: MessageCircle, label: "Responsive support" },
    { icon: HeartHandshake, label: "Satisfaction guarantee" },
  ];

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <AppHeader />

      {/* Sticky breadcrumb */}
      <div className="sticky top-14 z-20 border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container-app py-2">
          <Breadcrumbs
            items={[
              { label: "Products", to: "/products" },
              { label: product.category },
              { label: product.title },
            ]}
          />
        </div>
      </div>

      <main className="container-app pt-6 pb-40 md:pb-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px]">
          {/* LEFT — Gallery + content */}
          <div className="min-w-0">
            <Reveal>
              <ProductGallery
                product={product}
                active={activeImg}
                onActive={setActiveImg}
                zoomed={zoomed}
                onZoom={setZoomed}
                onOpen={() => setGalleryOpen(true)}
                imgRef={buyImgRef}
              />
            </Reveal>

            {/* Title block (mobile-visible; desktop shows in sticky panel too) */}
            <Reveal delay={80}>
              <div className="mt-6">
                <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
                  <span>{product.category}</span>
                  {product.verified && (
                    <span className="inline-flex items-center gap-1 text-primary">
                      <BadgeCheck className="h-3 w-3" /> Verified
                    </span>
                  )}
                  <span aria-hidden>·</span>
                  <span>ID {product.id.toUpperCase()}</span>
                  <span aria-hidden>·</span>
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {product.stockLeft === 0 ? "Out of stock" : "Available"}
                  </span>
                </div>
                <h1 className="mt-2 text-balance text-2xl font-semibold tracking-tighter sm:text-3xl md:text-4xl">
                  {product.title}
                </h1>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-4 w-4 fill-warning text-warning" />
                    <span className="font-semibold text-foreground">
                      {product.rating.toFixed(1)}
                    </span>
                    <span>({product.reviews.toLocaleString()} reviews)</span>
                  </span>
                  <span>·</span>
                  <span>{product.sold.toLocaleString()} sold</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Heart className="h-3.5 w-3.5" /> 1.2k saved
                  </span>
                  <span>·</span>
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    96% recommend
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <span>
                    Updated{" "}
                    <span className="font-medium text-foreground">
                      {product.createdAt ?? "2026-05-01"}
                    </span>
                  </span>
                  <span aria-hidden>·</span>
                  <span>
                    By{" "}
                    <Link
                      to="/products"
                      className="font-medium text-primary hover:underline story-link"
                    >
                      Lumakara Studio
                    </Link>
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Included features quick strip */}
            <Reveal delay={120}>
              <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl border border-border bg-card/60 p-3 sm:grid-cols-3 sm:p-4">
                {secure.slice(0, 6).map((s) => (
                  <div key={s.label} className="flex items-center gap-2 text-xs sm:text-sm">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-primary/10 text-primary">
                      <s.icon className="h-4 w-4" />
                    </span>
                    <span className="font-medium">{s.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Tabbed content */}
            <Reveal delay={160}>
              <section className="mt-10">
                <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
                  <TabsList className="sticky top-[calc(56px+2.5rem)] z-10 flex h-auto w-full flex-wrap justify-start gap-1 rounded-full bg-muted/60 p-1 backdrop-blur">
                    {(
                      [
                        ["description", "Description"],
                        ["specs", "Specifications"],
                        ["changelog", "Changelog"],
                        ["reviews", "Reviews"],
                        ["faq", "FAQ"],
                      ] as const
                    ).map(([k, l]) => (
                      <TabsTrigger
                        key={k}
                        value={k}
                        className="press rounded-full px-4 py-1.5 text-xs font-semibold data-[state=active]:bg-background data-[state=active]:shadow-sm sm:text-sm"
                      >
                        {l}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {/* Description */}
                  <TabsContent value="description" className="mt-6">
                    <div className="prose prose-sm max-w-none dark:prose-invert">
                      <h3 className="text-base font-semibold">Overview</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {product.description ??
                          "A meticulously crafted digital product for makers who care about the details."}{" "}
                        Built with a premium design system, thoughtful defaults, and a strong emphasis
                        on typography, spacing, and motion. Ready for production the moment you
                        download it.
                      </p>

                      <h3 className="mt-6 text-base font-semibold">What's inside</h3>
                      <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
                        {[
                          "200+ production-grade components",
                          "Dark & light OKLCH color tokens",
                          "Motion presets tuned for 60 FPS",
                          "Comprehensive documentation with examples",
                          "Figma source with variables and modes",
                        ].map((line) => (
                          <li key={line} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>

                      <h3 className="mt-6 text-base font-semibold">Requirements</h3>
                      <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                        <li>Node.js 18+ (for the code kit)</li>
                        <li>Modern browser (Chrome, Safari, Firefox, Edge)</li>
                        <li>Figma account for design assets</li>
                        <li>Basic familiarity with Tailwind CSS</li>
                      </ul>

                      <div className="mt-6 rounded-2xl border border-border bg-muted/40 p-4">
                        <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                          Quick install
                        </div>
                        <pre className="mt-2 overflow-x-auto rounded-lg bg-background p-3 text-xs">
                          <code>{`npx lumakara init\ncd my-app\nnpm run dev`}</code>
                        </pre>
                      </div>
                    </div>
                  </TabsContent>

                  {/* Specifications */}
                  <TabsContent value="specs" className="mt-6">
                    <div className="overflow-hidden rounded-2xl border border-border">
                      <table className="w-full text-sm">
                        <tbody>
                          {specs.map((row, i) => (
                            <tr
                              key={row.label}
                              className={cn(
                                "border-b border-border/60 last:border-0",
                                i % 2 === 0 ? "bg-card" : "bg-muted/30",
                              )}
                            >
                              <td className="w-1/3 px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                {row.label}
                              </td>
                              <td className="px-4 py-3 font-medium">{row.value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </TabsContent>

                  {/* Changelog */}
                  <TabsContent value="changelog" className="mt-6">
                    <Accordion type="single" collapsible defaultValue={changelog[0].version}>
                      {changelog.map((c) => (
                        <AccordionItem
                          key={c.version}
                          value={c.version}
                          className="border-b border-border last:border-0"
                        >
                          <AccordionTrigger className="text-left">
                            <div className="flex flex-1 flex-wrap items-center gap-2">
                              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                                v{c.version}
                              </span>
                              <span className="text-sm font-semibold">{c.date}</span>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <ul className="space-y-1.5 text-sm text-muted-foreground">
                              {c.notes.map((n) => (
                                <li key={n} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                  <span>{n}</span>
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </TabsContent>

                  {/* Reviews */}
                  <TabsContent value="reviews" className="mt-6">
                    {!reviewsLoaded ? (
                      <div className="space-y-4">
                        {[0, 1, 2].map((i) => (
                          <div key={i} className="rounded-2xl border border-border p-4">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="mt-2 h-3 w-20" />
                            <Skeleton className="mt-4 h-3 w-full" />
                            <Skeleton className="mt-2 h-3 w-3/4" />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="grid gap-6 md:grid-cols-[240px_minmax(0,1fr)]">
                        {/* Rating breakdown */}
                        <div className="rounded-2xl border border-border bg-card p-4">
                          <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-semibold tracking-tighter">
                              {product.rating.toFixed(1)}
                            </span>
                            <span className="text-xs text-muted-foreground">/ 5.0</span>
                          </div>
                          <div className="mt-1 flex">
                            {[1, 2, 3, 4, 5].map((n) => (
                              <Star
                                key={n}
                                className={cn(
                                  "h-4 w-4",
                                  n <= Math.round(product.rating)
                                    ? "fill-warning text-warning"
                                    : "text-muted-foreground/30",
                                )}
                              />
                            ))}
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground">
                            {product.reviews.toLocaleString()} reviews
                          </div>
                          <div className="mt-4 space-y-1.5">
                            {ratingBreakdown.map((b) => (
                              <button
                                key={b.stars}
                                onClick={() =>
                                  setReviewFilter(
                                    reviewFilter === b.stars
                                      ? 0
                                      : (b.stars as 1 | 2 | 3 | 4 | 5),
                                  )
                                }
                                className={cn(
                                  "flex w-full items-center gap-2 rounded-md px-1 py-0.5 text-xs transition-colors hover:bg-secondary",
                                  reviewFilter === b.stars && "bg-secondary font-semibold",
                                )}
                              >
                                <span className="w-4 text-left">{b.stars}</span>
                                <Star className="h-3 w-3 fill-warning text-warning" />
                                <Progress value={b.pct} className="h-1.5 flex-1" />
                                <span className="w-8 text-right text-muted-foreground">
                                  {b.count}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Reviews list */}
                        <div>
                          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                            <div className="text-sm text-muted-foreground">
                              Showing {displayedReviews.length} of {filteredReviews.length}
                              {reviewFilter > 0 && (
                                <button
                                  onClick={() => setReviewFilter(0)}
                                  className="ml-2 inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium"
                                >
                                  {reviewFilter}★ <X className="h-3 w-3" />
                                </button>
                              )}
                            </div>
                            <select
                              value={reviewSort}
                              onChange={(e) => setReviewSort(e.target.value as typeof reviewSort)}
                              className="h-8 rounded-full border border-input bg-background px-3 text-xs outline-none focus:ring-2 focus:ring-ring/30"
                            >
                              <option value="recent">Most recent</option>
                              <option value="helpful">Most helpful</option>
                              <option value="high">Highest rating</option>
                              <option value="low">Lowest rating</option>
                            </select>
                          </div>

                          {displayedReviews.length === 0 ? (
                            <EmptyState
                              title="No reviews match your filter"
                              hint="Clear filters to see all reviews."
                            />
                          ) : (
                            <div className="space-y-3">
                              {displayedReviews.map((r, i) => (
                                <Reveal key={r.id} delay={i * 40}>
                                  <article className="rounded-2xl border border-border bg-card p-4 lift">
                                    <header className="flex items-start justify-between gap-2">
                                      <div>
                                        <div className="flex items-center gap-2">
                                          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-brand-100 to-brand-400/60 text-xs font-semibold text-brand-800 dark:from-brand-800 dark:to-brand-900 dark:text-brand-100">
                                            {r.name[0]}
                                          </span>
                                          <div>
                                            <div className="flex items-center gap-1.5 text-sm font-semibold">
                                              {r.name}
                                              {r.verified && (
                                                <span
                                                  className="inline-flex items-center gap-0.5 text-[10px] font-medium text-primary"
                                                  title="Verified purchase"
                                                >
                                                  <BadgeCheck className="h-3 w-3" />
                                                  Verified
                                                </span>
                                              )}
                                            </div>
                                            <div className="text-[11px] text-muted-foreground">
                                              {r.date}
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="flex">
                                        {[1, 2, 3, 4, 5].map((n) => (
                                          <Star
                                            key={n}
                                            className={cn(
                                              "h-3.5 w-3.5",
                                              n <= r.rating
                                                ? "fill-warning text-warning"
                                                : "text-muted-foreground/30",
                                            )}
                                          />
                                        ))}
                                      </div>
                                    </header>
                                    <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                                      {r.text}
                                    </p>
                                    <div className="mt-3 flex items-center gap-2">
                                      <button
                                        onClick={() => onHelpful(r.id)}
                                        className={cn(
                                          "press inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                                          helpfulSet.has(r.id)
                                            ? "border-primary bg-primary/10 text-primary"
                                            : "border-border hover:border-primary/40",
                                        )}
                                      >
                                        <ThumbsUp className="h-3 w-3" />
                                        Helpful ({r.helpful + (helpfulSet.has(r.id) ? 1 : 0)})
                                      </button>
                                      <button
                                        onClick={onReport}
                                        className="press inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs text-muted-foreground hover:text-foreground"
                                      >
                                        <Flag className="h-3 w-3" /> Report
                                      </button>
                                    </div>
                                  </article>
                                </Reveal>
                              ))}
                            </div>
                          )}

                          {!showAllReviews && filteredReviews.length > 4 && (
                            <div className="mt-4 flex justify-center">
                              <Button
                                variant="outline"
                                onClick={() => setShowAllReviews(true)}
                                className="press rounded-full"
                              >
                                <Loader2 className="h-4 w-4" /> Load more reviews
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </TabsContent>

                  {/* FAQ */}
                  <TabsContent value="faq" className="mt-6">
                    {faqs.length === 0 ? (
                      <EmptyState title="No questions yet" hint="Ask the seller anything." />
                    ) : (
                      <Accordion type="single" collapsible defaultValue={faqs[0].q}>
                        {faqs.map((f) => (
                          <AccordionItem
                            key={f.q}
                            value={f.q}
                            className="border-b border-border last:border-0"
                          >
                            <AccordionTrigger className="text-left text-sm font-semibold">
                              {f.q}
                            </AccordionTrigger>
                            <AccordionContent className="text-sm text-muted-foreground">
                              {f.a}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    )}
                  </TabsContent>
                </Tabs>
              </section>
            </Reveal>

            {/* Q&A */}
            <Reveal delay={80}>
              <section className="mt-14">
                <div className="mb-4 flex items-end justify-between">
                  <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
                    Questions & Answers
                  </h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSupportOpen(true)}
                    className="press rounded-full"
                  >
                    Ask a question
                  </Button>
                </div>
                {demoQA.length === 0 ? (
                  <EmptyState title="No questions yet" hint="Be the first to ask." />
                ) : (
                  <div className="space-y-3">
                    {demoQA.map((qa) => (
                      <div key={qa.id} className="rounded-2xl border border-border bg-card p-4">
                        <div className="text-sm font-semibold">Q. {qa.q}</div>
                        <div className="mt-1 text-xs text-muted-foreground">Asked {qa.asked}</div>
                        <div className="mt-3 rounded-xl bg-muted/40 p-3 text-sm">
                          <span className="font-semibold text-primary">A. </span>
                          {qa.a}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </Reveal>

            {/* Related products */}
            <RecoRow
              title="Related products"
              products={relatedByCategory}
              empty="No related products yet"
              onPreview={setPreview}
            />
            <RecoRow
              title="Similar products"
              products={similar}
              empty="No similar products yet"
              onPreview={setPreview}
            />
            <RecoRow
              title="Customers also bought"
              products={alsoBought}
              empty="No recommendations yet"
              onPreview={setPreview}
            />
            {recentlyViewed.length > 0 && (
              <RecoRow
                title="Recently viewed"
                products={recentlyViewed}
                empty=""
                onPreview={setPreview}
              />
            )}
            <RecoRow
              title="More from Lumakara Studio"
              products={moreFromSeller}
              empty="No other products from this seller yet"
              onPreview={setPreview}
            />
          </div>

          {/* RIGHT — Sticky purchase panel (desktop) */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <PurchasePanel
                product={product}
                variant={variant}
                onVariant={setVariant}
                qty={qty}
                onQty={setQty}
                currentPrice={currentPrice}
                currentOriginal={currentOriginal}
                discount={discount}
                savings={savings}
                total={total}
                countdown={countdown}
                isWished={isWished}
                onWishlist={onWishlist}
                onBuy={triggerBuy}
                onBuyNow={onBuyNow}
                onShare={() => setShareOpen(true)}
                onSupport={() => setSupportOpen(true)}
                onReport={onReport}
                cartBtnRef={cartBtnRef}
              />
              <div className="mt-4 grid grid-cols-2 gap-2">
                {secure.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-xs"
                  >
                    <s.icon className="h-3.5 w-3.5 text-primary" />
                    <span className="font-medium">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Mobile purchase bar */}
      <div className="fixed inset-x-0 bottom-16 z-30 border-t border-border bg-background/95 p-3 shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.15)] backdrop-blur md:hidden">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          <div className="min-w-0">
            <div className="truncate text-muted-foreground">{variant.name} · Qty {qty}</div>
            <div className="text-base font-bold">
              {formatRupiah(total)}{" "}
              {savings > 0 && (
                <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  Save {formatRupiah(savings)}
                </span>
              )}
            </div>
          </div>
          <button
            onClick={onWishlist}
            aria-label="Wishlist"
            className="press grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border"
          >
            <Heart
              className={cn(
                "h-4 w-4 transition-transform",
                isWished ? "fill-destructive text-destructive" : "",
                flyingHeart && "scale-150",
              )}
            />
          </button>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={(e) => triggerBuy(e)}
            className="press h-11 flex-1 rounded-full"
          >
            <ShoppingBag className="h-4 w-4" /> Add to cart
          </Button>
          <Button onClick={onBuyNow} className="press h-11 flex-1 rounded-full">
            <Zap className="h-4 w-4" /> Buy now
          </Button>
        </div>
      </div>

      {/* Floating support */}
      <button
        onClick={() => setSupportOpen(true)}
        aria-label="Contact support"
        className="press fixed bottom-40 right-4 z-30 grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg hover:scale-105 md:bottom-6"
        style={{ transitionTimingFunction: "var(--ease-spring)" }}
      >
        <MessageCircle className="h-5 w-5" />
      </button>

      {/* Fly-to-cart animation */}
      {flyOrigin && (
        <FlyToCart key={flyKey} origin={flyOrigin} target={cartBtnRef.current} />
      )}

      <AppFooter />
      <div className="h-40 md:hidden" aria-hidden />
      <BottomNav />

      <ProductQuickPreview product={preview} onOpenChange={(v) => !v && setPreview(null)} />

      {/* Share dialog */}
      <Dialog open={shareOpen} onOpenChange={setShareOpen}>
        <DialogContent className="sm:max-w-md sm:rounded-3xl">
          <DialogHeader>
            <DialogTitle>Share this product</DialogTitle>
            <DialogDescription>Send to friends or copy the link.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-3 gap-2">
            {[
              { key: "whatsapp", label: "WhatsApp" },
              { key: "telegram", label: "Telegram" },
              { key: "facebook", label: "Facebook" },
              { key: "x", label: "X" },
              { key: "email", label: "Email" },
              { key: "copy", label: "Copy link" },
            ].map((c) => (
              <button
                key={c.key}
                onClick={() => onShare(c.key)}
                className="press flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 lift"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary">
                  {c.key === "copy" ? (
                    <Copy className="h-4 w-4" />
                  ) : (
                    <Share2 className="h-4 w-4" />
                  )}
                </span>
                <span className="text-xs font-medium">{c.label}</span>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Contact support: sheet on mobile, dialog on desktop via same Dialog */}
      <Sheet open={supportOpen} onOpenChange={setSupportOpen}>
        <SheetContent side="bottom" className="rounded-t-3xl">
          <SheetHeader className="mb-3">
            <SheetTitle>Contact seller</SheetTitle>
          </SheetHeader>
          <p className="text-sm text-muted-foreground">
            Send a message to Lumakara Studio. Typically replies within 2 hours.
          </p>
          <textarea
            rows={4}
            placeholder="Type your question…"
            className="mt-4 w-full rounded-2xl border border-input bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-ring/30"
          />
          <div className="mt-4 flex justify-end gap-2">
            <Button variant="outline" onClick={() => setSupportOpen(false)} className="press rounded-full">
              Cancel
            </Button>
            <Button
              onClick={() => {
                toast.success("Message sent", { description: "Lumakara Studio will reply soon." });
                setSupportOpen(false);
              }}
              className="press rounded-full"
            >
              Send
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Fullscreen gallery */}
      <Dialog open={galleryOpen} onOpenChange={setGalleryOpen}>
        <DialogContent className="max-w-5xl border-0 bg-background/95 p-0 sm:rounded-3xl">
          <DialogHeader className="sr-only">
            <DialogTitle>Product image {activeImg + 1}</DialogTitle>
          </DialogHeader>
          <div className="relative aspect-[4/3] w-full">
            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-brand-100 to-brand-400/60 dark:from-brand-800 dark:to-brand-900">
              <ImageIcon className="h-24 w-24 text-brand-700/40 dark:text-brand-100/30" strokeWidth={1.2} />
            </div>
            <button
              onClick={() => setActiveImg((i) => (i - 1 + 5) % 5)}
              aria-label="Previous"
              className="press absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-background/80 backdrop-blur"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setActiveImg((i) => (i + 1) % 5)}
              aria-label="Next"
              className="press absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-background/80 backdrop-blur"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// =============== Gallery ===============
function ProductGallery({
  product,
  active,
  onActive,
  zoomed,
  onZoom,
  onOpen,
  imgRef,
}: {
  product: Product;
  active: number;
  onActive: (i: number) => void;
  zoomed: boolean;
  onZoom: (v: boolean) => void;
  onOpen: () => void;
  imgRef: React.RefObject<HTMLDivElement | null>;
}) {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onActive((active - 1 + 5) % 5);
      if (e.key === "ArrowRight") onActive((active + 1) % 5);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, onActive]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(dx) > 50) {
      if (dx < 0) onActive((active + 1) % 5);
      else onActive((active - 1 + 5) % 5);
    }
    touchStart.current = null;
  };

  return (
    <div className="grid gap-3 sm:grid-cols-[80px_minmax(0,1fr)]">
      {/* Thumbnails */}
      <div className="order-2 flex gap-2 sm:order-1 sm:flex-col">
        {[0, 1, 2, 3, 4].map((i) => (
          <button
            key={i}
            onClick={() => onActive(i)}
            aria-label={`Image ${i + 1}`}
            className={cn(
              "aspect-square h-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all sm:h-auto sm:w-full",
              active === i ? "border-primary" : "border-transparent opacity-70 hover:opacity-100",
            )}
          >
            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-brand-100 to-brand-400/60 dark:from-brand-800 dark:to-brand-900">
              <ImageIcon className="h-4 w-4 text-brand-700/40 dark:text-brand-100/30" />
            </div>
          </button>
        ))}
      </div>

      {/* Main image */}
      <div className="order-1 sm:order-2">
        <div
          ref={imgRef}
          className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-brand-100 to-brand-400/50 dark:from-brand-800 dark:to-brand-900"
          onMouseMove={onMove}
          onMouseEnter={() => onZoom(true)}
          onMouseLeave={() => onZoom(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onDoubleClick={onOpen}
        >
          <div
            className="absolute inset-0 grid place-items-center text-brand-700/40 transition-transform duration-500 dark:text-brand-100/30"
            style={{
              transitionTimingFunction: "var(--ease-apple)",
              transform: zoomed ? `scale(1.6) translate(${(50 - pos.x) * 0.1}%, ${(50 - pos.y) * 0.1}%)` : "scale(1)",
              transformOrigin: `${pos.x}% ${pos.y}%`,
            }}
          >
            <ImageIcon className="h-24 w-24" strokeWidth={1.2} />
          </div>

          {product.tag && (
            <span className="absolute left-4 top-4 rounded-full bg-destructive px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-destructive-foreground shadow-sm animate-[scale-in_0.3s_var(--ease-spring)]">
              {product.tag}
            </span>
          )}

          <button
            onClick={onOpen}
            className="press absolute right-4 top-4 hidden rounded-full bg-background/80 px-3 py-1.5 text-xs font-medium backdrop-blur transition-opacity group-hover:opacity-100 sm:block"
          >
            View fullscreen
          </button>

          <button
            onClick={() => onActive((active - 1 + 5) % 5)}
            aria-label="Previous"
            className="press absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-background/80 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => onActive((active + 1) % 5)}
            aria-label="Next"
            className="press absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-background/80 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <button
                key={i}
                onClick={() => onActive(i)}
                aria-label={`Go to image ${i + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  active === i ? "w-6 bg-primary" : "w-1.5 bg-foreground/30",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// =============== Purchase Panel ===============
function PurchasePanel({
  product,
  variant,
  onVariant,
  qty,
  onQty,
  currentPrice,
  currentOriginal,
  discount,
  savings,
  total,
  countdown,
  isWished,
  onWishlist,
  onBuy,
  onBuyNow,
  onShare,
  onSupport,
  onReport,
  cartBtnRef,
}: {
  product: Product;
  variant: Variant;
  onVariant: (v: Variant) => void;
  qty: number;
  onQty: (n: number) => void;
  currentPrice: number;
  currentOriginal?: number;
  discount: number;
  savings: number;
  total: number;
  countdown: ReturnType<typeof useCountdown>;
  isWished: boolean;
  onWishlist: () => void;
  onBuy: (e: React.MouseEvent) => void;
  onBuyNow: () => void;
  onShare: () => void;
  onSupport: () => void;
  onReport: () => void;
  cartBtnRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const stockLeft = product.stockLeft ?? 42;
  const stockTotal = product.stockTotal ?? 100;
  const stockPct = Math.round((stockLeft / stockTotal) * 100);

  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold tracking-tighter">
          {formatRupiah(currentPrice)}
        </span>
        {currentOriginal && (
          <span className="text-sm text-muted-foreground line-through">
            {formatRupiah(currentOriginal)}
          </span>
        )}
        {discount > 0 && (
          <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-bold text-destructive">
            -{discount}%
          </span>
        )}
      </div>
      {savings > 0 && (
        <div className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          You save {formatRupiah(savings)}
        </div>
      )}

      {countdown && !countdown.done && (
        <div className="mt-3 rounded-xl border border-destructive/30 bg-destructive/5 p-3">
          <div className="text-[10px] font-bold uppercase tracking-widest text-destructive">
            Flash promotion ends in
          </div>
          <div className="mt-1 flex items-center gap-1 font-mono text-sm font-semibold text-destructive">
            <span>{pad(countdown.hours)}</span>:<span>{pad(countdown.minutes)}</span>:
            <span>{pad(countdown.seconds)}</span>
          </div>
        </div>
      )}

      {/* Variant */}
      <div className="mt-5">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          License
        </div>
        <div className="flex flex-wrap gap-2">
          {variants.map((v) => (
            <button
              key={v.name}
              onClick={() => onVariant(v)}
              className={cn(
                "press relative inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all",
                variant.name === v.name
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-background hover:border-primary/40",
              )}
            >
              {variant.name === v.name && <Check className="h-3.5 w-3.5" />}
              {v.name}
              {v.badge && (
                <span className="ml-1 rounded-full bg-warning/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-warning">
                  {v.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="mt-4 rounded-2xl border border-border bg-muted/40 p-3">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Included with {variant.name}
        </div>
        <ul className="mt-2 space-y-1.5">
          {variant.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-xs">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Stock */}
      {product.stockLeft !== undefined && (
        <div className="mt-4">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Availability</span>
            <span className="font-semibold text-destructive">Only {stockLeft} left</span>
          </div>
          <div className="relative h-2 overflow-hidden rounded-full bg-secondary">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-destructive to-warning transition-[width] duration-500"
              style={{
                width: `${100 - stockPct}%`,
                transitionTimingFunction: "var(--ease-apple)",
              }}
            />
          </div>
        </div>
      )}

      {/* Quantity */}
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Quantity
        </span>
        <div className="inline-flex items-center rounded-full border border-input">
          <button
            onClick={() => onQty(Math.max(1, qty - 1))}
            aria-label="Decrease"
            className="press grid h-9 w-9 place-items-center rounded-l-full hover:bg-secondary"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[2ch] px-2 text-center text-sm font-semibold tabular-nums">
            {qty}
          </span>
          <button
            onClick={() => onQty(Math.min(99, qty + 1))}
            aria-label="Increase"
            className="press grid h-9 w-9 place-items-center rounded-r-full hover:bg-secondary"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Total */}
      <div className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Total
        </span>
        <span className="text-2xl font-bold tracking-tighter">{formatRupiah(total)}</span>
      </div>

      {/* CTAs */}
      <div className="mt-4 flex flex-col gap-2">
        <Button onClick={onBuyNow} className="press h-11 w-full rounded-full">
          <Zap className="h-4 w-4" /> Buy now
        </Button>
        <Button
          ref={cartBtnRef}
          variant="outline"
          onClick={onBuy}
          className="press h-11 w-full rounded-full"
        >
          <ShoppingBag className="h-4 w-4" /> Add to cart
        </Button>
        <div className="grid grid-cols-4 gap-2">
          <button
            onClick={onWishlist}
            aria-label="Wishlist"
            className={cn(
              "press grid h-10 place-items-center rounded-full border border-border transition-colors",
              isWished && "border-destructive/40 bg-destructive/5 text-destructive",
            )}
          >
            <Heart className={cn("h-4 w-4", isWished && "fill-destructive")} />
          </button>
          <button
            onClick={onShare}
            aria-label="Share"
            className="press grid h-10 place-items-center rounded-full border border-border"
          >
            <Share2 className="h-4 w-4" />
          </button>
          <button
            aria-label="Compare"
            onClick={() => toast.info("Added to compare", { description: product.title })}
            className="press grid h-10 place-items-center rounded-full border border-border"
          >
            <Scale className="h-4 w-4" />
          </button>
          <button
            onClick={onSupport}
            aria-label="Contact seller"
            className="press grid h-10 place-items-center rounded-full border border-border"
          >
            <MessageCircle className="h-4 w-4" />
          </button>
        </div>
        <button
          onClick={onReport}
          className="press mt-1 inline-flex items-center justify-center gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <Flag className="h-3 w-3" /> Report this product
        </button>
      </div>
    </div>
  );
}

// =============== Fly to cart ===============
function FlyToCart({
  origin,
  target,
}: {
  origin: { x: number; y: number };
  target: HTMLElement | null;
}) {
  const [style, setStyle] = useState<React.CSSProperties>({
    position: "fixed",
    left: origin.x - 12,
    top: origin.y - 12,
    zIndex: 60,
    pointerEvents: "none",
  });

  useEffect(() => {
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const tx = rect.left + rect.width / 2 - 12;
    const ty = rect.top + rect.height / 2 - 12;
    requestAnimationFrame(() => {
      setStyle((s) => ({
        ...s,
        left: tx,
        top: ty,
        transform: "scale(0.2)",
        opacity: 0,
        transition: "all 600ms var(--ease-apple)",
      }));
    });
    const id = window.setTimeout(() => {
      setStyle((s) => ({ ...s, display: "none" }));
    }, 700);
    return () => window.clearTimeout(id);
  }, [target]);

  return (
    <div style={style}>
      <span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg">
        <ShoppingBag className="h-3 w-3" />
      </span>
    </div>
  );
}

// =============== Reco row ===============
function RecoRow({
  title,
  products,
  empty,
  onPreview,
}: {
  title: string;
  products: Product[];
  empty: string;
  onPreview: (p: Product) => void;
}) {
  return (
    <section className="mt-14">
      <div className="mb-4 flex items-end justify-between">
        <h2 className="text-lg font-semibold tracking-tight sm:text-xl">{title}</h2>
        <Link
          to="/products"
          className="hidden text-sm font-medium text-primary hover:underline sm:inline"
        >
          View more
        </Link>
      </div>
      {products.length === 0 ? (
        <EmptyState title={empty || "Nothing here yet"} hint="Check back soon." />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 40}>
              <ProductCard product={p} onQuickPreview={onPreview} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}

// =============== Empty state ===============
function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/50 py-10 text-center">
      <div className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
        <Search className="h-5 w-5" />
      </div>
      <p className="text-sm font-medium">{title}</p>
      {hint && <p className="mt-1 max-w-xs text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
