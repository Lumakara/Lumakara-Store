import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Filter, Download, Eye, Package, Wrench, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmptyState } from "@/components/empty-state";
import { StatusPill } from "@/routes/dashboard.index";
import { cn } from "@/lib/utils";
import { dashOrders } from "@/lib/dashboard-data";
import { formatRupiah } from "@/lib/home-data";

export const Route = createFileRoute("/dashboard/orders")({
  component: OrdersPage,
});

const FILTERS = [
  { key: "all", label: "All Orders" },
  { key: "pending", label: "Pending Payment" },
  { key: "processing", label: "Processing" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
  { key: "refunded", label: "Refunded" },
  { key: "product", label: "Digital Products" },
  { key: "service", label: "Services" },
] as const;

function OrdersPage() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all");
  const [sort, setSort] = useState<"newest" | "oldest" | "high" | "low">("newest");

  const filtered = useMemo(() => {
    let list = [...dashOrders];
    if (filter !== "all") {
      if (filter === "product" || filter === "service")
        list = list.filter((o) => o.kind === filter);
      else if (filter === "refunded") list = list.filter((o) => o.paymentStatus === "refunded");
      else list = list.filter((o) => o.status === filter);
    }
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter(
        (o) =>
          o.invoiceNo.toLowerCase().includes(s) ||
          o.transactionId.toLowerCase().includes(s) ||
          o.items.some((it) => it.title.toLowerCase().includes(s)),
      );
    }
    list.sort((a, b) => {
      if (sort === "newest") return b.createdAt.localeCompare(a.createdAt);
      if (sort === "oldest") return a.createdAt.localeCompare(b.createdAt);
      if (sort === "high") return b.total - a.total;
      return a.total - b.total;
    });
    return list;
  }, [q, filter, sort]);

  return (
    <div className="space-y-5">
      <Breadcrumbs items={[{ label: "Dashboard", to: "/dashboard" }, { label: "Orders" }]} />
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Order History</h1>
          <p className="text-sm text-muted-foreground">Track every purchase and its status.</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="h-9 rounded-md border bg-background px-3 text-sm"
            aria-label="Sort orders"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="high">Highest amount</option>
            <option value="low">Lowest amount</option>
          </select>
        </div>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by invoice, product, or transaction ID"
            className="h-10 pl-9"
          />
        </div>
      </div>

      <div className="-mx-3 flex gap-2 overflow-x-auto px-3 pb-1 sm:mx-0 sm:px-0">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={cn(
              "press whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              filter === f.key
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-background hover:bg-muted",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No orders found"
          description="Try adjusting your filters or search terms."
          action={
            <Button asChild>
              <Link to="/products">Browse products</Link>
            </Button>
          }
        />
      ) : (
        <ul className="space-y-3">
          {filtered.map((o) => (
            <li key={o.id}>
              <Card className="overflow-hidden p-0 transition-all hover:shadow-md">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b bg-muted/30 px-5 py-3 sm:flex sm:flex-wrap sm:justify-between">
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-muted-foreground">{o.invoiceNo}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(o.createdAt).toLocaleString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="gap-1 capitalize">
                      {o.kind === "service" ? (
                        <Wrench className="h-3 w-3" />
                      ) : (
                        <Package className="h-3 w-3" />
                      )}
                      {o.kind}
                    </Badge>
                    <StatusPill status={o.status} />
                  </div>
                </div>
                <div className="grid gap-3 p-5 md:grid-cols-[1fr_auto] md:items-center">
                  <ul className="space-y-1">
                    {o.items.map((it, i) => (
                      <li key={i} className="text-sm">
                        <span className="font-medium">{it.title}</span>{" "}
                        <span className="text-xs text-muted-foreground">
                          · <span className="capitalize">{it.variant}</span> · Qty {it.qty}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Total</p>
                    <p className="text-lg font-bold tabular-nums">{formatRupiah(o.total)}</p>
                    <div className="mt-2 flex flex-wrap justify-end gap-2">
                      <Button asChild size="sm" variant="outline">
                        <Link to="/dashboard/orders/$id" params={{ id: o.id }}>
                          <Eye className="h-3.5 w-3.5" /> Details
                        </Link>
                      </Button>
                      {o.paymentStatus === "paid" && o.kind === "product" && (
                        <Button asChild size="sm" variant="outline">
                          <Link to="/dashboard/downloads">
                            <Download className="h-3.5 w-3.5" /> Files
                          </Link>
                        </Button>
                      )}
                      {o.paymentStatus === "pending" && (
                        <Button asChild size="sm">
                          <Link to="/payment">
                            Pay now <ChevronRight className="h-3.5 w-3.5" />
                          </Link>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <div className="flex items-center justify-center gap-2 pt-2 text-xs text-muted-foreground">
        Showing {filtered.length} of {dashOrders.length} orders
      </div>
    </div>
  );
}
