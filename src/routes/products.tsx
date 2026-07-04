import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
  ChevronDown,
  Loader2,
  Flame,
  Sparkles,
  Trophy,
  Zap,
  Package,
  ArrowRight,
} from "lucide-react";

import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";
import { AppFooter } from "@/components/sections/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ProductCard } from "@/components/product-card";
import { ProductQuickPreview } from "@/components/product-quick-preview";
import { ProductFilters, defaultFilters, type Filters } from "@/components/product-filters";
import { Skeleton } from "@/components/ui/skeleton";
import { Reveal } from "@/components/reveal";
import {
  allProducts,
  sortOptions,
  popularKeywords,
  trendingSearches,
  formatRupiah,
  type Product,
  type SortKey,
} from "@/lib/home-data";
import {
  pushRecentSearch,
  useRecentSearches,
  clearRecentSearches,
  useRecentlyViewed,
} from "@/lib/history-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products")({
  component: ProductsPage,
  head: () => ({
    meta: [
      { title: "All products — Lumakara Store" },
      {
        name: "description",
        content:
          "Browse curated digital products — templates, UI kits, AI tools, and more. Filter, sort, and discover.",
      },
      { property: "og:title", content: "All products — Lumakara Store" },
      {
        property: "og:description",
        content: "Curated digital products with instant delivery.",
      },
    ],
  }),
});

const PAGE_SIZE = 8;

const shortcuts = [
  {
    key: "flash",
    label: "Flash Sale",
    icon: Flame,
    tone: "bg-destructive text-destructive-foreground",
  },
  { key: "best", label: "Best Sellers", icon: Trophy, tone: "bg-accent text-accent-foreground" },
  { key: "new", label: "New Arrivals", icon: Sparkles, tone: "bg-primary text-primary-foreground" },
  {
    key: "featured",
    label: "Featured",
    icon: Zap,
    tone: "bg-brand-800 text-brand-100 dark:bg-brand-100 dark:text-brand-800",
  },
] as const;

function fuzzyMatch(text: string, q: string): boolean {
  if (!q) return true;
  const needle = q.toLowerCase().trim();
  const haystack = text.toLowerCase();
  if (haystack.includes(needle)) return true;
  // Simple subsequence match for typo tolerance
  let i = 0;
  for (const ch of haystack) {
    if (ch === needle[i]) i++;
    if (i === needle.length) return true;
  }
  return false;
}

