import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Ticket as TicketIcon, Copy, Clock, CheckCircle2, XCircle, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmptyState } from "@/components/empty-state";
import { cn } from "@/lib/utils";
import { dashVouchers } from "@/lib/dashboard-data";
import { formatRupiah } from "@/lib/home-data";

export const Route = createFileRoute("/dashboard/vouchers")({
  component: VouchersPage,
});

const TABS = [
  { key: "available", label: "Available", icon: Sparkles },
  { key: "used", label: "Used", icon: CheckCircle2 },
  { key: "expired", label: "Expired", icon: XCircle },
] as const;

function VouchersPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("available");
  const list = dashVouchers.filter((v) => v.state === tab);

  return (
    <div className="space-y-5">
      <Breadcrumbs items={[{ label: "Dashboard", to: "/dashboard" }, { label: "Vouchers" }]} />
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Voucher Center</h1>
        <p className="text-sm text-muted-foreground">Manage your vouchers and promotional codes.</p>
      </header>

      <div className="inline-flex rounded-full border bg-muted p-1">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "press flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all",
              tab === t.key
                ? "bg-background shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <t.icon className="h-3.5 w-3.5" /> {t.label}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <EmptyState
          icon={TicketIcon}
          title={`No ${tab} vouchers`}
          description="Vouchers you claim will appear here."
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((v) => (
            <Card
              key={v.code}
              className={cn(
                "group relative overflow-hidden p-4",
                v.state === "expired" && "opacity-60",
              )}
            >
              <div className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-background" />
              <div className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-background" />
              <div className="mb-2 flex items-center justify-between">
                <TicketIcon className="h-4 w-4 text-primary" />
                <Badge variant="secondary" className="text-[10px] capitalize">
                  {v.state}
                </Badge>
              </div>
              <p className="text-lg font-bold tracking-wider text-primary">{v.code}</p>
              <p className="mt-1 text-sm font-medium">{v.label}</p>
              <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" /> Exp {v.expiresAt}
              </p>
              {v.savings ? (
                <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
                  Saved {formatRupiah(v.savings)}
                </p>
              ) : null}
              {v.state === "available" && (
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-3 w-full"
                  onClick={() => {
                    navigator.clipboard.writeText(v.code);
                    toast.success("Voucher code copied");
                  }}
                >
                  <Copy className="h-3.5 w-3.5" /> Copy code
                </Button>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
