import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, Sparkles, Package } from "lucide-react";

import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";
import { AppFooter } from "@/components/sections/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductCard } from "@/components/product-card";
import { ProductQuickPreview } from "@/components/product-quick-preview";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { allProducts, categoryDetails, type Product } from "@/lib/home-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const detail = categoryDetails[params.slug];
    if (!detail) throw notFound();
    return { detail };
  },
  component: CategoryPage,
  errorComponent: ({ error }) => (
    <div className="flex min-h-dvh items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h2 className="text-lg font-semibold">Couldn&apos;t load this category</h2>
        <p className="mt-1 text-sm text-muted-foreground">{error.message}</p>
      </div>
    </div>
  ),
  notFoundComponent: () => (
    <div className="flex min-h-dvh items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h2 className="text-xl font-semibold">Category not found</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Try one of the featured categories on the home page.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
        >
          Go home
        </Link>
      </div>
    </div>
  ),
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.detail.title} — Lumakara Store` },
          { name: "description", content: loaderData.detail.description },
          { property: "og:title", content: `${loaderData.detail.title} — Lumakara Store` },
          { property: "og:description", content: loaderData.detail.description },
        ]
      : [{ title: "Category — Lumakara Store" }, { name: "robots", content: "noindex" }],
  }),
});

// Map slug → category tokens matching product data
const slugToCategories: Record<string, string[]> = {
  templates: ["Template", "Docs"],
  "ai-tools": ["AI Tools"],
  "ui-kits": ["UI Kit", "Icons"],
  services: [],
};

function CategoryPage() {
  const { detail } = Route.useLoaderData();
  const [preview, setPreview] = useState<Product | null>(null);
  const [sub, setSub] = useState<string>("All");

  const matches = slugToCategories[detail.slug] ?? [];
  const products = useMemo(() => {
    if (detail.parentKind !== "product") return [];
    return allProducts.filter((p) => matches.includes(p.category));
  }, [detail.slug, matches]);

  const filtered = useMemo(() => {
    if (sub === "All") return products;
    return products.filter((p) =>
      p.title.toLowerCase().includes(sub.toLowerCase()) ||
      p.category.toLowerCase().includes(sub.toLowerCase()),
    );
  }, [products, sub]);

  const featured = products.slice(0, 4);
  const related = Object.values(categoryDetails).filter((c) => c.slug !== detail.slug);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <AppHeader />

      <main className="container-app pt-6 pb-16">
        <Breadcrumbs
          items={[
            { label: "Categories", to: "/products" },
            { label: detail.title },
          ]}
        />

        {/* Banner */}
        <section
          className="relative mt-4 overflow-hidden rounded-3xl p-8 sm:p-12"
          style={{
            background: `linear-gradient(135deg, ${detail.hue[0]}, ${detail.hue[1]})`,
          }}
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
          <div className="relative max-w-xl text-white">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-widest backdrop-blur">
              <Sparkles className="h-3 w-3" />
              Category
            </div>
            <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tighter sm:text-5xl">
              {detail.title}
            </h1>
            <p className="mt-3 max-w-md text-balance text-sm text-white/85 sm:text-base">
              {detail.description}
            </p>
            <div className="mt-4 text-xs font-medium uppercase tracking-widest text-white/75">
              {products.length} products
            </div>
          </div>
        </section>

        {/* Subcategory nav */}
        <div className="mt-6 flex flex-wrap gap-1.5">
          {["All", ...detail.subcategories].map((s) => (
            <button
              key={s}
              onClick={() => setSub(s)}
              className={cn(
                "press rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
                sub === s
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-primary/40",
              )}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Featured collection */}
        {featured.length > 0 && (
          <section className="mt-10">
            <div className="mb-4 flex items-end justify-between">
              <h2 className="text-lg font-semibold tracking-tight sm:text-xl">Featured collection</h2>
              <Link
                to="/products"
                className="hidden text-sm font-medium text-primary hover:underline sm:inline"
              >
                Explore all
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {featured.map((p, i) => (
                <Reveal key={p.id} delay={i * 60}>
                  <ProductCard product={p} onQuickPreview={setPreview} />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* All products in category */}
        <section className="mt-12">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
              All {detail.title.toLowerCase()}
            </h2>
            <span className="text-sm text-muted-foreground">
              {filtered.length} items
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/50 py-14 text-center">
              <div className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-800 dark:text-brand-100">
                <Package className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium">Nothing here yet</p>
              <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                Try another subcategory or explore the full catalog.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {filtered.map((p, i) => (
                <Reveal key={p.id} delay={Math.min(i, 8) * 40}>
                  <ProductCard product={p} onQuickPreview={setPreview} />
                </Reveal>
              ))}
            </div>
          )}
        </section>

        {/* Related categories */}
        <section className="mt-12">
          <h2 className="mb-4 text-lg font-semibold tracking-tight sm:text-xl">
            Related categories
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {related.map((c) => (
              <Link
                key={c.slug}
                to="/category/$slug"
                params={{ slug: c.slug }}
                className="press group relative overflow-hidden rounded-2xl border border-border bg-card p-5 lift"
              >
                <div
                  className="absolute inset-0 opacity-70"
                  style={{
                    background: `linear-gradient(135deg, ${c.hue[0]}22, ${c.hue[1]}22)`,
                  }}
                />
                <div className="relative">
                  <div className="text-xs font-medium uppercase tracking-widest text-primary/80">
                    Explore
                  </div>
                  <h3 className="mt-2 text-base font-semibold">{c.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                    {c.description}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-all group-hover:gap-2">
                    View <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Similar products */}
        <section className="mt-12">
          <h2 className="mb-4 text-lg font-semibold tracking-tight sm:text-xl">
            Similar products
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {allProducts.slice(-4).map((p) => (
              <ProductCard key={p.id} product={p} compact onQuickPreview={setPreview} />
            ))}
          </div>
        </section>

        <div className="mt-12 flex justify-center">
          <Button asChild className="press rounded-full">
            <Link to="/products">
              Browse all products <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </main>

      <AppFooter />
      <div className="h-20 md:hidden" aria-hidden />
      <BottomNav />

      <ProductQuickPreview product={preview} onOpenChange={(v) => !v && setPreview(null)} />
    </div>
  );
}
