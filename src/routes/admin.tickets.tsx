import { createFileRoute } from "@tanstack/react-router";
import { AdminPageHeader } from "@/components/admin/admin-primitives";
import { DataTable, type Column } from "@/components/admin/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { adminTickets, type AdminTicket } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/tickets")({
  component: TicketsAdminPage,
});

const PRIORITY: Record<
  AdminTicket["priority"],
  "default" | "secondary" | "outline" | "destructive"
> = {
  low: "outline",
  normal: "secondary",
  high: "default",
  urgent: "destructive",
};

const columns: Column<AdminTicket>[] = [
  {
    key: "id",
    header: "ID",
    sortable: true,
    render: (r) => <span className="font-mono text-xs">{r.id}</span>,
  },
  {
    key: "subject",
    header: "Subject",
    render: (r) => <span className="font-medium">{r.subject}</span>,
  },
  { key: "customer", header: "Customer" },
  {
    key: "priority",
    header: "Priority",
    render: (r) => (
      <Badge variant={PRIORITY[r.priority]} className="capitalize">
        {r.priority}
      </Badge>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: (r) => (
      <Badge variant="secondary" className="capitalize">
        {r.status}
      </Badge>
    ),
  },
  {
    key: "assignedTo",
    header: "Assigned",
    render: (r) => r.assignedTo ?? <span className="text-muted-foreground">Unassigned</span>,
  },
  {
    key: "updatedAt",
    header: "Updated",
    sortable: true,
    render: (r) => (
      <span className="text-xs text-muted-foreground">
        {new Date(r.updatedAt).toLocaleString()}
      </span>
    ),
  },
];

function TicketsAdminPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Support tickets"
        description="Assign, prioritize, and resolve customer support conversations."
        actions={<Button size="sm">New response template</Button>}
      />
      <DataTable
        rows={adminTickets}
        columns={columns}
        bulkActions={(sel) => (
          <>
            <Button variant="ghost" size="sm" className="h-7">
              Assign ({sel.length})
            </Button>
            <Button variant="ghost" size="sm" className="h-7">
              Close
            </Button>
          </>
        )}
      />
    </div>
  );
}
