import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  QrCode,
  Copy,
  RefreshCw,
  Clock,
  Loader2,
  ShieldCheck,
  Info,
  X,
  Check,
  Smartphone,
} from "lucide-react";
import { toast } from "sonner";
import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CheckoutSteps } from "@/components/checkout-steps";
import { SupportFab } from "@/components/support-fab";
import { OrderTimeline } from "@/components/order-timeline";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useCurrentOrder, loadOrderFromStorage, updateOrderStatus } from "@/lib/order-store";
import { clearCart } from "@/lib/cart-store";
import { formatRupiah } from "@/lib/home-data";

export const Route = createFileRoute("/payment")({
  head: () => ({
    meta: [{ title: "Complete Payment — Lumakara Store" }, { name: "robots", content: "noindex" }],
  }),
  component: PaymentPage,
});

function PaymentPage() {
  const order = useCurrentOrder() ?? loadOrderFromStorage();
  const navigate = useNavigate();
  const [now, setNow] = useState(Date.now());
  const [checking, setChecking] = useState(false);
  const [instructionsOpen, setInstructionsOpen] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (!order) {
    return (
      <div className="flex min-h-dvh flex-col bg-background">
        <AppHeader />
        <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-4 text-center">
          <h1 className="text-xl font-semibold">No active order</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Start a new checkout to generate a payment.
          </p>
          <Button asChild className="mt-6">
            <Link to="/products">Browse products</Link>
          </Button>
        </main>
        <BottomNav />
      </div>
    );
  }

  const remainingMs = Math.max(0, order.expiresAt - now);
  const mm = String(Math.floor(remainingMs / 60000)).padStart(2, "0");
  const ss = String(Math.floor((remainingMs % 60000) / 1000)).padStart(2, "0");
  const expired = remainingMs === 0;

  const onCheck = async () => {
    setChecking(true);
    await new Promise((r) => setTimeout(r, 1200));
    setChecking(false);
    if (Math.random() > 0.5) {
      updateOrderStatus("verified");
      setTimeout(() => updateOrderStatus("processing"), 400);
      setTimeout(() => updateOrderStatus("delivered"), 800);
      clearCart();
      navigate({ to: "/order/success" });
    } else {
      toast("Still waiting for payment", {
        description: "We'll auto-detect once you complete the QRIS scan.",
      });
    }
  };

  const onCancel = () => {
    updateOrderStatus("cancelled");
    toast("Order cancelled");
    navigate({ to: "/order/cancelled" });
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background pb-24">
      <AppHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Cart", to: "/cart" },
            { label: "Checkout", to: "/checkout" },
            { label: "Payment" },
          ]}
        />
        <div className="mt-4">
          <CheckoutSteps current="payment" />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          <Card className="overflow-hidden animate-[fade-up_0.4s_var(--ease-out-expo)]">
            <div className="flex flex-col items-center gap-4 border-b bg-gradient-to-b from-primary/5 to-transparent p-6 text-center">
              <div className="flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs">
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    expired ? "bg-destructive" : "animate-pulse bg-emerald-500",
                  )}
                />
                <span className="font-medium">
                  {expired ? "Payment expired" : "Waiting for payment"}
                </span>
              </div>
              <h2 className="text-lg font-semibold">Scan to pay with QRIS</h2>
              <div className="inline-flex items-center gap-2 text-2xl font-bold tabular-nums text-foreground">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <span className={cn(expired && "text-destructive")}>
                  {mm}:{ss}
                </span>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-primary/10 blur-xl" />
                <div
                  className={cn(
                    "relative flex h-64 w-64 items-center justify-center rounded-2xl border-2 border-primary/20 bg-background p-4 shadow-xl transition-all",
                    "animate-[fade-up_0.5s_var(--ease-out-expo)]",
                    expired && "opacity-40 grayscale",
                  )}
                >
                  <QrPattern seed={order.paymentRef} />
                </div>
              </div>
              <div className="w-full max-w-xs space-y-1 text-sm">
                <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-2">
                  <span className="text-xs text-muted-foreground">Amount</span>
                  <span className="font-bold tabular-nums">{formatRupiah(order.total)}</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-2 text-xs">
                  <span className="text-muted-foreground">Reference</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(order.paymentRef);
                      toast.success("Reference copied");
                    }}
                    className="inline-flex items-center gap-1 font-mono font-medium hover:text-primary"
                  >
                    {order.paymentRef} <Copy className="h-3 w-3" />
                  </button>
                </div>
              </div>
              <div className="flex w-full max-w-xs flex-col gap-2">
                <Button onClick={onCheck} disabled={checking || expired} className="h-11">
                  {checking ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Checking status...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="h-4 w-4" /> Refresh payment status
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setInstructionsOpen(true)}
                  className="h-10"
                >
                  <Info className="h-4 w-4" /> How to pay
                </Button>
                <button
                  onClick={onCancel}
                  className="mt-1 text-xs text-muted-foreground hover:text-destructive"
                >
                  Cancel order
                </button>
              </div>
            </div>
            <div className="grid gap-3 p-4 text-xs text-muted-foreground sm:grid-cols-3">
              <InfoTile
                icon={Smartphone}
                title="Open any app"
                desc="GoPay, OVO, DANA, ShopeePay, or your bank."
              />
              <InfoTile
                icon={QrCode}
                title="Scan the QR"
                desc="Point your camera at the QR to pay."
              />
              <InfoTile
                icon={ShieldCheck}
                title="Secure & instant"
                desc="Payment confirms automatically."
              />
            </div>
          </Card>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <Card className="p-4">
              <h3 className="text-sm font-semibold">Order</h3>
              <p className="mt-1 font-mono text-xs text-muted-foreground">{order.id}</p>
              <Separator className="my-3" />
              <ul className="space-y-2 text-sm">
                {order.items.map((it) => (
                  <li key={it.key} className="flex items-center justify-between gap-2">
                    <span className="line-clamp-1 flex-1 text-muted-foreground">
                      {it.title} <span className="text-xs">×{it.qty}</span>
                    </span>
                    <span className="tabular-nums font-medium">
                      {formatRupiah(it.price * it.qty)}
                    </span>
                  </li>
                ))}
              </ul>
              <Separator className="my-3" />
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium">Total</span>
                <span className="text-lg font-bold tabular-nums">{formatRupiah(order.total)}</span>
              </div>
            </Card>
            <Card className="p-4">
              <h3 className="mb-3 text-sm font-semibold">Order status</h3>
              <OrderTimeline status={order.status} />
            </Card>
          </aside>
        </div>
      </main>

      <Dialog open={instructionsOpen} onOpenChange={setInstructionsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>How to pay with QRIS</DialogTitle>
          </DialogHeader>
          <ol className="space-y-3 text-sm">
            {[
              "Open any Indonesian banking or e-wallet app that supports QRIS.",
              "Tap Scan / Pay and point your camera at the QR code shown.",
              "Confirm the amount matches your order total.",
              "Authorize the payment with your PIN or biometrics.",
              "Return to this page — status refreshes automatically within seconds.",
            ].map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {i + 1}
                </span>
                <span className="text-muted-foreground">{s}</span>
              </li>
            ))}
          </ol>
        </DialogContent>
      </Dialog>

      <SupportFab />
      <BottomNav />
    </div>
  );
}

