import { createFileRoute } from "@tanstack/react-router";
import { Plus, Copy, Archive, Upload, Download } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-primitives";
import { DataTable, type Column } from "@/components/admin/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { adminProducts, formatRp, type AdminProduct } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/products")({
  component: ProductsPage,
});

const STATUS_VARIANT: Record<
  AdminProduct["status"],
  "default" | "secondary" | "outline" | "destructive"
> = {
  published: "default",
  draft: "secondary",
  scheduled: "outline",
  archived: "destructive",
};

const columns: Column<AdminProduct>[] = [
  {
    key: "title",
    header: "Product",
    sortable: true,
    render: (r) => (
      <div>
        <p className="font-medium">{r.title}</p>
        <p className="text-[11px] text-muted-foreground">/{r.slug}</p>
      </div>
    ),
  },
  { key: "category", header: "Category", sortable: true },
  {
    key: "price",
    header: "Price",
    sortable: true,
    align: "right",
    render: (r) => <span className="tabular-nums">{formatRp(r.price)}</span>,
  },
  {
    key: "sales",
    header: "Sales",
    sortable: true,
    align: "right",
    render: (r) => <span className="tabular-nums">{r.sales}</span>,
  },
  {
    key: "status",
    header: "Status",
    render: (r) => (
      <Badge variant={STATUS_VARIANT[r.status]} className="capitalize">
        {r.status}
      </Badge>
    ),
  },
  {
    key: "featured",
    header: "Featured",
    align: "center",
    render: (r) =>
      r.featured ? (
        <Badge variant="secondary">Featured</Badge>
      ) : (
        <span className="text-muted-foreground">—</span>
      ),
  },
  {
    key: "updatedAt",
    header: "Updated",
    sortable: true,
    render: (r) => (
      <span className="text-xs text-muted-foreground">
        {new Date(r.updatedAt).toLocaleDateString()}
      </span>
    ),
  },
];

function ProductsPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Products"
        description="Manage catalog: create, publish, schedule, and organize digital products."
        actions={
          <>
            <Button variant="outline" size="sm" className="gap-1.5" disabled title="Demo mode">
              <Upload className="h-3.5 w-3.5" />
              Import
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5" disabled title="Demo mode">
              <Download className="h-3.5 w-3.5" />
              Export
            </Button>
            <Button size="sm" className="gap-1.5" disabled title="Demo mode">
              <Plus className="h-3.5 w-3.5" />
              New product
            </Button>
          </>
        }
      />
      <DataTable
        rows={adminProducts}
        columns={columns}
        bulkActions={(sel) => (
          <>
            <Button variant="ghost" size="sm" className="h-7 gap-1">
              <Copy className="h-3 w-3" />
              Duplicate ({sel.length})
            </Button>
            <Button variant="ghost" size="sm" className="h-7 gap-1">
              <Archive className="h-3 w-3" />
              Archive
            </Button>
          </>
        )}
      />
    </div>
  );
}
