import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, TrendingUp, TrendingDown, Gift, Crown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AnimatedCounter } from "@/components/animated-counter";
import { rewardHistory, redemptions, dashboardStats } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard/rewards")({
  component: RewardsPage,
});

function RewardsPage() {
  const earned = rewardHistory.filter((r) => r.kind === "earn").reduce((a, b) => a + b.amount, 0);
  const spent = -rewardHistory.filter((r) => r.kind === "spend").reduce((a, b) => a + b.amount, 0);
  const nextTierAt = 20000;

  return (
    <div className="space-y-5">
      <Breadcrumbs items={[{ label: "Dashboard", to: "/dashboard" }, { label: "Rewards" }]} />
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Reward Center</h1>
        <p className="text-sm text-muted-foreground">
          Earn points on every purchase and redeem for perks.
        </p>
      </header>

      <Card className="relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 p-6 text-brand-50">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-100/10 blur-2xl" />
        <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-brand-100/70">Available points</p>
            <p className="mt-1 text-4xl font-bold tabular-nums">
              <AnimatedCounter value={dashboardStats.rewardPoints} />
            </p>
            <p className="mt-2 text-xs text-brand-100/70">
              Next tier at {nextTierAt.toLocaleString()} pts —{" "}
              {(nextTierAt - dashboardStats.rewardPoints).toLocaleString()} to go
            </p>
            <div className="mt-3 h-1.5 w-full max-w-sm rounded-full bg-brand-100/20">
              <div
                className="h-full rounded-full bg-brand-100"
                style={{
                  width: `${Math.min(100, (dashboardStats.rewardPoints / nextTierAt) * 100)}%`,
                }}
              />
            </div>
          </div>
          <Sparkles className="h-16 w-16 text-brand-100/40" />
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        <Card className="p-4">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="h-4 w-4" />
            <p className="text-xs font-semibold uppercase tracking-widest">Earned</p>
          </div>
          <p className="mt-1 text-2xl font-bold tabular-nums">
            <AnimatedCounter value={earned} /> pts
          </p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <TrendingDown className="h-4 w-4" />
            <p className="text-xs font-semibold uppercase tracking-widest">Redeemed</p>
          </div>
          <p className="mt-1 text-2xl font-bold tabular-nums">
            <AnimatedCounter value={spent} /> pts
          </p>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="overflow-hidden">
          <div className="border-b px-5 py-3 text-sm font-semibold">Redeem points</div>
          <ul className="divide-y">
            {redemptions.map((r) => (
              <li key={r.id} className="flex items-center gap-3 p-4">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Gift className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{r.title}</p>
                  <p className="text-xs text-muted-foreground">{r.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{r.cost.toLocaleString()} pts</p>
                  <Button size="sm" variant="outline" className="mt-1 h-7 text-xs">
                    Redeem
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="overflow-hidden">
          <div className="border-b px-5 py-3 text-sm font-semibold">History</div>
          <ul className="divide-y">
            {rewardHistory.map((h) => (
              <li key={h.id} className="flex items-center justify-between gap-3 px-5 py-3 text-sm">
                <div className="min-w-0">
                  <p className="line-clamp-1 font-medium">{h.reason}</p>
                  <p className="text-xs text-muted-foreground">{h.at}</p>
                </div>
                <span
                  className={cn(
                    "shrink-0 tabular-nums font-semibold",
                    h.kind === "earn"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-amber-600 dark:text-amber-400",
                  )}
                >
                  {h.kind === "earn" ? "+" : ""}
                  {h.amount.toLocaleString()} pts
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
