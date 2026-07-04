import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AlertTriangle, RefreshCw, LifeBuoy, ArrowLeft, CreditCard } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCurrentOrder, loadOrderFromStorage, updateOrderStatus } from "@/lib/order-store";
import { formatRupiah } from "@/lib/home-data";

export const Route = createFileRoute("/order/failed")({
  head: () => ({
    meta: [{ title: "Payment Failed — Lumakara Store" }, { name: "robots", content: "noindex" }],
  }),
  component: FailedPage,
});

function FailedPage() {
  const order = useCurrentOrder() ?? loadOrderFromStorage();
  const navigate = useNavigate();

  const retry = () => {
    if (order) updateOrderStatus("pending");
    navigate({ to: "/payment" });
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <AppHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10 sm:px-6">
        <Card className="overflow-hidden animate-[fade-up_0.4s_var(--ease-out-expo)]">
          <div className="flex flex-col items-center gap-4 border-b bg-gradient-to-b from-destructive/5 to-transparent p-8 text-center">
            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-destructive/20 blur-2xl" />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-destructive shadow-xl shadow-destructive/30">
                <AlertTriangle className="h-10 w-10 text-white" strokeWidth={2.4} />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Payment failed</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                We couldn't confirm your payment. No charges were made to your account.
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
          <div className="grid gap-2 p-6 sm:grid-cols-2">
            <Button onClick={retry} className="h-11">
              <RefreshCw className="h-4 w-4" /> Retry payment
            </Button>
            <Button variant="outline" className="h-11" disabled>
              <CreditCard className="h-4 w-4" /> Change method
            </Button>
            <Button variant="outline" className="h-11">
              <LifeBuoy className="h-4 w-4" /> Contact support
            </Button>
            <Button variant="ghost" asChild className="h-11">
              <Link to="/cart">
                <ArrowLeft className="h-4 w-4" /> Return to cart
              </Link>
            </Button>
          </div>
        </Card>
      </main>
      <BottomNav />
    </div>
  );
}
