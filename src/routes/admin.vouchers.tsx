import { createFileRoute } from "@tanstack/react-router";
import { AdminPageHeader } from "@/components/admin/admin-primitives";
import { DataTable, type Column } from "@/components/admin/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";
import { adminVouchers, type AdminVoucher } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/vouchers")({
  component: VouchersPage,
});

const columns: Column<AdminVoucher & { id: string }>[] = [
  {
    key: "code",
    header: "Code",
    sortable: true,
    render: (r) => <span className="font-mono font-semibold">{r.code}</span>,
  },
  {
    key: "type",
    header: "Type",
    render: (r) => (
      <Badge variant="secondary">
        {r.type === "percent" ? `${r.value}%` : `Rp${r.value.toLocaleString("id-ID")}`}
      </Badge>
    ),
  },
  {
    key: "minPurchase",
    header: "Min purchase",
    align: "right",
    render: (r) => <span className="tabular-nums">Rp{r.minPurchase.toLocaleString("id-ID")}</span>,
  },
  {
    key: "used",
    header: "Usage",
    align: "right",
    render: (r) => (
      <span className="tabular-nums">
        {r.used} / {r.limit}
      </span>
    ),
  },
  { key: "expiresAt", header: "Expires", sortable: true },
  {
    key: "active",
    header: "Status",
    render: (r) => (
      <Badge variant={r.active ? "default" : "outline"}>{r.active ? "Active" : "Inactive"}</Badge>
    ),
  },
];

function VouchersPage() {
  const rows = adminVouchers.map((v) => ({ ...v, id: v.code }));
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Vouchers"
        description="Create and manage discount codes, redemption limits, and campaigns."
        actions={
          <Button size="sm" className="gap-1.5" disabled title="Demo mode">
            <Plus className="h-3.5 w-3.5" />
            New voucher
          </Button>
        }
      />
      <DataTable
        rows={rows}
        columns={columns}
        bulkActions={(sel) => (
          <>
            <Button variant="ghost" size="sm" className="h-7">
              Deactivate ({sel.length})
            </Button>
            <Button variant="ghost" size="sm" className="h-7">
              Delete
            </Button>
          </>
        )}
      />
    </div>
  );
}
