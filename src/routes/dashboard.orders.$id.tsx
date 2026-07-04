import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Download, FileText, Package, Wrench, ArrowLeft } from "lucide-react";
import type { DashOrder } from "@/lib/dashboard-data";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { OrderTimeline } from "@/components/order-timeline";
import { StatusPill } from "@/routes/dashboard.index";
import { dashOrders } from "@/lib/dashboard-data";
import { formatRupiah } from "@/lib/home-data";

export const Route = createFileRoute("/dashboard/orders/$id")({
  loader: ({ params }) => {
    const order = dashOrders.find((o) => o.id === params.id);
    if (!order) throw notFound();
    return { order };
  },
  component: OrderDetail,
  notFoundComponent: () => (
    <div className="py-12 text-center">
      <h1 className="text-xl font-semibold">Order not found</h1>
      <Button asChild className="mt-4">
        <Link to="/dashboard/orders">Back to orders</Link>
      </Button>
    </div>
  ),
});

function OrderDetail() {
  const { order } = Route.useLoaderData() as { order: DashOrder };
  const subtotal = order.items.reduce((a, b) => a + b.price * b.qty, 0);
  const serviceFee = 2500;

  return (
    <div className="space-y-5">
      <Breadcrumbs
        items={[
          { label: "Dashboard", to: "/dashboard" },
          { label: "Orders", to: "/dashboard/orders" },
          { label: order.invoiceNo },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-semibold tracking-tight">{order.invoiceNo}</h1>
          <p className="text-xs text-muted-foreground">
            <span className="font-mono">{order.id}</span> · Placed{" "}
            {new Date(order.createdAt).toLocaleString(undefined, {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <StatusPill status={order.status} />
          <Badge variant="secondary" className="gap-1 capitalize">
            {order.kind === "service" ? (
              <Wrench className="h-3 w-3" />
            ) : (
              <Package className="h-3 w-3" />
            )}
            {order.kind}
          </Badge>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <Card className="overflow-hidden">
            <div className="border-b px-5 py-3 text-sm font-semibold">Items purchased</div>
            <ul className="divide-y">
              {order.items.map((it, i) => (
                <li key={i} className="flex items-center gap-3 p-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-muted">
                    <Package className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-medium">{it.title}</p>
                    <p className="text-xs text-muted-foreground">
                      <span className="capitalize">{it.variant}</span> · Qty {it.qty}
                    </p>
                  </div>
                  <p className="text-sm font-semibold tabular-nums">
                    {formatRupiah(it.price * it.qty)}
                  </p>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5">
            <h3 className="mb-3 text-sm font-semibold">Payment summary</h3>
            <div className="space-y-1.5 text-sm">
              <Row label="Subtotal" value={formatRupiah(subtotal)} />
              {order.voucherDiscount ? (
                <Row label="Voucher" value={`−${formatRupiah(order.voucherDiscount)}`} accent />
              ) : null}
              {order.pointsUsed ? (
                <Row
                  label={`Reward points (${order.pointsUsed})`}
                  value={`−${formatRupiah(order.pointsUsed)}`}
                  accent
                />
              ) : null}
              <Row label="Service fee" value={formatRupiah(serviceFee)} muted />
              <Separator />
              <div className="flex items-baseline justify-between">
                <span className="font-medium">Total paid</span>
                <span className="text-xl font-bold tabular-nums">{formatRupiah(order.total)}</span>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold">Payment information</h3>
              <Badge variant="secondary" className="capitalize">
                {order.paymentStatus}
              </Badge>
            </div>
            <div className="grid gap-2 text-sm sm:grid-cols-2">
              <Info
                label="Transaction ID"
                value={<span className="font-mono">{order.transactionId}</span>}
              />
              <Info label="Payment method" value="QRIS" />
              <Info label="Payment date" value={new Date(order.createdAt).toLocaleString()} />
              <Info label="Currency" value="IDR" />
            </div>
          </Card>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <Card className="p-5">
            <h3 className="mb-3 text-sm font-semibold">Order timeline</h3>
            <OrderTimeline status={order.status} />
          </Card>

          <Card className="p-5">
            <h3 className="mb-3 text-sm font-semibold">Actions</h3>
            <div className="grid gap-2">
              <Button asChild variant="outline">
                <Link to="/invoice/$id" params={{ id: order.id }}>
                  <FileText className="h-4 w-4" /> View invoice
                </Link>
              </Button>
              {order.kind === "product" && order.paymentStatus === "paid" && (
                <Button asChild variant="outline">
                  <Link to="/dashboard/downloads">
                    <Download className="h-4 w-4" /> Downloads
                  </Link>
                </Button>
              )}
              <Button asChild variant="ghost">
                <Link to="/dashboard/orders">
                  <ArrowLeft className="h-4 w-4" /> All orders
                </Link>
              </Button>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  accent,
  muted,
}: {
  label: string;
  value: string;
  accent?: boolean;
  muted?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span
        className={`tabular-nums font-medium ${accent ? "text-primary" : ""} ${muted ? "text-muted-foreground" : ""}`}
      >
        {value}
      </span>
    </div>
  );
}

function Info({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium">{value}</p>
    </div>
  );
}
