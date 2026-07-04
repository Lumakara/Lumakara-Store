import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Download, Printer, Share2, ArrowLeft, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";
import { OrderTimeline } from "@/components/order-timeline";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useCurrentOrder, loadOrderFromStorage } from "@/lib/order-store";
import { formatRupiah } from "@/lib/home-data";

export const Route = createFileRoute("/invoice/$id")({
  head: () => ({
    meta: [{ title: "Invoice — Lumakara Store" }, { name: "robots", content: "noindex" }],
  }),
  component: InvoicePage,
  notFoundComponent: () => (
    <div className="flex min-h-dvh items-center justify-center">
      <div className="text-center">
        <h1 className="text-xl font-semibold">Invoice not found</h1>
        <Button asChild className="mt-4">
          <Link to="/products">Continue shopping</Link>
        </Button>
      </div>
    </div>
  ),
});

function InvoicePage() {
  const { id } = Route.useParams();
  const order = useCurrentOrder() ?? loadOrderFromStorage();

  if (!order || order.id !== id) {
    return (
      <div className="flex min-h-dvh flex-col bg-background">
        <AppHeader />
        <main className="mx-auto w-full max-w-lg flex-1 px-4 py-16 text-center">
          <h1 className="text-xl font-semibold">Invoice not found</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            This invoice may have expired or been archived.
          </p>
          <Button asChild className="mt-6">
            <Link to="/products">Continue shopping</Link>
          </Button>
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background pb-16">
      <AppHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <Button variant="ghost" asChild size="sm">
            <Link to="/order/success">
              <ArrowLeft className="h-4 w-4" /> Back
            </Link>
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => toast("Download prepared")}>
              <Download className="h-4 w-4" /> Download PDF
            </Button>
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Printer className="h-4 w-4" /> Print
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                toast.success("Link copied");
              }}
            >
              <Share2 className="h-4 w-4" /> Share
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b bg-muted/20 p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Invoice
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight">{order.invoiceNo}</h1>
              <p className="mt-1 text-xs text-muted-foreground">
                Transaction · <span className="font-mono">{order.transactionId}</span>
              </p>
            </div>
            <div className="text-right">
              <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs">
                <Sparkles className="h-3 w-3 text-primary" />
                <span className="font-medium capitalize">{order.status}</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {new Date(order.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>

          <div className="grid gap-6 border-b p-6 md:grid-cols-2">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Billed to
              </p>
              <p className="text-sm font-medium">{order.customer.name}</p>
              <p className="text-sm text-muted-foreground">{order.customer.email}</p>
              <p className="text-xs text-muted-foreground">{order.customer.language}</p>
            </div>
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Merchant
              </p>
              <p className="text-sm font-medium">Lumakara Store</p>
              <p className="text-sm text-muted-foreground">hello@lumakara.store</p>
              <p className="text-xs text-muted-foreground">Jakarta, Indonesia</p>
            </div>
          </div>

          <div className="p-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-xs uppercase tracking-widest text-muted-foreground">
                  <th className="pb-2 font-medium">Item</th>
                  <th className="pb-2 text-center font-medium">Qty</th>
                  <th className="pb-2 text-right font-medium">Unit</th>
                  <th className="pb-2 text-right font-medium">Subtotal</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {order.items.map((it) => (
                  <tr key={it.key}>
                    <td className="py-3">
                      <p className="font-medium">{it.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {it.category} · <span className="capitalize">{it.variant}</span>
                      </p>
                    </td>
                    <td className="py-3 text-center tabular-nums">{it.qty}</td>
                    <td className="py-3 text-right tabular-nums">{formatRupiah(it.price)}</td>
                    <td className="py-3 text-right tabular-nums font-medium">
                      {formatRupiah(it.price * it.qty)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="ml-auto mt-4 w-full max-w-xs space-y-1.5 text-sm">
              <Row label="Subtotal" value={formatRupiah(order.subtotal)} />
              {order.voucherDiscount > 0 && (
                <Row
                  label={`Voucher (${order.voucher?.code ?? ""})`}
                  value={`−${formatRupiah(order.voucherDiscount)}`}
                  accent
                />
              )}
              {order.pointsDiscount > 0 && (
                <Row
                  label="Reward points"
                  value={`−${formatRupiah(order.pointsDiscount)}`}
                  accent
                />
              )}
              <Row label="Service fee" value={formatRupiah(order.serviceFee)} muted />
              <Separator />
              <div className="flex items-baseline justify-between">
                <span className="font-medium">Total paid</span>
                <span className="text-xl font-bold tabular-nums">{formatRupiah(order.total)}</span>
              </div>
              <Badge variant="secondary" className="w-full justify-center py-1.5">
                Paid via QRIS · Ref {order.paymentRef}
              </Badge>
            </div>
          </div>

          <Separator />
          <div className="p-6">
            <h3 className="mb-3 text-sm font-semibold">Order timeline</h3>
            <OrderTimeline status={order.status} />
          </div>
        </Card>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Thank you for shopping with Lumakara Store. This invoice was generated automatically.
        </p>
      </main>
      <BottomNav />
    </div>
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
      <span className={`tabular-nums font-medium ${accent ? "text-primary" : ""}`}>{value}</span>
    </div>
  );
}
