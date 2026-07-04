import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { ContentShell } from "@/components/content-shell";
import { systemStatus, type SystemComponent } from "@/lib/content-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/status")({
  head: () => ({
    meta: [
      { title: "System Status — Lumakara Store" },
      { name: "description", content: "Live operational status for Lumakara Store services." },
      { property: "og:title", content: "Lumakara System Status" },
      { property: "og:description", content: "Operational status for Lumakara services." },
    ],
    links: [{ rel: "canonical", href: "/status" }],
  }),
  component: StatusPage,
});

const statusMeta: Record<
  SystemComponent["status"],
  { Icon: typeof CheckCircle2; label: string; cls: string }
> = {
  operational: {
    Icon: CheckCircle2,
    label: "Operational",
    cls: "text-emerald-600 bg-emerald-500/10",
  },
  degraded: { Icon: AlertTriangle, label: "Degraded", cls: "text-amber-600 bg-amber-500/10" },
  outage: { Icon: XCircle, label: "Outage", cls: "text-red-600 bg-red-500/10" },
};

function StatusPage() {
  const allOk = systemStatus.every((c) => c.status === "operational");
  return (
    <ContentShell
      crumbs={[{ label: "System Status" }]}
      eyebrow="Live"
      title="System status"
      description="Current operational status for every Lumakara service. Updates in real time when backend monitoring goes live."
    >
      <div
        className={cn(
          "mb-6 rounded-3xl border p-6",
          allOk ? "border-emerald-500/30 bg-emerald-500/5" : "border-amber-500/30 bg-amber-500/5",
        )}
      >
        <div className="flex items-center gap-3">
          <CheckCircle2 className={cn("h-6 w-6", allOk ? "text-emerald-600" : "text-amber-600")} />
          <div>
            <p className="text-base font-semibold">
              {allOk ? "All systems operational" : "Some systems degraded"}
            </p>
            <p className="text-xs text-muted-foreground">
              Last checked just now · monitoring placeholder
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-border bg-card">
        {systemStatus.map((c, i) => {
          const m = statusMeta[c.status];
          return (
            <div
              key={c.name}
              className={cn(
                "flex items-center justify-between gap-4 px-6 py-4",
                i !== 0 && "border-t border-border",
              )}
            >
              <div>
                <p className="text-sm font-semibold">{c.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{c.description}</p>
              </div>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                  m.cls,
                )}
              >
                <m.Icon className="h-3.5 w-3.5" /> {m.label}
              </span>
            </div>
          );
        })}
      </div>
    </ContentShell>
  );
}