function ProductsPage() {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [q, setQ] = useState("");
  const [inputFocused, setInputFocused] = useState(false);
  const [sort, setSort] = useState<SortKey>("recommended");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [loadingMore, setLoadingMore] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [preview, setPreview] = useState<Product | null>(null);
  const recentSearches = useRecentSearches();
  const recentlyViewedIds = useRecentlyViewed();

  const filtered = useMemo(() => {
    let list = allProducts.filter((p) => {
      if (q && !fuzzyMatch(p.title + " " + p.category + " " + (p.description ?? ""), q))
        return false;
      if (filters.categories.length && !filters.categories.includes(p.category)) return false;
      if (p.price < filters.priceRange[0] || p.price > filters.priceRange[1]) return false;
      if (filters.minRating && p.rating < filters.minRating) return false;
      const disc = p.originalPrice ? Math.round(100 - (p.price / p.originalPrice) * 100) : 0;
      if (filters.minDiscount && disc < filters.minDiscount) return false;
      if (filters.inStock && p.stockLeft === 0) return false;
      if (filters.newArrival && p.tag !== "new") return false;
      if (filters.bestSeller && p.tag !== "best") return false;
      if (filters.featured && !(p.tag === "hot" || p.tag === "best")) return false;
      if (filters.verifiedOnly && !p.verified) return false;
      return true;
    });

    switch (sort) {
      case "popular":
      case "best-selling":
        list = [...list].sort((a, b) => b.sold - a.sold);
        break;
      case "highest-rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case "lowest-price":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "highest-price":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list = [...list].sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
        break;
      case "oldest":
        list = [...list].sort((a, b) => (a.createdAt ?? "").localeCompare(b.createdAt ?? ""));
        break;
      case "highest-discount":
        list = [...list].sort((a, b) => {
          const da = a.originalPrice ? 1 - a.price / a.originalPrice : 0;
          const db = b.originalPrice ? 1 - b.price / b.originalPrice : 0;
          return db - da;
        });
        break;
      default:
        break;
    }
    return list;
  }, [q, filters, sort]);

  const shown = filtered.slice(0, visible);
  const recentlyViewed = recentlyViewedIds
    .map((id) => allProducts.find((p) => p.id === id))
    .filter(Boolean) as Product[];
  const similar = allProducts.slice(4, 8);

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [q, filters, sort]);

  // Infinite scroll trigger
  useEffect(() => {
    if (visible >= filtered.length) return;
    const onScroll = () => {
      if (loadingMore) return;
      const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 400;
      if (nearBottom) {
        setLoadingMore(true);
        window.setTimeout(() => {
          setVisible((v) => Math.min(v + PAGE_SIZE, filtered.length));
          setLoadingMore(false);
        }, 500);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [visible, filtered.length, loadingMore]);

  const submitSearch = () => {
    if (q.trim()) pushRecentSearch(q.trim());
    setInputFocused(false);
  };

  const activeChips: { label: string; onRemove: () => void }[] = [];
  filters.categories.forEach((c) =>
    activeChips.push({
      label: c,
      onRemove: () =>
        setFilters({ ...filters, categories: filters.categories.filter((x) => x !== c) }),
    }),
  );
  if (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000000) {
    activeChips.push({
      label: `${formatRupiah(filters.priceRange[0])} - ${formatRupiah(filters.priceRange[1])}`,
      onRemove: () => setFilters({ ...filters, priceRange: defaultFilters.priceRange }),
    });
  }
  if (filters.minRating > 0)
    activeChips.push({
      label: `Rating ${filters.minRating}+`,
      onRemove: () => setFilters({ ...filters, minRating: 0 }),
    });
  if (filters.minDiscount > 0)
    activeChips.push({
      label: `Disc ${filters.minDiscount}%+`,
      onRemove: () => setFilters({ ...filters, minDiscount: 0 }),
    });
  (["inStock", "newArrival", "bestSeller", "featured", "verifiedOnly"] as const).forEach((k) => {
    if (filters[k])
      activeChips.push({
        label: {
          inStock: "In stock",
          newArrival: "New arrival",
          bestSeller: "Best seller",
          featured: "Featured",
          verifiedOnly: "Verified",
        }[k],
        onRemove: () => setFilters({ ...filters, [k]: false }),
      });
  });

  const currentSort = sortOptions.find((s) => s.key === sort)!;

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <AppHeader />

      <main className="container-app pt-6 pb-16">
        <Breadcrumbs items={[{ label: "Products" }]} />

        {/* Page header */}
        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:flex-wrap sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tighter sm:text-3xl">All products</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                {filtered.length.toLocaleString()}
              </span>{" "}
              products · Curated digital goods with instant delivery.
            </p>
          </div>
        </div>

        {/* Search + controls */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onFocus={() => setInputFocused(true)}
              onBlur={() => window.setTimeout(() => setInputFocused(false), 150)}
              onKeyDown={(e) => e.key === "Enter" && submitSearch()}
              placeholder="Search products, categories, brands…"
              className="h-11 w-full rounded-full border border-input bg-muted/50 pl-10 pr-4 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-ring focus:bg-background focus:ring-2 focus:ring-ring/20"
            />

            {/* Search suggestions dropdown */}
            {inputFocused && (
              <div className="absolute left-0 right-0 top-full z-30 mt-2 origin-top overflow-hidden rounded-2xl border border-border bg-popover p-4 shadow-lg animate-[scale-in_0.2s_var(--ease-apple)]">
                {q ? (
                  <div className="space-y-2">
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                      Products matching &ldquo;{q}&rdquo;
                    </div>
                    {filtered.slice(0, 5).length ? (
                      filtered.slice(0, 5).map((p) => (
                        <button
                          key={p.id}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            setPreview(p);
                          }}
                          className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-secondary"
                        >
                          <div className="h-10 w-10 shrink-0 rounded-md bg-gradient-to-br from-brand-100 to-brand-400/40 dark:from-brand-800 dark:to-brand-900" />
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-medium">{p.title}</div>
                            <div className="truncate text-xs text-muted-foreground">
                              {p.category}
                            </div>
                          </div>
                          <span className="text-sm font-semibold text-primary">
                            {formatRupiah(p.price)}
                          </span>
                        </button>
                      ))
                    ) : (
                      <div className="py-6 text-center text-sm text-muted-foreground">
                        No matches — try a broader keyword.
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {recentSearches.length > 0 && (
                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                            Recent
                          </div>
                          <button
                            onMouseDown={(e) => {
                              e.preventDefault();
                              clearRecentSearches();
                            }}
                            className="text-[11px] font-medium text-primary hover:underline"
                          >
                            Clear
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {recentSearches.map((s) => (
                            <button
                              key={s}
                              onMouseDown={(e) => {
                                e.preventDefault();
                                setQ(s);
                              }}
                              className="press rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground hover:bg-primary hover:text-primary-foreground"
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    <div>
                      <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                        Trending
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {trendingSearches.map((s) => (
                          <button
                            key={s}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setQ(s);
                            }}
                            className="press rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs text-primary hover:bg-primary hover:text-primary-foreground"
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sort */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="press h-11 rounded-full">
                <span className="hidden sm:inline text-xs text-muted-foreground">Sort:</span>
                <span className="font-semibold">{currentSort.label}</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[200px]">
              {sortOptions.map((o) => (
                <DropdownMenuItem
                  key={o.key}
                  onSelect={() => setSort(o.key)}
                  className={cn(sort === o.key && "font-semibold text-primary")}
                >
                  {o.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* View mode */}
          <div className="inline-flex items-center rounded-full border border-input bg-background p-0.5">
            {(["grid", "list"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                aria-label={`${v} view`}
                className={cn(
                  "grid h-10 w-10 place-items-center rounded-full transition-all",
                  view === v
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
                style={{
                  transitionTimingFunction: "var(--ease-apple)",
                  transitionDuration: "200ms",
                }}
              >
                {v === "grid" ? <LayoutGrid className="h-4 w-4" /> : <List className="h-4 w-4" />}
              </button>
            ))}
          </div>

          {/* Filter drawer trigger — mobile & tablet */}
          <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="press relative h-11 rounded-full lg:hidden">
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filters</span>
                {activeChips.length > 0 && (
                  <span className="grid min-h-[18px] min-w-[18px] place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                    {activeChips.length}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
              <SheetHeader className="mb-4">
                <SheetTitle>Filter products</SheetTitle>
              </SheetHeader>
              <ProductFilters
                filters={filters}
                onChange={setFilters}
                onReset={() => setFilters(defaultFilters)}
              />
              <div className="mt-6">
                <Button className="press w-full rounded-full" onClick={() => setDrawerOpen(false)}>
                  Show {filtered.length} results
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Popular keyword chips */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
            Popular:
          </span>
          {popularKeywords.map((k) => (
            <button
              key={k}
              onClick={() => setQ(k)}
              className="press rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:bg-secondary hover:text-foreground"
            >
              {k}
            </button>
          ))}
        </div>

        {/* Category shortcuts */}
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {shortcuts.map((s) => (
            <button
              key={s.key}
              onClick={() =>
                setFilters({
                  ...defaultFilters,
                  newArrival: s.key === "new",
                  bestSeller: s.key === "best",
                  featured: s.key === "featured",
                  minDiscount: s.key === "flash" ? 40 : 0,
                })
              }
              className="press flex items-center gap-2 rounded-2xl border border-border bg-card p-3 text-left lift"
            >
              <div
                className={cn(
                  "grid h-9 w-9 shrink-0 place-items-center rounded-xl shadow-sm",
                  s.tone,
                )}
              >
                <s.icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold">{s.label}</div>
                <div className="truncate text-[11px] text-muted-foreground">Shortcut</div>
              </div>
            </button>
          ))}
        </div>

        {/* Main layout */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Sidebar filter — desktop */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-border bg-card p-5">
              <ProductFilters
                filters={filters}
                onChange={setFilters}
                onReset={() => setFilters(defaultFilters)}
              />
            </div>
          </aside>

          <div>
            {/* Active chips */}
            {activeChips.length > 0 && (
              <div className="mb-4 flex flex-wrap items-center gap-1.5">
                {activeChips.map((c, i) => (
                  <button
                    key={i}
                    onClick={c.onRemove}
                    className="press group inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:bg-destructive hover:text-destructive-foreground"
                  >
                    {c.label}
                    <X className="h-3 w-3 opacity-70 group-hover:opacity-100" />
                  </button>
                ))}
                <button
                  onClick={() => setFilters(defaultFilters)}
                  className="rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Grid / List */}
            {filtered.length === 0 ? (
              <EmptyState
                onReset={() => {
                  setFilters(defaultFilters);
                  setQ("");
                }}
              />
            ) : (
              <div
                className={cn(
                  view === "grid"
                    ? "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4"
                    : "flex flex-col gap-3",
                )}
              >
                {shown.map((p, i) => (
                  <Reveal key={p.id} delay={Math.min(i, 8) * 40}>
                    <ProductCard
                      product={p}
                      variant={view}
                      onQuickPreview={setPreview}
                      onCompare={() => {}}
                    />
                  </Reveal>
                ))}
              </div>
            )}

            {/* Skeleton loading more */}
            {loadingMore && (
              <div
                className={cn(
                  "mt-4",
                  view === "grid"
                    ? "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4"
                    : "flex flex-col gap-3",
                )}
              >
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="overflow-hidden rounded-2xl border border-border">
                    <div className="aspect-[4/3] shimmer" />
                    <div className="space-y-2 p-4">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-1/3" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination / load more */}
            {visible < filtered.length && !loadingMore && (
              <div className="mt-8 flex justify-center">
                <Button
                  variant="outline"
                  className="press h-11 rounded-full"
                  onClick={() => setVisible((v) => Math.min(v + PAGE_SIZE, filtered.length))}
                >
                  Load more
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            )}

            {visible >= filtered.length && filtered.length > PAGE_SIZE && (
              <div className="mt-8 text-center text-xs text-muted-foreground">
                You've reached the end · {filtered.length} products
              </div>
            )}
          </div>
        </div>

        {/* Recently viewed */}
        {recentlyViewed.length > 0 && (
          <section className="mt-14">
            <div className="mb-4 flex items-end justify-between">
              <h2 className="text-lg font-semibold tracking-tight sm:text-xl">Recently viewed</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {recentlyViewed.slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} compact onQuickPreview={setPreview} />
              ))}
            </div>
          </section>
        )}

        {/* Recommended */}
        <section className="mt-14">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <div className="text-xs font-medium uppercase tracking-widest text-primary/80">
                For you
              </div>
              <h2 className="mt-1 text-lg font-semibold tracking-tight sm:text-xl">
                Recommended picks
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden text-sm font-medium text-primary hover:underline sm:inline"
            >
              View all
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {similar.map((p) => (
              <ProductCard key={p.id} product={p} compact onQuickPreview={setPreview} />
            ))}
          </div>
        </section>
      </main>

      <AppFooter />
      <div className="h-20 md:hidden" aria-hidden />
      <BottomNav />

      <ProductQuickPreview product={preview} onOpenChange={(v) => !v && setPreview(null)} />
    </div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/50 py-16 text-center">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-800 dark:text-brand-100">
        <Package className="h-6 w-6" />
      </div>
      <h3 className="text-base font-semibold">No products match your filters</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        Try widening your search, removing a filter, or explore recommended picks below.
      </p>
      <Button className="press mt-5 rounded-full" onClick={onReset}>
        <Loader2 className="h-4 w-4" /> Reset filters
      </Button>
    </div>
  );
}
