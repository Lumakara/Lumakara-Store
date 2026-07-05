import { createFileRoute, Link } from "@tanstack/react-router";
import {
  DollarSign,
  ShoppingBag,
  Users,
  Package,
  Wrench,
  Key,
  Clock,
  CreditCard,
  CheckCircle2,
  Download,
  TrendingUp,
  Ticket,
  Bell,
  FileText,
  Megaphone,
  RefreshCcw,
  Sparkles,
  LifeBuoy,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AdminStatCard, AdminPageHeader } from "@/components/admin/admin-primitives";
import {
  adminStats,
  salesTrend,
  revenueTrend,
  topCategories,
  adminActivities,
  adminOrders,
  formatRp,
} from "@/lib/admin-data";

export const Route = createFileRoute("/admin/")({
  component: AdminOverview,
});

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  revenue: DollarSign,
  orders: ShoppingBag,
  customers: Users,
  products: Package,
  services: Wrench,
  licenses: Key,
  pendingOrders: Clock,
  pendingPayments: CreditCard,
  completed: CheckCircle2,
  downloads: Download,
  aov: TrendingUp,
  conv: TrendingUp,
  returning: Users,
  refunds: RefreshCcw,
  promotions: Sparkles,
  articles: FileText,
  tickets: LifeBuoy,
  monthlySales: TrendingUp,
  weeklySales: TrendingUp,
  dailySales: TrendingUp,
};

function AdminOverview() {
  const primary = adminStats.slice(0, 4);
  const secondary = adminStats.slice(4, 12);
  const tertiary = adminStats.slice(12);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Dashboard"
        description="Overview of Lumakara Store performance."
        actions={
          <>
            <Button variant="outline" size="sm" className="gap-1.5" disabled title="Demo mode">
              <Download className="h-3.5 w-3.5" /> Export
            </Button>
            <Button size="sm" className="gap-1.5" disabled title="Demo mode">
              <Sparkles className="h-3.5 w-3.5" /> New campaign
            </Button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {primary.map((s) => (
          <AdminStatCard
            key={s.key}
            label={s.label}
            value={s.value}
            prefix={s.prefix}
            suffix={s.suffix}
            delta={s.delta}
            icon={ICONS[s.key]}
            tone={s.tone}
          />
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold">Revenue trend</h3>
              <p className="text-xs text-muted-foreground">Last 7 months (in Rp millions)</p>
            </div>
            <Badge variant="secondary" className="gap-1">
              <TrendingUp className="h-3 w-3" /> +12.4%
            </Badge>
          </div>
          <RevenueChart />
        </Card>

        <Card className="p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold">Top categories</h3>
            <p className="text-xs text-muted-foreground">Share of total sales</p>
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

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {secondary.map((s) => (
          <AdminStatCard
            key={s.key}
            label={s.label}
            value={s.value}
            prefix={s.prefix}
            suffix={s.suffix}
            delta={s.delta}
            icon={ICONS[s.key]}
            tone={s.tone}
          />
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold">Weekly sales</h3>
              <p className="text-xs text-muted-foreground">Orders per day</p>
            </div>
            <Link
              to="/admin/analytics"
              className="text-xs font-medium text-primary hover:underline"
            >
              View analytics →
            </Link>
          </div>
          <SalesBars />
        </Card>

        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Recent activity</h3>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </div>
          <ul className="space-y-3">
            {adminActivities.slice(0, 6).map((a) => (
              <li key={a.id} className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm">
                    <span className="font-semibold">{a.actor}</span>{" "}
                    <span className="text-muted-foreground">{a.action}</span>{" "}
                    <span>{a.target}</span>
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {new Date(a.at).toLocaleString()}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {tertiary.map((s) => (
          <AdminStatCard
            key={s.key}
            label={s.label}
            value={s.value}
            prefix={s.prefix}
            suffix={s.suffix}
            delta={s.delta}
            icon={ICONS[s.key]}
            tone={s.tone}
          />
        ))}
      </div>

      <Card className="p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold">Recent orders</h3>
            <p className="text-xs text-muted-foreground">Latest transactions</p>
          </div>
          <Link to="/admin/orders" className="text-xs font-medium text-primary hover:underline">
            View all →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[0] text-sm">
            <thead className="text-left text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="pb-2">Invoice</th>
                <th className="pb-2">Customer</th>
                <th className="pb-2">Total</th>
                <th className="pb-2">Status</th>
                <th className="pb-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {adminOrders.slice(0, 5).map((o) => (
                <tr key={o.id} className="border-t">
                  <td className="py-2 font-mono text-xs">{o.invoice}</td>
                  <td className="py-2">{o.customer}</td>
                  <td className="py-2 tabular-nums">{formatRp(o.total)}</td>
                  <td className="py-2">
                    <Badge variant="secondary" className="capitalize">
                      {o.status}
                    </Badge>
                  </td>
                  <td className="py-2 text-xs text-muted-foreground">
                    {new Date(o.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function RevenueChart() {
  const max = Math.max(...revenueTrend.map((d) => d.v));
  const points = revenueTrend
    .map((d, i) => {
      const x = (i / (revenueTrend.length - 1)) * 100;
      const y = 100 - (d.v / max) * 90;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-40 w-full">
        <defs>
          <linearGradient id="rev" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.35" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon fill="url(#rev)" points={`0,100 ${points} 100,100`} />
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
    </div>
  );
}

function SalesBars() {
  const max = Math.max(...salesTrend.map((d) => d.v));
  return (
    <div className="flex h-40 items-end gap-2 sm:gap-4">
      {salesTrend.map((d) => (
        <div key={d.d} className="flex flex-1 flex-col items-center gap-1.5">
          <div className="relative flex w-full flex-1 items-end">
            <div
              className="w-full rounded-t-lg bg-gradient-to-t from-primary/40 to-primary"
              style={{ height: `${(d.v / max) * 100}%` }}
            />
          </div>
          <span className="text-[10px] font-medium text-muted-foreground">{d.d}</span>
        </div>
      ))}
    </div>
  );
}
