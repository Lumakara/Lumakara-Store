import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Copy, Key, RefreshCw, Settings2, ShieldCheck, Clock } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmptyState } from "@/components/empty-state";
import { cn } from "@/lib/utils";
import { licenses } from "@/lib/dashboard-data";

export const Route = createFileRoute("/dashboard/licenses")({
  component: LicensesPage,
});

function LicensesPage() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (id: string, key: string) => {
    navigator.clipboard.writeText(key);
    setCopied(id);
    toast.success("License key copied");
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className="space-y-5">
      <Breadcrumbs items={[{ label: "Dashboard", to: "/dashboard" }, { label: "Licenses" }]} />
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">License Management</h1>
        <p className="text-sm text-muted-foreground">Activate, manage, and renew your licenses.</p>
      </header>

      {licenses.length === 0 ? (
        <EmptyState
          icon={Key}
          title="No licenses yet"
          description="Your product licenses will show up here."
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {licenses.map((l) => {
            const percent = (l.activatedDevices / l.deviceLimit) * 100;
            return (
              <Card key={l.id} className="overflow-hidden p-5">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="line-clamp-1 text-sm font-semibold">{l.product}</p>
                    </div>
                    <p className="text-xs text-muted-foreground">{l.plan}</p>
                  </div>
                  <Badge
                    variant={
                      l.status === "active"
                        ? "default"
                        : l.status === "expired"
                          ? "destructive"
                          : "secondary"
                    }
                    className="capitalize"
                  >
                    {l.status}
                  </Badge>
                </div>

                <div className="mt-3 rounded-lg border bg-muted/40 p-3">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    License key
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <code className="min-w-0 flex-1 truncate font-mono text-sm font-semibold">
                      {l.key}
                    </code>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copy(l.id, l.key)}
                      className={cn(
                        "h-8 gap-1",
                        copied === l.id && "border-emerald-500 text-emerald-600",
                      )}
                    >
                      <Copy className="h-3.5 w-3.5" /> {copied === l.id ? "Copied" : "Copy"}
                    </Button>
                  </div>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Activations</p>
                    <p className="mt-0.5 text-sm font-medium tabular-nums">
                      {l.activatedDevices} / {l.deviceLimit} devices
                    </p>
                    <Progress value={percent} className="mt-1 h-1.5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Expires</p>
                    <p className="mt-0.5 flex items-center gap-1 text-sm font-medium">
                      {l.expiresAt === "Lifetime" ? (
                        <>
                          <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Lifetime
                        </>
                      ) : (
                        <>
                          <Clock className="h-3.5 w-3.5" /> {l.expiresAt}
                        </>
                      )}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <Button size="sm" variant="outline">
                    <Settings2 className="h-4 w-4" /> Manage
                  </Button>
                  {l.status === "expired" && (
                    <Button size="sm">
                      <RefreshCw className="h-4 w-4" /> Renew
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
