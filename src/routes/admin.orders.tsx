import { createFileRoute } from "@tanstack/react-router";
import { AdminPageHeader } from "@/components/admin/admin-primitives";
import { DataTable, type Column } from "@/components/admin/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download } from "lucide-react";
import { adminOrders, formatRp, type AdminOrder } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/orders")({
  component: OrdersPage,
});

const TONE: Record<AdminOrder["status"], string> = {
  pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  verification: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  processing: "bg-primary/10 text-primary",
  completed: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  cancelled: "bg-muted text-muted-foreground",
  refunded: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  expired: "bg-muted text-muted-foreground",
  failed: "bg-destructive/10 text-destructive",
  archived: "bg-muted text-muted-foreground",
};

const columns: Column<AdminOrder>[] = [
  {
    key: "invoice",
    header: "Invoice",
    sortable: true,
    render: (r) => <span className="font-mono text-xs">{r.invoice}</span>,
  },
  {
    key: "customer",
    header: "Customer",
    sortable: true,
    render: (r) => (
      <div>
        <p className="font-medium">{r.customer}</p>
        <p className="text-[11px] text-muted-foreground">{r.email}</p>
      </div>
    ),
  },
  {
    key: "total",
    header: "Total",
    sortable: true,
    align: "right",
    render: (r) => <span className="tabular-nums">{formatRp(r.total)}</span>,
  },
  { key: "paymentMethod", header: "Payment" },
  {
    key: "status",
    header: "Status",
    render: (r) => (
      <span
        className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium capitalize ${TONE[r.status]}`}
      >
        {r.status}
      </span>
    ),
  },
  {
    key: "createdAt",
    header: "Created",
    sortable: true,
    render: (r) => (
      <span className="text-xs text-muted-foreground">
        {new Date(r.createdAt).toLocaleString()}
      </span>
    ),
  },
];

function OrdersPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Orders"
        description="Track, verify, and manage every transaction across the store."
        actions={
          <Button variant="outline" size="sm" className="gap-1.5" disabled title="Demo mode">
            <Download className="h-3.5 w-3.5" />
            Export
          </Button>
        }
      />
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          { label: "Pending", value: 47, tone: "text-amber-600 dark:text-amber-400" },
          { label: "Processing", value: 128, tone: "text-primary" },
          { label: "Completed", value: 3182, tone: "text-emerald-600 dark:text-emerald-400" },
          { label: "Refunded", value: 12, tone: "text-purple-600 dark:text-purple-400" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border bg-background p-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              {s.label}
            </p>
            <p className={`mt-1 text-2xl font-bold tabular-nums ${s.tone}`}>
              {s.value.toLocaleString()}
            </p>
          </div>
        ))}
      </div>
      <DataTable
        rows={adminOrders}
        columns={columns}
        bulkActions={(sel) => (
          <>
            <Button variant="ghost" size="sm" className="h-7">
              Mark processing ({sel.length})
            </Button>
            <Button variant="ghost" size="sm" className="h-7">
              Export
            </Button>
          </>
        )}
      />
    </div>
  );
}
