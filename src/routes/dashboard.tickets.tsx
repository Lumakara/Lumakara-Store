import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MessageSquare, Plus, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmptyState } from "@/components/empty-state";
import { cn } from "@/lib/utils";
import { tickets, type Ticket } from "@/lib/dashboard-data";

export const Route = createFileRoute("/dashboard/tickets")({
  component: TicketsPage,
});

const STATUS_TONE: Record<Ticket["status"], string> = {
  open: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  waiting: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  progress: "bg-primary/10 text-primary",
  resolved: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  closed: "bg-muted text-muted-foreground",
};
const STATUS_LABEL: Record<Ticket["status"], string> = {
  open: "Open",
  waiting: "Waiting Reply",
  progress: "In Progress",
  resolved: "Resolved",
  closed: "Closed",
};

function TicketsPage() {
  const [q, setQ] = useState("");
  const list = tickets.filter((t) => t.subject.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-5">
      <Breadcrumbs items={[{ label: "Dashboard", to: "/dashboard" }, { label: "Tickets" }]} />
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Support Tickets</h1>
          <p className="text-sm text-muted-foreground">
            Your conversations with the Lumakara team.
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4" /> New ticket
        </Button>
      </header>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search tickets"
          className="h-10 pl-9"
        />
      </div>

      {list.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="No tickets"
          description="Requests you open will show up here."
        />
      ) : (
        <ul className="space-y-3">
          {list.map((t) => (
            <li key={t.id}>
              <Link to="/dashboard/tickets/$id" params={{ id: t.id }}>
                <Card className="p-4 transition-all hover:shadow-md">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-mono text-[11px] text-muted-foreground">{t.id}</p>
                        <span className="text-[10px] text-muted-foreground">·</span>
                        <span className="text-xs text-muted-foreground">{t.category}</span>
                      </div>
                      <p className="mt-1 line-clamp-1 text-sm font-semibold">{t.subject}</p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                        {t.messages[t.messages.length - 1]?.body}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold",
                          STATUS_TONE[t.status],
                        )}
                      >
                        {STATUS_LABEL[t.status]}
                      </span>
                      <p className="mt-2 text-[11px] text-muted-foreground">
                        {new Date(t.updatedAt).toLocaleString(undefined, {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
