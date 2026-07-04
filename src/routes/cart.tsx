import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Trash2,
  Heart,
  Bookmark,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Sparkles,
  BadgeCheck,
  ShieldCheck,
  ChevronRight,
  Copy,
  Package,
  Undo2,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CheckoutSteps } from "@/components/checkout-steps";
import { SupportFab } from "@/components/support-fab";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  useCart,
  updateQty,
  toggleSelected,
  selectAll,
  removeItem,
  restoreItem,
  saveForLater,
  moveToCart,
  applyVoucher,
  setPointsUsed,
  computeTotals,
  availableVouchers,
  type CartItem,
} from "@/lib/cart-store";
import { formatRupiah, featuredProducts, bestSellers } from "@/lib/home-data";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Lumakara Store" },
      {
        name: "description",
        content: "Review your selected digital products and services before checkout.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const cart = useCart();
  const navigate = useNavigate();
  const [voucherInput, setVoucherInput] = useState("");
  const activeItems = cart.items.filter((i) => !i.savedForLater);
  const savedItems = cart.items.filter((i) => i.savedForLater);
  const totals = useMemo(
    () => computeTotals(cart.items, cart.voucher, cart.pointsUsed),
    [cart.items, cart.voucher, cart.pointsUsed],
  );
  const allSelected = activeItems.length > 0 && activeItems.every((i) => i.selected);

  const onApplyCode = () => {
    const v = availableVouchers.find(
      (v) => v.code.toLowerCase() === voucherInput.trim().toLowerCase(),
    );
    if (!v) {
      toast.error("Voucher not found", { description: "Check the code and try again." });
      return;
    }
    if (totals.subtotal < (v.minSpend ?? 0)) {
      toast.error("Minimum spend not met", {
        description: `Requires ${formatRupiah(v.minSpend!)}`,
      });
      return;
    }
    applyVoucher(v);
    toast.success("Voucher applied", { description: v.label });
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background pb-40 sm:pb-8">
      <AppHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Cart" }]} />
        <div className="mt-4">
          <CheckoutSteps current="cart" />
        </div>

        {activeItems.length === 0 && savedItems.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
            {/* Left column */}
            <div className="space-y-6">
              {activeItems.length > 0 && (
                <Card className="overflow-hidden">
                  <div className="flex items-center justify-between border-b px-4 py-3">
                    <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
                      <Checkbox
                        checked={allSelected}
                        onCheckedChange={(v) => selectAll(!!v)}
                        aria-label="Select all"
                      />
                      Select all ({activeItems.length})
                    </label>
                    <button
                      onClick={() => {
                        activeItems.filter((i) => i.selected).forEach((i) => removeItem(i.key));
                        toast("Selected items removed");
                      }}
                      className="text-xs font-medium text-muted-foreground hover:text-destructive"
                    >
                      Remove selected
                    </button>
                  </div>
                  <ul className="divide-y">
                    {activeItems.map((item) => (
                      <CartRow key={item.key} item={item} />
                    ))}
                  </ul>
                </Card>
              )}

              {savedItems.length > 0 && (
                <Card className="overflow-hidden">
                  <div className="border-b px-4 py-3 text-sm font-semibold">
                    Saved for later ({savedItems.length})
                  </div>
                  <ul className="divide-y">
                    {savedItems.map((item) => (
                      <SavedRow key={item.key} item={item} />
                    ))}
                  </ul>
                </Card>
              )}

              {/* Vouchers */}
              <Card className="p-4">
                <div className="mb-3 flex items-center gap-2">
                  <Tag className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-semibold">Vouchers</h3>
                </div>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter voucher code"
                    value={voucherInput}
                    onChange={(e) => setVoucherInput(e.target.value)}
                    className="h-10"
                  />
                  <Button onClick={onApplyCode} className="h-10">
                    Apply
                  </Button>
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {availableVouchers.map((v) => {
                    const eligible = totals.subtotal >= (v.minSpend ?? 0);
                    const active = cart.voucher?.code === v.code;
                    return (
                      <button
                        key={v.code}
                        disabled={!eligible}
                        onClick={() => {
                          applyVoucher(active ? null : v);
                          toast[active ? "message" : "success"](
                            active ? "Voucher removed" : "Voucher applied",
                            {
                              description: v.label,
                            },
                          );
                        }}
                        className={cn(
                          "group relative overflow-hidden rounded-xl border p-3 text-left transition-all",
                          active && "border-primary bg-primary/5 ring-2 ring-primary/20",
                          !eligible && "opacity-50",
                          eligible && !active && "hover:border-primary/40 hover:bg-muted/40",
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold tracking-widest text-primary">
                            {v.code}
                          </span>
                          <span
                            role="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigator.clipboard.writeText(v.code);
                              toast.success("Code copied");
                            }}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground hover:bg-muted"
                          >
                            <Copy className="h-3 w-3" />
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-medium">{v.label}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Min. {formatRupiah(v.minSpend ?? 0)} · Exp {v.expiresAt}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </Card>

              {/* Reward points */}
              <Card className="p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-semibold">Reward Points</h3>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Balance:{" "}
                    <span className="font-semibold text-foreground">
                      {cart.pointsBalance.toLocaleString()}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <Slider
                    value={[cart.pointsUsed]}
                    max={Math.min(cart.pointsBalance, totals.subtotal)}
                    step={100}
                    onValueChange={(v) => setPointsUsed(v[0])}
                    className="flex-1"
                  />
                  <span className="w-28 text-right text-sm font-medium tabular-nums">
                    −{formatRupiah(cart.pointsUsed)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Remaining after order: {(cart.pointsBalance - cart.pointsUsed).toLocaleString()}{" "}
                  pts
                </p>
              </Card>

              {/* Recommended */}
              <section>
                <h3 className="mb-3 text-sm font-semibold">Recommended for you</h3>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {featuredProducts.slice(0, 4).map((p) => (
                    <ProductCard key={p.id} product={p} compact />
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mb-3 text-sm font-semibold">Recently viewed</h3>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {bestSellers.slice(0, 4).map((p) => (
                    <ProductCard key={p.id} product={p} compact />
                  ))}
                </div>
              </section>
            </div>

            {/* Right column: summary */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <SummaryCard totals={totals} onCheckout={() => navigate({ to: "/checkout" })} />
            </div>
          </div>
        )}
      </main>

      {/* Mobile sticky bar */}
      {activeItems.length > 0 && (
        <div className="fixed bottom-16 left-0 right-0 z-30 border-t bg-background/95 px-4 py-3 backdrop-blur sm:bottom-0 lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-muted-foreground">Total ({totals.itemCount} items)</p>
              <p className="text-lg font-bold tabular-nums">{formatRupiah(totals.total)}</p>
            </div>
            <Button
              onClick={() => navigate({ to: "/checkout" })}
              disabled={totals.itemCount === 0}
              className="h-11 flex-1 max-w-[200px]"
            >
              Checkout <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      <SupportFab />
      <BottomNav />
    </div>
  );
}

function CartRow({ item }: { item: CartItem }) {
  const [expanded, setExpanded] = useState(false);
  const stockWarn = item.stockLeft !== undefined && item.stockLeft < 10;
  return (
    <li className="flex gap-3 p-4">
      <Checkbox
        checked={item.selected}
        onCheckedChange={() => toggleSelected(item.key)}
        className="mt-1"
        aria-label={`Select ${item.title}`}
      />
      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-100 to-brand-300 text-brand-800 dark:from-brand-800 dark:to-brand-900 dark:text-brand-100">
        <Package className="h-7 w-7" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              to="/product/$id"
              params={{ id: item.productId }}
              className="line-clamp-2 text-sm font-medium hover:text-primary"
            >
              {item.title}
            </Link>
            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              <span>{item.category}</span>
              <span>·</span>
              <span className="capitalize">{item.variant}</span>
              {item.verified && (
                <>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-primary">
                    <BadgeCheck className="h-3 w-3" /> Verified
                  </span>
                </>
              )}
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Seller: {item.seller ?? "Lumakara"}
            </p>
            {stockWarn && (
              <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-destructive">
                <AlertCircle className="h-3 w-3" /> Only {item.stockLeft} left
              </p>
            )}
          </div>
          <button
            onClick={() => {
              const snapshot = { ...item };
              removeItem(item.key);
              toast("Item removed", {
                action: {
                  label: (
                    <span className="inline-flex items-center gap-1">
                      <Undo2 className="h-3 w-3" /> Undo
                    </span>
                  ) as unknown as string,
                  onClick: () => restoreItem(snapshot),
                },
              });
            }}
            aria-label="Remove"
            className="press rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-bold text-foreground">{formatRupiah(item.price)}</span>
            {item.originalPrice && item.originalPrice > item.price && (
              <span className="text-xs text-muted-foreground line-through">
                {formatRupiah(item.originalPrice)}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 rounded-full border bg-background p-0.5">
            <button
              onClick={() => updateQty(item.key, item.qty - 1)}
              className="press flex h-7 w-7 items-center justify-center rounded-full hover:bg-muted"
              aria-label="Decrease"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-6 text-center text-sm font-medium tabular-nums">{item.qty}</span>
            <button
              onClick={() => updateQty(item.key, item.qty + 1)}
              className="press flex h-7 w-7 items-center justify-center rounded-full hover:bg-muted"
              aria-label="Increase"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-3 text-xs">
          <button
            onClick={() => {
              saveForLater(item.key);
              toast("Saved for later");
            }}
            className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
          >
            <Bookmark className="h-3 w-3" /> Save for later
          </button>
          <button className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground">
            <Heart className="h-3 w-3" /> Wishlist
          </button>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-muted-foreground hover:text-foreground"
          >
            {expanded ? "Close" : "Edit variant"}
          </button>
        </div>
        {expanded && (
          <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg border bg-muted/40 p-2 animate-[fade-up_0.2s_var(--ease-out-expo)]">
            {["basic", "pro", "lifetime"].map((v) => (
              <button
                key={v}
                onClick={() => {
                  toast.success(`Variant changed to ${v}`);
                  setExpanded(false);
                }}
                className={cn(
                  "rounded-md border px-2 py-1.5 text-xs font-medium capitalize transition-colors",
                  v === item.variant
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-transparent hover:bg-background",
                )}
              >
                {v}
              </button>
            ))}
          </div>
        )}
      </div>
    </li>
  );
}

function SavedRow({ item }: { item: CartItem }) {
  return (
    <li className="flex items-center gap-3 p-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-muted">
        <Package className="h-6 w-6 text-muted-foreground" />
      </div>
      <div className="flex-1">
        <p className="line-clamp-1 text-sm font-medium">{item.title}</p>
        <p className="text-xs text-muted-foreground">
          {formatRupiah(item.price)} · {item.category}
        </p>
      </div>
      <Button variant="outline" size="sm" onClick={() => moveToCart(item.key)}>
        Move to cart
      </Button>
      <button
        onClick={() => removeItem(item.key)}
        className="press rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-destructive"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </li>
  );
}

function SummaryCard({
  totals,
  onCheckout,
}: {
  totals: ReturnType<typeof computeTotals>;
  onCheckout: () => void;
}) {
  return (
    <Card className="overflow-hidden">
      <div className="border-b bg-muted/40 px-5 py-4">
        <h3 className="text-sm font-semibold">Order Summary</h3>
      </div>
      <div className="space-y-2.5 px-5 py-4 text-sm">
        <Row label={`Subtotal (${totals.itemCount})`} value={formatRupiah(totals.subtotal)} />
        {totals.productDiscount > 0 && (
          <Row label="Product discount" value={`−${formatRupiah(totals.productDiscount)}`} muted />
        )}
        {totals.voucherDiscount > 0 && (
          <Row label="Voucher" value={`−${formatRupiah(totals.voucherDiscount)}`} accent />
        )}
        {totals.pointsDiscount > 0 && (
          <Row label="Reward points" value={`−${formatRupiah(totals.pointsDiscount)}`} accent />
        )}
        <Row label="Service fee" value={formatRupiah(totals.serviceFee)} muted />
        <Separator />
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-medium">Total</span>
          <span className="text-xl font-bold tabular-nums transition-all">
            {formatRupiah(totals.total)}
          </span>
        </div>
        {totals.savings > 0 && (
          <Badge variant="secondary" className="w-full justify-center gap-1 py-1.5">
            <Sparkles className="h-3 w-3" /> You save {formatRupiah(totals.savings)}
          </Badge>
        )}
        <Button
          onClick={onCheckout}
          disabled={totals.itemCount === 0}
          className="mt-2 h-11 w-full text-base"
        >
          Checkout <ChevronRight className="h-4 w-4" />
        </Button>
        <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <ShieldCheck className="h-3 w-3" /> Secure checkout · Instant digital delivery
        </p>
      </div>
    </Card>
  );
}

function Row({
  label,
  value,
  muted,
  accent,
}: {
  label: string;
  value: string;
  muted?: boolean;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className={cn("text-muted-foreground", muted && "text-muted-foreground")}>{label}</span>
      <span className={cn("tabular-nums font-medium", accent && "text-primary")}>{value}</span>
    </div>
  );
}

function EmptyCart() {
  return (
    <div className="mt-16 flex flex-col items-center text-center">
      <div className="relative">
        <div className="absolute inset-0 blur-3xl bg-primary/20 rounded-full" />
        <div className="relative flex h-32 w-32 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-100 to-brand-300 shadow-xl dark:from-brand-800 dark:to-brand-900">
          <ShoppingBag className="h-14 w-14 text-brand-800 dark:text-brand-100" />
        </div>
      </div>
      <h2 className="mt-8 text-2xl font-semibold tracking-tight">Your cart is empty</h2>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        Discover premium templates, AI tools, and services curated by Lumakara.
      </p>
      <Button asChild className="mt-6 h-11 px-6">
        <Link to="/products">Continue shopping</Link>
      </Button>
      <section className="mt-12 w-full">
        <h3 className="mb-3 text-left text-sm font-semibold">Popular right now</h3>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {bestSellers.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
