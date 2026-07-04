import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ChevronRight,
  Mail,
  User,
  Globe,
  Phone,
  QrCode,
  ShieldCheck,
  Sparkles,
  Clock,
  Lock,
  CreditCard,
  ArrowLeft,
  Info,
} from "lucide-react";
import { toast } from "sonner";
import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CheckoutSteps } from "@/components/checkout-steps";
import { SupportFab } from "@/components/support-fab";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useCart, computeTotals, clearCart } from "@/lib/cart-store";
import { useAuth } from "@/lib/auth-store";
import { formatRupiah } from "@/lib/home-data";
import { createOrder, generateOrderId } from "@/lib/order-store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Lumakara Store" },
      { name: "description", content: "Complete your order securely with QRIS." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const cart = useCart();
  const navigate = useNavigate();
  const auth = useAuth();
  const totals = useMemo(
    () => computeTotals(cart.items, cart.voucher, cart.pointsUsed),
    [cart.items, cart.voucher, cart.pointsUsed],
  );
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [placing, setPlacing] = useState(false);

  const activeItems = cart.items.filter((i) => !i.savedForLater && i.selected);
  const grouped = useMemo(() => {
    const map = new Map<string, typeof activeItems>();
    activeItems.forEach((it) => {
      const arr = map.get(it.category) ?? [];
      arr.push(it);
      map.set(it.category, arr);
    });
    return Array.from(map.entries());
  }, [activeItems]);

  const canPlace = agreeTerms && agreePrivacy && totals.itemCount > 0 && !placing;

  const onPlaceOrder = async () => {
    if (!canPlace) return;
    setPlacing(true);
    await new Promise((r) => setTimeout(r, 900));
    const { id, invoiceNo, transactionId } = generateOrderId();
    createOrder({
      id,
      invoiceNo,
      transactionId,
      createdAt: Date.now(),
      items: activeItems,
      voucher: cart.voucher,
      pointsUsed: cart.pointsUsed,
      subtotal: totals.subtotal,
      voucherDiscount: totals.voucherDiscount,
      pointsDiscount: totals.pointsDiscount,
      serviceFee: totals.serviceFee,
      total: totals.total,
      status: "pending",
      customer: {
        name: auth.user?.fullName ?? "Guest",
        email: auth.user?.email ?? "guest@lumakara.store",
        language: "English",
      },
      paymentRef: `QRIS-${Date.now().toString(36).toUpperCase()}`,
      expiresAt: Date.now() + 15 * 60 * 1000,
    });
    toast.success("Order created", { description: "Complete your QRIS payment to finish." });
    navigate({ to: "/payment" });
  };

  if (totals.itemCount === 0) {
    return (
      <div className="flex min-h-dvh flex-col bg-background">
        <AppHeader />
        <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-4 text-center">
          <h1 className="text-xl font-semibold">Nothing selected</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Add products to your cart to begin checkout.
          </p>
          <Button asChild className="mt-6">
            <Link to="/cart">Back to cart</Link>
          </Button>
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background pb-40 sm:pb-8">
      <AppHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
        <div className="mt-4">
          <CheckoutSteps current="checkout" />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-5">
            {/* Order Summary grouped */}
            <Card className="overflow-hidden">
              <SectionHeader step="1" title="Order Summary" hint={`${totals.itemCount} items`} />
              <div className="divide-y">
                {grouped.map(([cat, items]) => (
                  <div key={cat} className="p-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {cat}
                    </p>
                    <ul className="space-y-2">
                      {items.map((it) => (
                        <li
                          key={it.key}
                          className="flex items-center justify-between gap-3 text-sm"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-1 font-medium">{it.title}</p>
                            <p className="text-xs text-muted-foreground">
                              <span className="capitalize">{it.variant}</span> · Qty {it.qty}
                            </p>
                          </div>
                          <span className="tabular-nums font-medium">
                            {formatRupiah(it.price * it.qty)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Card>

            {/* Customer Info */}
            <Card className="overflow-hidden">
              <SectionHeader step="2" title="Customer Information" />
              <div className="grid gap-3 p-4 sm:grid-cols-2">
                <Field icon={User} label="Name" defaultValue={auth.user?.fullName ?? "Guest"} />
                <Field icon={Mail} label="Email" defaultValue={auth.user?.email ?? ""} />
                <Field
                  icon={Phone}
                  label="Phone (optional)"
                  defaultValue=""
                  placeholder="+62 ..."
                />
                <Field icon={Globe} label="Language" defaultValue="English" />
              </div>
            </Card>

            {/* Payment method */}
            <Card className="overflow-hidden">
              <SectionHeader step="3" title="Payment Method" />
              <div className="p-4 space-y-3">
                <div className="relative flex items-center gap-4 rounded-xl border-2 border-primary bg-primary/5 p-4 ring-4 ring-primary/10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <QrCode className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">QRIS</p>
                      <Badge className="h-5 gap-1 px-1.5 text-[10px]">
                        <Sparkles className="h-3 w-3" /> Recommended
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Scan with any Indonesian banking or e-wallet app.
                    </p>
                  </div>
                  <span className="h-4 w-4 rounded-full border-2 border-primary bg-primary" />
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  {["Credit Card", "Bank Transfer", "E-Wallet"].map((m) => (
                    <div
                      key={m}
                      className="flex items-center gap-2 rounded-lg border border-dashed p-3 text-xs text-muted-foreground"
                    >
                      <CreditCard className="h-4 w-4" />
                      <span>{m}</span>
                      <span className="ml-auto rounded-full bg-muted px-2 py-0.5 text-[10px]">
                        Soon
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Delivery info */}
            <Card className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">Instant digital delivery</p>
                  <p className="text-xs text-muted-foreground">
                    License keys and download links are sent to your email within seconds of
                    payment. Services begin within 24 hours.
                  </p>
                </div>
              </div>
            </Card>

            {/* Terms */}
            <Card className="p-4 space-y-3">
              <label className="flex items-start gap-3 text-sm">
                <Checkbox
                  checked={agreeTerms}
                  onCheckedChange={(v) => setAgreeTerms(!!v)}
                  className="mt-0.5"
                />
                <span className="text-muted-foreground">
                  I agree to Lumakara's{" "}
                  <Link to="/" className="font-medium text-foreground underline underline-offset-2">
                    Terms &amp; Conditions
                  </Link>{" "}
                  and refund policy.
                </span>
              </label>
              <label className="flex items-start gap-3 text-sm">
                <Checkbox
                  checked={agreePrivacy}
                  onCheckedChange={(v) => setAgreePrivacy(!!v)}
                  className="mt-0.5"
                />
                <span className="text-muted-foreground">
                  I have read and accept the{" "}
                  <Link to="/" className="font-medium text-foreground underline underline-offset-2">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
            </Card>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Card className="overflow-hidden">
              <div className="border-b bg-muted/40 px-5 py-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold">Billing Summary</h3>
                <Lock className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
              <div className="space-y-2.5 px-5 py-4 text-sm">
                <Row label="Subtotal" value={formatRupiah(totals.subtotal)} />
                {totals.productDiscount > 0 && (
                  <Row
                    label="Product discount"
                    value={`−${formatRupiah(totals.productDiscount)}`}
                    muted
                  />
                )}
                {totals.voucherDiscount > 0 && (
                  <Row
                    label={`Voucher (${cart.voucher?.code})`}
                    value={`−${formatRupiah(totals.voucherDiscount)}`}
                    accent
                  />
                )}
                {totals.pointsDiscount > 0 && (
                  <Row
                    label="Reward points"
                    value={`−${formatRupiah(totals.pointsDiscount)}`}
                    accent
                  />
                )}
                <Row label="Service fee" value={formatRupiah(totals.serviceFee)} muted />
                <Row label="Tax (VAT)" value={formatRupiah(totals.tax)} muted />
                <Separator />
                <div className="flex items-baseline justify-between">
                  <span className="font-medium">Total payable</span>
                  <span className="text-xl font-bold tabular-nums">
                    {formatRupiah(totals.total)}
                  </span>
                </div>
                <Button
                  onClick={onPlaceOrder}
                  disabled={!canPlace}
                  className="mt-2 h-11 w-full text-base"
                >
                  {placing ? (
                    <>
                      <Clock className="h-4 w-4 animate-spin" /> Placing order...
                    </>
                  ) : (
                    <>
                      Place Order <ChevronRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
                <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                  <ShieldCheck className="h-3 w-3" /> Encrypted payment · No card data stored
                </p>
              </div>
            </Card>
            <Button variant="ghost" asChild className="mt-3 w-full text-sm">
              <Link to="/cart">
                <ArrowLeft className="h-4 w-4" /> Back to cart
              </Link>
            </Button>
          </aside>
        </div>
      </main>

      <div className="fixed bottom-16 left-0 right-0 z-30 border-t bg-background/95 px-4 py-3 backdrop-blur sm:bottom-0 lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-muted-foreground">Total</p>
            <p className="text-lg font-bold tabular-nums">{formatRupiah(totals.total)}</p>
          </div>
          <Button onClick={onPlaceOrder} disabled={!canPlace} className="h-11 flex-1 max-w-[220px]">
            {placing ? "Placing..." : "Place Order"}
          </Button>
        </div>
      </div>

      <SupportFab />
      <BottomNav />
    </div>
  );
}

function SectionHeader({ step, title, hint }: { step: string; title: string; hint?: string }) {
  return (
    <div className="flex items-center gap-3 border-b bg-muted/30 px-4 py-3">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
        {step}
      </span>
      <h3 className="text-sm font-semibold">{title}</h3>
      {hint && <span className="ml-auto text-xs text-muted-foreground">{hint}</span>}
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  defaultValue,
  placeholder,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  defaultValue?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        <Icon className="h-3.5 w-3.5" /> {label}
      </span>
      <Input defaultValue={defaultValue} placeholder={placeholder} className="h-10" />
    </label>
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
      <span className="text-muted-foreground">{label}</span>
      <span className={cn("tabular-nums font-medium", accent && "text-primary")}>{value}</span>
    </div>
  );
}
