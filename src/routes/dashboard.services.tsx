import { createFileRoute } from "@tanstack/react-router";
import { MessageSquare, Wrench, Calendar, User } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmptyState } from "@/components/empty-state";
import { cn } from "@/lib/utils";
import { serviceProjects } from "@/lib/dashboard-data";

export const Route = createFileRoute("/dashboard/services")({
  component: ServicesPage,
});

const STATUS_STEPS = ["brief", "design", "build", "review", "delivered"] as const;

function ServicesPage() {
  return (
    <div className="space-y-5">
      <Breadcrumbs items={[{ label: "Dashboard", to: "/dashboard" }, { label: "Services" }]} />
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Service Management</h1>
        <p className="text-sm text-muted-foreground">Track your ongoing service projects.</p>
      </header>

      {serviceProjects.length === 0 ? (
        <EmptyState
          icon={Wrench}
          title="No active services"
          description="Purchased services appear here with real-time progress."
        />
      ) : (
        <div className="grid gap-4">
          {serviceProjects.map((s) => {
            const currentIdx = STATUS_STEPS.indexOf(s.status);
            return (
              <Card key={s.id} className="p-5">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                  <div className="min-w-0">
                    <p className="line-clamp-1 text-base font-semibold">{s.name}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3 w-3" /> {s.assignee}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> ETA {new Date(s.eta).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <Badge variant="secondary" className="capitalize">
                    {s.status}
                  </Badge>
                </div>

                <div className="mt-4">
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-semibold tabular-nums">{s.progress}%</span>
                  </div>
                  <Progress value={s.progress} className="h-2" />
                </div>

                <ol className="mt-5 flex items-center justify-between gap-1">
                  {STATUS_STEPS.map((st, i) => (
                    <li key={st} className="flex flex-1 items-center gap-1">
                      <span
                        className={cn(
                          "flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-bold",
                          i <= currentIdx
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-muted-foreground",
                        )}
                      >
                        {i + 1}
                      </span>
                      <span
                        className={cn(
                          "hidden text-[10px] font-medium capitalize sm:inline",
                          i > currentIdx && "text-muted-foreground",
                        )}
                      >
                        {st}
                      </span>
                      {i < STATUS_STEPS.length - 1 && (
                        <span
                          className={cn("h-px flex-1", i < currentIdx ? "bg-primary" : "bg-border")}
                        />
                      )}
                    </li>
                  ))}
                </ol>

                <div className="mt-4 rounded-lg border bg-muted/40 p-3">
                  <p className="text-xs font-semibold">Latest update</p>
                  <p className="mt-1 text-sm">{s.latestUpdate}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {new Date(s.latestUpdateAt).toLocaleString()}
                  </p>
                </div>

                <div className="mt-4 flex gap-2">
                  <Button size="sm">
                    <MessageSquare className="h-4 w-4" /> Message team
                  </Button>
                  <Button size="sm" variant="outline">
                    View brief
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