function InfoTile({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-2 rounded-lg border bg-background p-3">
      <Icon className="mt-0.5 h-4 w-4 text-primary" />
      <div>
        <p className="text-xs font-semibold text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}

// Decorative QR pattern - not a real payment code
function QrPattern({ seed }: { seed: string }) {
  const grid = useMemo(() => {
    let h = 0;
    for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
    const cells: boolean[] = [];
    for (let i = 0; i < 21 * 21; i++) {
      h = (h * 1103515245 + 12345) & 0xffffffff;
      cells.push((h >>> 16) % 2 === 0);
    }
    return cells;
  }, [seed]);
  return (
    <div className="grid h-full w-full grid-cols-[repeat(21,1fr)] gap-[2px]">
      {grid.map((c, i) => {
        const row = Math.floor(i / 21);
        const col = i % 21;
        const corner = (row < 7 && col < 7) || (row < 7 && col > 13) || (row > 13 && col < 7);
        if (corner) {
          const isBorder =
            row === 0 ||
            col === 0 ||
            row === 6 ||
            col === 6 ||
            (row > 13 && (row === 14 || row === 20)) ||
            (col > 13 && (col === 14 || col === 20)) ||
            (row > 13 && col < 7 && (row === 14 || row === 20 || col === 0 || col === 6));
          const isCenter =
            (row >= 2 && row <= 4 && col >= 2 && col <= 4) ||
            (row >= 2 && row <= 4 && col >= 16 && col <= 18) ||
            (row >= 16 && row <= 18 && col >= 2 && col <= 4);
          return (
            <div
              key={i}
              className={cn(
                "aspect-square rounded-[1px]",
                isBorder || isCenter ? "bg-foreground" : "bg-transparent",
              )}
            />
          );
        }
        return (
          <div
            key={i}
            className={cn("aspect-square rounded-[1px]", c ? "bg-foreground" : "bg-transparent")}
          />
        );
      })}
    </div>
  );
}
