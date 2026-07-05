import { createFileRoute } from "@tanstack/react-router";
import { AdminPageHeader } from "@/components/admin/admin-primitives";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { adminRoles } from "@/lib/admin-data";
import { ShieldCheck, Plus } from "lucide-react";

export const Route = createFileRoute("/admin/roles")({
  component: RolesPage,
});

function RolesPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Roles & permissions"
        description="Configure staff roles and granular permission scopes."
        actions={
          <Button size="sm" className="gap-1.5" disabled title="Demo mode">
            <Plus className="h-3.5 w-3.5" />
            New role
          </Button>
        }
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {adminRoles.map((r) => (
          <Card key={r.key} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">{r.label}</p>
                  <p className="text-xs text-muted-foreground">{r.members} members</p>
                </div>
              </div>
              <Badge variant="secondary">{r.key}</Badge>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{r.description}</p>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">
                Edit
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                Members
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
