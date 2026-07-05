import { createFileRoute } from "@tanstack/react-router";
import { AdminPageHeader } from "@/components/admin/admin-primitives";
import { DataTable, type Column } from "@/components/admin/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Eye } from "lucide-react";
import { adminArticles, type AdminArticle } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/blog")({
  component: BlogAdminPage,
});

const columns: Column<AdminArticle>[] = [
  {
    key: "title",
    header: "Title",
    sortable: true,
    render: (r) => <span className="font-medium">{r.title}</span>,
  },
  { key: "author", header: "Author" },
  {
    key: "category",
    header: "Category",
    render: (r) => <Badge variant="secondary">{r.category}</Badge>,
  },
  {
    key: "status",
    header: "Status",
    render: (r) => (
      <Badge
        variant={
          r.status === "published" ? "default" : r.status === "scheduled" ? "outline" : "secondary"
        }
        className="capitalize"
      >
        {r.status}
      </Badge>
    ),
  },
  {
    key: "publishedAt",
    header: "Published",
    sortable: true,
    render: (r) => <span className="text-xs text-muted-foreground">{r.publishedAt || "—"}</span>,
  },
  {
    key: "views",
    header: "Views",
    sortable: true,
    align: "right",
    render: (r) => <span className="tabular-nums">{r.views.toLocaleString()}</span>,
  },
];

function BlogAdminPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Blog"
        description="Draft, schedule, and publish editorial content."
        actions={
          <>
            <Button variant="outline" size="sm" className="gap-1.5" disabled title="Demo mode">
              <Eye className="h-3.5 w-3.5" />
              Preview site
            </Button>
            <Button size="sm" className="gap-1.5" disabled title="Demo mode">
              <Plus className="h-3.5 w-3.5" />
              New article
            </Button>
          </>
        }
      />
      <DataTable
        rows={adminArticles}
        columns={columns}
        bulkActions={(sel) => (
          <>
            <Button variant="ghost" size="sm" className="h-7">
              Publish ({sel.length})
            </Button>
            <Button variant="ghost" size="sm" className="h-7">
              Move to draft
            </Button>
          </>
        )}
      />
    </div>
  );
}
