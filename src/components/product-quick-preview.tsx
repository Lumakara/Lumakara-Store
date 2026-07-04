import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Star,
  Heart,
  ShoppingBag,
  Zap,
  BadgeCheck,
  ImageIcon,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { formatRupiah, type Product } from "@/lib/home-data";
import { addToCart, toggleWishlist, useWishlist } from "@/lib/cart-store";

const variants = ["Standard", "Plus", "Team"];

export function ProductQuickPreview({
  product,
  onOpenChange,
}: {
  product: Product | null;
  onOpenChange: (v: boolean) => void;
}) {
  const [active, setActive] = useState(0);
  const [variant, setVariant] = useState<string>("Standard");
  const wishlist = useWishlist();

  if (!product) return null;

  const isWished = wishlist.has(product.id);
  const discount = product.originalPrice
    ? Math.round(100 - (product.price / product.originalPrice) * 100)
    : 0;

  const buy = () => {
    addToCart(product, { variant: variant.toLowerCase() });
    toast.success("Added to cart", { description: `${product.title} · ${variant}` });
    onOpenChange(false);
  };

  return (
    <Dialog open={!!product} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl gap-0 overflow-hidden p-0 sm:rounded-3xl">
        <DialogHeader className="sr-only">
          <DialogTitle>{product.title}</DialogTitle>
        </DialogHeader>

        <div className="grid gap-0 md:grid-cols-[1.1fr_1fr]">
          {/* Gallery */}
          <div className="relative bg-gradient-to-br from-brand-100 to-brand-400/40 dark:from-brand-800 dark:to-brand-900">
            <div className="relative aspect-square">
              <div className="absolute inset-0 grid place-items-center text-brand-700/40 dark:text-brand-100/30">
                <ImageIcon className="h-14 w-14" strokeWidth={1.5} />
              </div>
              {product.tag === "flash" && (
                <span className="absolute left-4 top-4 rounded-full bg-destructive px-3 py-1 text-[10px] font-bold text-destructive-foreground">
                  FLASH SALE
                </span>
              )}
            </div>
            <div className="flex gap-2 border-t border-border/40 bg-background/30 p-3 backdrop-blur">
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Image ${i + 1}`}
                  className={cn(
                    "h-14 flex-1 overflow-hidden rounded-lg border-2 transition-all",
                    active === i ? "border-primary" : "border-transparent opacity-70",
                  )}
                >
                  <div className="h-full w-full bg-gradient-to-br from-brand-100 to-brand-400/60 dark:from-brand-800 dark:to-brand-900" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="flex max-h-[80vh] flex-col overflow-y-auto p-6 sm:p-7">
            <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
              <span>{product.category}</span>
              {product.verified && (
                <BadgeCheck className="h-3 w-3 text-primary" aria-label="Verified" />
              )}
            </div>
            <h2 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
              {product.title}
            </h2>

            <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="h-3.5 w-3.5 fill-warning text-warning" />
              <span className="font-semibold text-foreground">{product.rating.toFixed(1)}</span>
              <span>({product.reviews.toLocaleString()})</span>
              <span aria-hidden>·</span>
              <span>{product.sold.toLocaleString()} sold</span>
            </div>

            {product.description && (
              <p className="mt-3 text-sm text-muted-foreground">{product.description}</p>
            )}

            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-2xl font-bold text-gradient-brand">
                {formatRupiah(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-sm text-muted-foreground line-through">
                    {formatRupiah(product.originalPrice)}
                  </span>
                  {discount > 0 && (
                    <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-bold text-destructive">
                      -{discount}%
                    </span>
                  )}
                </>
              )}
            </div>

            <div className="mt-5">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                License
              </div>
              <div className="flex flex-wrap gap-2">
                {variants.map((v) => (
                  <button
                    key={v}
                    onClick={() => setVariant(v)}
                    className={cn(
                      "press inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all",
                      variant === v
                        ? "border-primary bg-primary text-primary-foreground shadow-sm"
                        : "border-border bg-background hover:border-primary/40",
                    )}
                  >
                    {variant === v && <Check className="h-3.5 w-3.5" />}
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
              <Button
                variant="outline"
                size="icon"
                aria-label={isWished ? "Remove from wishlist" : "Add to wishlist"}
                onClick={() => toggleWishlist(product.id)}
                className="press h-11 w-11 shrink-0 rounded-full"
              >
                <Heart
                  className={cn(
                    "h-4 w-4",
                    isWished ? "fill-destructive text-destructive" : "",
                  )}
                />
              </Button>
              <Button
                variant="outline"
                onClick={buy}
                className="press h-11 flex-1 rounded-full"
              >
                <ShoppingBag className="h-4 w-4" /> Add to cart
              </Button>
              <Button onClick={buy} className="press h-11 flex-1 rounded-full">
                <Zap className="h-4 w-4" /> Buy now
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
