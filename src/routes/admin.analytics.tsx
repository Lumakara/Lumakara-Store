import { createFileRoute } from "@tanstack/react-router";
import { AdminPageHeader } from "@/components/admin/admin-primitives";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, DollarSign, Users, ShoppingBag } from "lucide-react";
import { AdminStatCard } from "@/components/admin/admin-primitives";
import { revenueTrend, salesTrend, topCategories, adminProducts, formatRp } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/analytics")({
  component: AnalyticsPage,
});

function AnalyticsPage() {
  const max = Math.max(...revenueTrend.map((d) => d.v));
  const points = revenueTrend
    .map((d, i) => `${(i / (revenueTrend.length - 1)) * 100},${100 - (d.v / max) * 90}`)
    .join(" ");

  const topProducts = [...adminProducts].sort((a, b) => b.sales - a.sales).slice(0, 5);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Revenue analytics"
        description="Sales trends, top performers, and category performance."
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatCard
          label="Revenue (30d)"
          value={428900000}
          prefix="Rp"
          delta={12.4}
          icon={DollarSign}
          tone="success"
        />
        <AdminStatCard
          label="Orders (30d)"
          value={3421}
          delta={8.1}
          icon={ShoppingBag}
          tone="brand"
        />
        <AdminStatCard label="New customers" value={824} delta={4.6} icon={Users} tone="accent" />
        <AdminStatCard
          label="Conversion"
          value={3.7}
          suffix="%"
          delta={0.4}
          icon={TrendingUp}
          tone="success"
        />
      </div>

      <Card className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold">Revenue trend</h2>
            <p className="text-xs text-muted-foreground">Last 7 months</p>
          </div>
          <Badge variant="secondary" className="gap-1">
            <TrendingUp className="h-3 w-3" /> +12.4%
          </Badge>
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-48 w-full">
          <defs>
            <linearGradient id="rev2" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.35" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon fill="url(#rev2)" points={`0,100 ${points} 100,100`} />
          <polyline
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="1.5"
            points={points}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="mt-2 flex justify-between text-[10px] font-medium text-muted-foreground">
          {revenueTrend.map((d) => (
            <span key={d.m}>{d.m}</span>
          ))}
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <div className="mb-3">
            <h3 className="text-sm font-semibold">Weekly orders</h3>
          </div>
          <div className="flex h-40 items-end gap-2 sm:gap-4">
            {salesTrend.map((d) => (
              <div key={d.d} className="flex flex-1 flex-col items-center gap-1.5">
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-primary/40 to-primary"
                  style={{ height: `${(d.v / Math.max(...salesTrend.map((s) => s.v))) * 100}%` }}
                />
                <span className="text-[10px] font-medium text-muted-foreground">{d.d}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="mb-3">
            <h3 className="text-sm font-semibold">Category share</h3>
          </div>
          <ul className="space-y-3">
            {topCategories.map((c) => (
              <li key={c.label}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium">{c.label}</span>
                  <span className="tabular-nums text-muted-foreground">{c.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${c.value}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="p-5">
        <div className="mb-3">
          <h3 className="text-sm font-semibold">Top selling products</h3>
        </div>
        <ul className="divide-y">
          {topProducts.map((p, i) => (
            <li key={p.id} className="flex items-center gap-3 py-3">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-muted text-sm font-semibold">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{p.title}</p>
                <p className="text-xs text-muted-foreground">{p.category}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold tabular-nums">{formatRp(p.price)}</p>
                <p className="text-[11px] text-muted-foreground">{p.sales} sold</p>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
