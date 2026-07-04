import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Star, Heart, Eye, ShoppingBag, Zap, ImageIcon, BadgeCheck, Scale } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { addToCart, toggleWishlist, useWishlist } from "@/lib/cart-store";
import { pushRecentlyViewed } from "@/lib/history-store";
import { formatRupiah, type Product } from "@/lib/home-data";

const tagStyles = {
  new: "bg-primary text-primary-foreground",
  hot: "bg-accent text-accent-foreground",
  flash: "bg-destructive text-destructive-foreground",
  best: "bg-brand-800 text-brand-100 dark:bg-brand-100 dark:text-brand-800",
} as const;

const tagLabel = {
  new: "NEW",
  hot: "HOT",
  flash: "FLASH",
  best: "BEST",
} as const;

export function ProductCard({
  product,
  rank,
  compact,
  variant = "grid",
  onQuickPreview,
  onCompare,
}: {
  product: Product;
  rank?: number;
  compact?: boolean;
  variant?: "grid" | "list";
  onQuickPreview?: (p: Product) => void;
  onCompare?: (p: Product) => void;
}) {
  const [heartAnim, setHeartAnim] = useState(false);
  const wishlist = useWishlist();
  const isWished = wishlist.has(product.id);
  const discount = product.originalPrice
    ? Math.round(100 - (product.price / product.originalPrice) * 100)
    : 0;

  const onWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
    if (!isWished) {
      setHeartAnim(true);
      window.setTimeout(() => setHeartAnim(false), 500);
      toast.success("Added to wishlist", { description: product.title });
    }
  };

  const onCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    pushRecentlyViewed(product.id);
    toast.success("Added to cart", { description: product.title });
  };

  const onPreview = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    pushRecentlyViewed(product.id);
    onQuickPreview?.(product);
  };

  const onCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onCompare?.(product);
    toast.info("Added to compare", { description: product.title });
  };

  // ---------- LIST VARIANT ----------
  if (variant === "list") {
    return (
      <article className="group flex gap-4 rounded-2xl border border-border bg-card p-3 lift sm:p-4">
        <div className="relative aspect-square h-28 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-brand-100 to-brand-400/40 sm:h-40 dark:from-brand-800 dark:to-brand-900">
          <div
            className="absolute inset-0 grid place-items-center text-brand-700/40 transition-transform duration-500 group-hover:scale-105 dark:text-brand-100/30"
            style={{ transitionTimingFunction: "var(--ease-apple)" }}
          >
            <ImageIcon className="h-8 w-8" strokeWidth={1.5} />
          </div>
          {product.tag && (
            <span
              className={cn(
                "absolute left-2 top-2 rounded-full px-2 py-0.5 text-[9px] font-bold tracking-wide shadow-sm",
                tagStyles[product.tag],
              )}
            >
              {tagLabel[product.tag]}
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                <span>{product.category}</span>
                {product.verified && (
                  <BadgeCheck className="h-3 w-3 text-primary" aria-label="Verified" />
                )}
              </div>
              <Link
                to="/product/$id"
                params={{ id: product.id }}
                className="mt-0.5 line-clamp-1 text-sm font-semibold hover:text-primary sm:text-base"
              >
                <h3>{product.title}</h3>
              </Link>
              {product.description && (
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground sm:text-sm">
                  {product.description}
                </p>
              )}
            </div>
            <button
              onClick={onWishlist}
              aria-label={isWished ? "Remove from wishlist" : "Add to wishlist"}
              className="press grid h-9 w-9 shrink-0 place-items-center rounded-full hover:bg-secondary"
            >
              <Heart
                className={cn(
                  "h-4 w-4 transition-all",
                  isWished ? "fill-destructive text-destructive" : "text-foreground",
                  heartAnim && "scale-150",
                )}
                style={{
                  transitionTimingFunction: "var(--ease-spring)",
                  transitionDuration: "400ms",
                }}
              />
            </button>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-warning text-warning" />
              <span className="font-semibold text-foreground">{product.rating.toFixed(1)}</span>
              <span>({product.reviews.toLocaleString()})</span>
            </span>
            <span>·</span>
            <span>{product.sold.toLocaleString()} sold</span>
            {product.stockLeft !== undefined && (
              <>
                <span>·</span>
                <span className="font-medium text-destructive">{product.stockLeft} left</span>
              </>
            )}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
            <div className="flex items-baseline gap-2">
              <span className="text-base font-bold sm:text-lg">{formatRupiah(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xs text-muted-foreground line-through">
                    {formatRupiah(product.originalPrice)}
                  </span>
                  {discount > 0 && (
                    <span className="rounded-full bg-destructive/10 px-1.5 py-0.5 text-[10px] font-bold text-destructive">
                      -{discount}%
                    </span>
                  )}
                </>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              {onQuickPreview && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={onPreview}
                  className="press h-9 rounded-full"
                >
                  <Eye className="h-4 w-4" />
                  <span className="hidden md:inline">Preview</span>
                </Button>
              )}
              <Button
                size="sm"
                variant="outline"
                onClick={onCart}
                className="press h-9 rounded-full"
              >
                <ShoppingBag className="h-4 w-4" />
                <span className="hidden sm:inline">Cart</span>
              </Button>
              <Button size="sm" onClick={onCart} className="press h-9 rounded-full">
                <Zap className="h-4 w-4" /> Buy
              </Button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  // ---------- GRID VARIANT (default) ----------
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card lift",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand-100 to-brand-400/40 dark:from-brand-800 dark:to-brand-900">
        <div
          className="absolute inset-0 grid place-items-center text-brand-700/40 transition-transform duration-500 group-hover:scale-110 dark:text-brand-100/30"
          style={{ transitionTimingFunction: "var(--ease-apple)" }}
        >
          <ImageIcon className="h-10 w-10" strokeWidth={1.5} />
        </div>

        {product.tag && (
          <span
            className={cn(
              "absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide shadow-sm animate-[scale-in_0.3s_var(--ease-spring)]",
              tagStyles[product.tag],
            )}
          >
            {tagLabel[product.tag]}
          </span>
        )}

        {rank !== undefined && (
          <span className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-background/90 text-sm font-bold text-primary shadow-sm backdrop-blur">
            #{rank}
          </span>
        )}

        {discount > 0 && !product.tag && (
          <span className="absolute right-3 top-3 rounded-full bg-destructive px-2.5 py-1 text-[10px] font-bold text-destructive-foreground shadow-sm">
            -{discount}%
          </span>
        )}

        <button
          onClick={onWishlist}
          aria-label={isWished ? "Remove from wishlist" : "Add to wishlist"}
          className={cn(
            "absolute right-3 grid h-9 w-9 place-items-center rounded-full bg-background/90 shadow-sm backdrop-blur transition-all",
            discount > 0 && !product.tag ? "top-14" : "top-3",
            "hover:scale-110 active:scale-95",
          )}
          style={{ transitionTimingFunction: "var(--ease-spring)" }}
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-all",
              isWished ? "fill-destructive text-destructive" : "text-foreground",
              heartAnim && "scale-150",
            )}
            style={{ transitionTimingFunction: "var(--ease-spring)", transitionDuration: "400ms" }}
          />
        </button>

        {/* Hover actions */}
        <div
          className="absolute inset-x-3 bottom-3 hidden translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:flex sm:gap-1.5"
          style={{ transitionTimingFunction: "var(--ease-apple)" }}
        >
          {onQuickPreview && (
            <Button
              size="sm"
              variant="secondary"
              onClick={onPreview}
              className="press flex-1 rounded-full backdrop-blur"
            >
              <Eye className="h-4 w-4" /> Preview
            </Button>
          )}
          {onCompare && (
            <Button
              size="icon"
              variant="secondary"
              onClick={onCompareClick}
              aria-label="Compare"
              className="press h-9 w-9 rounded-full backdrop-blur"
            >
              <Scale className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
          <span>{product.category}</span>
          {product.verified && (
            <BadgeCheck className="h-3 w-3 text-primary" aria-label="Verified" />
          )}
        </div>
        <Link
          to="/product/$id"
          params={{ id: product.id }}
          className={cn(
            "mt-1 line-clamp-2 font-semibold outline-none hover:text-primary focus-visible:text-primary",
            compact ? "text-sm" : "text-sm sm:text-[15px]",
          )}
        >
          <h3>{product.title}</h3>
        </Link>

        <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-warning text-warning" />
          <span className="font-semibold text-foreground">{product.rating.toFixed(1)}</span>
          <span>({product.reviews.toLocaleString()})</span>
          <span aria-hidden>·</span>
          <span>{product.sold.toLocaleString()} sold</span>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-base font-bold text-foreground sm:text-lg">
            {formatRupiah(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-muted-foreground line-through">
              {formatRupiah(product.originalPrice)}
            </span>
          )}
        </div>

        {product.stockLeft !== undefined && product.stockTotal !== undefined && (
          <div className="mt-2">
            <div className="relative h-1.5 overflow-hidden rounded-full bg-secondary">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-destructive to-warning"
                style={{ width: `${100 - (product.stockLeft / product.stockTotal) * 100}%` }}
              />
            </div>
            <div className="mt-1 text-[10px] font-medium text-destructive">
              Only {product.stockLeft} left!
            </div>
          </div>
        )}

        <div className="mt-auto flex items-center gap-1.5 pt-3">
          <Button
            size="sm"
            variant="outline"
            onClick={onCart}
            className="press h-9 flex-1 rounded-full px-2"
            aria-label="Add to cart"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
          </Button>
          <Button size="sm" onClick={onCart} className="press h-9 flex-1 rounded-full">
            <Zap className="h-4 w-4" />
            <span>Buy</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
