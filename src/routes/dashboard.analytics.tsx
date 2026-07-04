import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, ShoppingBag, PieChart, BarChart3 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AnimatedCounter } from "@/components/animated-counter";
import { cn } from "@/lib/utils";
import { formatRupiah } from "@/lib/home-data";

export const Route = createFileRoute("/dashboard/analytics")({
  component: AnalyticsPage,
});

const MONTHLY = [
  { month: "Feb", spend: 179000 },
  { month: "Mar", spend: 289000 },
  { month: "Apr", spend: 599000 },
  { month: "May", spend: 199000 },
  { month: "Jun", spend: 899000 },
  { month: "Jul", spend: 4737000 },
];

const CATEGORIES = [
  { label: "Templates", value: 42, color: "hsl(var(--primary))" },
  { label: "AI Tools", value: 24, color: "#8EB69B" },
  { label: "UI Kits", value: 18, color: "#235347" },
  { label: "Services", value: 12, color: "#DAF1DE" },
  { label: "Other", value: 4, color: "#0B2B26" },
];

function AnalyticsPage() {
  const max = Math.max(...MONTHLY.map((m) => m.spend));
  const total = MONTHLY.reduce((a, b) => a + b.spend, 0);
  const avg = total / MONTHLY.length;

  return (
    <div className="space-y-5">
      <Breadcrumbs items={[{ label: "Dashboard", to: "/dashboard" }, { label: "Analytics" }]} />
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Purchase Analytics</h1>
        <p className="text-sm text-muted-foreground">A snapshot of your Lumakara activity.</p>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard icon={ShoppingBag} label="Total spend (6mo)" value={formatRupiah(total)} />
        <StatCard icon={TrendingUp} label="Monthly average" value={formatRupiah(Math.round(avg))} />
        <StatCard icon={BarChart3} label="Favorite category" value="Templates" />
      </div>

      <Card className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold">Monthly spending</h3>
          <span className="text-xs text-muted-foreground">Last 6 months</span>
        </div>
        <div className="flex h-52 items-end gap-2 sm:gap-4">
          {MONTHLY.map((m) => {
            const h = (m.spend / max) * 100;
            return (
              <div key={m.month} className="flex flex-1 flex-col items-center gap-1.5">
                <div className="relative flex w-full flex-1 items-end">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-primary/40 to-primary transition-all hover:opacity-90"
                    style={{ height: `${h}%` }}
                    title={formatRupiah(m.spend)}
                  />
                </div>
                <span className="text-[10px] font-medium text-muted-foreground">{m.month}</span>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Favorite categories</h3>
            <PieChart className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="flex items-center gap-6">
            <PieViz data={CATEGORIES} />
            <ul className="flex-1 space-y-1.5 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: c.color }} />
                  <span className="flex-1 text-muted-foreground">{c.label}</span>
                  <span className="tabular-nums font-medium">{c.value}%</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Order distribution</h3>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </div>
          <ul className="space-y-3">
            {[
              { label: "Templates", n: 5 },
              { label: "AI Tools", n: 2 },
              { label: "UI Kits", n: 1 },
              { label: "Services", n: 2 },
              { label: "Docs", n: 2 },
            ].map((row, i) => {
              const pct = (row.n / 5) * 100;
              return (
                <li key={row.label}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span>{row.label}</span>
                    <span className="tabular-nums font-medium">
                      <AnimatedCounter value={row.n} duration={500 + i * 100} /> orders
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-4 w-4" />
        <p className="text-xs font-semibold uppercase tracking-widest">{label}</p>
      </div>
      <p className="mt-1 text-xl font-bold tabular-nums">{value}</p>
    </Card>
  );
}

function PieViz({ data }: { data: { label: string; value: number; color: string }[] }) {
  const R = 40;
  const C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <svg width="140" height="140" viewBox="0 0 100 100" className="shrink-0">
      <circle cx="50" cy="50" r={R} className="fill-none stroke-muted" strokeWidth="14" />
      {data.map((d) => {
        const len = (d.value / 100) * C;
        const el = (
          <circle
            key={d.label}
            cx="50"
            cy="50"
            r={R}
            fill="none"
            stroke={d.color}
            strokeWidth="14"
            strokeDasharray={`${len} ${C - len}`}
            strokeDashoffset={-acc}
            transform="rotate(-90 50 50)"
          />
        );
        acc += len;
        return el;
      })}
    </svg>
  );
}
