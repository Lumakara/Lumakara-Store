import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, ShoppingBag, Trash2, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmptyState } from "@/components/empty-state";
import { ProductCard } from "@/components/product-card";
import { addToCart, toggleWishlist, useWishlist } from "@/lib/cart-store";
import { allProducts, formatRupiah } from "@/lib/home-data";

export const Route = createFileRoute("/dashboard/wishlist")({
  component: WishlistPage,
});

function WishlistPage() {
  const wishlist = useWishlist();
  const items = allProducts.filter((p) => wishlist.has(p.id));
  // Fallback: show some featured items as wishlist for demo experience
  const demo = items.length === 0 ? allProducts.slice(0, 4) : items;

  return (
    <div className="space-y-5">
      <Breadcrumbs items={[{ label: "Dashboard", to: "/dashboard" }, { label: "Wishlist" }]} />
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Wishlist</h1>
          <p className="text-sm text-muted-foreground">Products you've saved for later.</p>
        </div>
        <Button asChild variant="outline">
          <Link to="/products">Browse more</Link>
        </Button>
      </header>

      {items.length === 0 ? (
        <>
          <EmptyState
            icon={Heart}
            title="Your wishlist is empty"
            description="Tap the heart icon on any product to save it here."
            action={
              <Button asChild>
                <Link to="/products">Browse products</Link>
              </Button>
            }
          />
          <div>
            <h3 className="mb-3 text-sm font-semibold">You might like</h3>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {demo.map((p) => (
                <ProductCard key={p.id} product={p} compact />
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
          {items.map((p) => (
            <Card key={p.id} className="overflow-hidden p-4">
              <div className="mb-3 flex h-32 items-center justify-center rounded-lg bg-gradient-to-br from-brand-100 to-brand-300 dark:from-brand-800 dark:to-brand-900">
                <Heart className="h-8 w-8 text-brand-700/40 dark:text-brand-100/40" />
              </div>
              <p className="line-clamp-2 text-sm font-medium">{p.title}</p>
              <p className="text-xs text-muted-foreground">{p.category}</p>
              <p className="mt-1 text-sm font-bold">{formatRupiah(p.price)}</p>
              <div className="mt-3 flex gap-2">
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={() => {
                    addToCart(p);
                    toast.success("Moved to cart", { description: p.title });
                  }}
                >
                  <ShoppingBag className="h-3.5 w-3.5" /> Move to cart
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    toggleWishlist(p.id);
                    toast("Removed from wishlist", {
                      action: {
                        label: (
                          <span className="inline-flex items-center gap-1">
                            <Undo2 className="h-3 w-3" /> Undo
                          </span>
                        ) as unknown as string,
                        onClick: () => toggleWishlist(p.id),
                      },
                    });
                  }}
                  aria-label="Remove"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
