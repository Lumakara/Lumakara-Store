import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { Check, Download, Eye, Share2, Sparkles, ShoppingBag, FileText } from "lucide-react";
import { toast } from "sonner";
import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";
import { CheckoutSteps } from "@/components/checkout-steps";
import { OrderTimeline } from "@/components/order-timeline";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCurrentOrder, loadOrderFromStorage } from "@/lib/order-store";
import { formatRupiah } from "@/lib/home-data";

export const Route = createFileRoute("/order/success")({
  head: () => ({
    meta: [{ title: "Order Confirmed — Lumakara Store" }, { name: "robots", content: "noindex" }],
  }),
  component: SuccessPage,
});

function SuccessPage() {
  const order = useCurrentOrder() ?? loadOrderFromStorage();

  useEffect(() => {
    const t = setTimeout(
      () => toast.success("Delivered", { description: "Check your email for downloads." }),
      800,
    );
    return () => clearTimeout(t);
  }, []);

  if (!order) {
    return (
      <div className="flex min-h-dvh flex-col bg-background">
        <AppHeader />
        <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-4 text-center">
          <h1 className="text-xl font-semibold">No order found</h1>
          <Button asChild className="mt-6">
            <Link to="/products">Continue shopping</Link>
          </Button>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background pb-24">
      <AppHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <CheckoutSteps current="confirmation" />

        <Card className="mt-8 overflow-hidden animate-[fade-up_0.5s_var(--ease-out-expo)]">
          <div className="flex flex-col items-center gap-4 border-b bg-gradient-to-b from-emerald-500/5 to-transparent p-8 text-center">
            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-emerald-500/20 blur-2xl" />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 shadow-xl shadow-emerald-500/30">
                <Check
                  className="h-10 w-10 text-white animate-[scale-in_0.4s_var(--ease-out-expo)]"
                  strokeWidth={3}
                />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Payment successful</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Thank you for your purchase — your files are on the way.
              </p>
            </div>
            <div className="mt-2 grid gap-2 rounded-xl border bg-background p-4 text-left text-xs sm:grid-cols-3 sm:gap-6">
              <div>
                <p className="text-muted-foreground">Order ID</p>
                <p className="font-mono font-semibold">{order.id}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Invoice</p>
                <p className="font-mono font-semibold">{order.invoiceNo}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Amount paid</p>
                <p className="font-semibold">{formatRupiah(order.total)}</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 p-6 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-sm font-semibold">Purchased items</h3>
              <ul className="space-y-2">
                {order.items.map((it) => (
                  <li
                    key={it.key}
                    className="flex items-center justify-between gap-3 rounded-lg border bg-muted/30 p-3 text-sm"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 font-medium">{it.title}</p>
                      <p className="text-xs text-muted-foreground">
                        <span className="capitalize">{it.variant}</span> · Qty {it.qty}
                      </p>
                    </div>
                    <Button size="sm" variant="outline" className="h-8 gap-1">
                      <Download className="h-3.5 w-3.5" /> Download
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-semibold">Delivery status</h3>
              <OrderTimeline status={order.status} />
            </div>
          </div>

          <Separator />

          <div className="flex flex-wrap items-center justify-center gap-2 p-6">
            <Button asChild className="h-11">
              <Link to="/invoice/$id" params={{ id: order.id }}>
                <FileText className="h-4 w-4" /> View invoice
              </Link>
            </Button>
            <Button variant="outline" className="h-11">
              <Eye className="h-4 w-4" /> View order
            </Button>
            <Button
              variant="outline"
              className="h-11"
              onClick={() => {
                navigator.clipboard.writeText(
                  `I just bought on Lumakara Store — order ${order.id}`,
                );
                toast.success("Copied share link");
              }}
            >
              <Share2 className="h-4 w-4" /> Share
            </Button>
            <Button variant="ghost" asChild className="h-11">
              <Link to="/products">
                <ShoppingBag className="h-4 w-4" /> Continue shopping
              </Link>
            </Button>
          </div>
        </Card>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Sparkles className="h-3 w-3 text-primary" /> Earn {Math.floor(order.total / 10000)}{" "}
          reward points on this purchase
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
