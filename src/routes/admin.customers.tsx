import { createFileRoute } from "@tanstack/react-router";
import { AdminPageHeader } from "@/components/admin/admin-primitives";
import { DataTable, type Column } from "@/components/admin/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Mail } from "lucide-react";
import { adminCustomers, formatRp, type AdminCustomer } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/customers")({
  component: CustomersPage,
});

const TIER_VARIANT: Record<
  AdminCustomer["membership"],
  "default" | "secondary" | "outline" | "destructive"
> = {
  free: "outline",
  silver: "secondary",
  gold: "default",
  platinum: "default",
};

const columns: Column<AdminCustomer>[] = [
  {
    key: "name",
    header: "Customer",
    sortable: true,
    render: (r) => (
      <div className="flex items-center gap-3">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-xs font-semibold text-white">
          {r.name[0]}
        </span>
        <div>
          <p className="font-medium">{r.name}</p>
          <p className="text-[11px] text-muted-foreground">{r.email}</p>
        </div>
      </div>
    ),
  },
  {
    key: "membership",
    header: "Tier",
    render: (r) => (
      <Badge variant={TIER_VARIANT[r.membership]} className="capitalize">
        {r.membership}
      </Badge>
    ),
  },
  { key: "orders", header: "Orders", sortable: true, align: "right" },
  {
    key: "spent",
    header: "Total spent",
    sortable: true,
    align: "right",
    render: (r) => <span className="tabular-nums">{formatRp(r.spent)}</span>,
  },
  {
    key: "points",
    header: "Points",
    sortable: true,
    align: "right",
    render: (r) => <span className="tabular-nums">{r.points.toLocaleString()}</span>,
  },
  {
    key: "status",
    header: "Status",
    render: (r) => (
      <Badge
        variant={
          r.status === "active" ? "default" : r.status === "suspended" ? "destructive" : "secondary"
        }
        className="capitalize"
      >
        {r.status}
      </Badge>
    ),
  },
  {
    key: "joined",
    header: "Joined",
    sortable: true,
    render: (r) => <span className="text-xs text-muted-foreground">{r.joined}</span>,
  },
];

function CustomersPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Customers"
        description="View and manage every customer, membership, and account status."
        actions={
          <>
            <Button variant="outline" size="sm" className="gap-1.5" disabled title="Demo mode">
              <Mail className="h-3.5 w-3.5" />
              Email selected
            </Button>
            <Button size="sm" className="gap-1.5" disabled title="Demo mode">
              <Plus className="h-3.5 w-3.5" />
              Invite customer
            </Button>
          </>
        }
      />
      <DataTable
        rows={adminCustomers}
        columns={columns}
        bulkActions={(sel) => (
          <>
            <Button variant="ghost" size="sm" className="h-7">
              Suspend ({sel.length})
            </Button>
            <Button variant="ghost" size="sm" className="h-7">
              Send email
            </Button>
          </>
        )}
      />
    </div>
  );
}
