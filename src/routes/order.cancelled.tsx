import { createFileRoute, Link } from "@tanstack/react-router";
import { XCircle, ShoppingBag, ArrowLeft } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCurrentOrder, loadOrderFromStorage } from "@/lib/order-store";
import { formatRupiah } from "@/lib/home-data";

export const Route = createFileRoute("/order/cancelled")({
  head: () => ({
    meta: [{ title: "Order Cancelled — Lumakara Store" }, { name: "robots", content: "noindex" }],
  }),
  component: CancelledPage,
});

function CancelledPage() {
  const order = useCurrentOrder() ?? loadOrderFromStorage();
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <AppHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10 sm:px-6">
        <Card className="overflow-hidden animate-[fade-up_0.4s_var(--ease-out-expo)]">
          <div className="flex flex-col items-center gap-4 border-b bg-muted/40 p-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <XCircle className="h-10 w-10 text-muted-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Order cancelled</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                This order has been cancelled and won't be processed.
              </p>
            </div>
            {order && (
              <div className="rounded-lg border bg-background px-4 py-2 text-xs">
                <span className="text-muted-foreground">Order </span>
                <span className="font-mono font-semibold">{order.id}</span>
                <span className="text-muted-foreground"> · </span>
                <span className="font-semibold">{formatRupiah(order.total)}</span>
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 p-6">
            <Button asChild className="h-11">
              <Link to="/products">
                <ShoppingBag className="h-4 w-4" /> Continue shopping
              </Link>
            </Button>
            <Button variant="ghost" asChild className="h-11">
              <Link to="/cart">
                <ArrowLeft className="h-4 w-4" /> Back to cart
              </Link>
            </Button>
          </div>
        </Card>
      </main>
      <BottomNav />
    </div>
  );
}
