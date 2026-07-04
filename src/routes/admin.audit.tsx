import { createFileRoute } from "@tanstack/react-router";
import { AdminPageHeader } from "@/components/admin/admin-primitives";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { adminActivities } from "@/lib/admin-data";
import { Activity, ShoppingBag, Package, User, ShieldCheck, Server, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/audit")({
  component: AuditPage,
});

const ICONS = {
  order: ShoppingBag,
  product: Package,
  user: User,
  content: FileText,
  security: ShieldCheck,
  system: Server,
};

const TONE = {
  order: "bg-primary/10 text-primary",
  product: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  user: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  content: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  security: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  system: "bg-muted text-muted-foreground",
};

function AuditPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Audit logs"
        description="Every important administrative action, filterable and searchable."
      />
      <Card className="p-5">
        <ol className="relative space-y-5 pl-8">
          <span className="absolute left-[14px] top-2 bottom-2 w-px bg-border" aria-hidden />
          {adminActivities.map((a) => {
            const Icon = ICONS[a.kind];
            return (
              <li key={a.id} className="relative">
                <span
                  className={cn(
                    "absolute -left-6 flex h-7 w-7 items-center justify-center rounded-full ring-4 ring-background",
                    TONE[a.kind],
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-medium">
                    {a.actor} <span className="text-muted-foreground">{a.action}</span> {a.target}
                  </p>
                  <Badge variant="outline" className="capitalize text-[10px]">
                    {a.kind}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{new Date(a.at).toLocaleString()}</p>
              </li>
            );
          })}
        </ol>
      </Card>
    </div>
  );
}
