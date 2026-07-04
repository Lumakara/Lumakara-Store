import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShoppingBag,
  Wrench,
  Package,
  Sparkles,
  Heart,
  Key,
  Clock,
  Bell,
  ChevronRight,
  Download,
  TrendingUp,
  Crown,
} from "lucide-react";
import { AnimatedCounter } from "@/components/animated-counter";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-store";
import {
  dashboardStats,
  dashOrders,
  activityFeed,
  notifications,
  serviceProjects,
} from "@/lib/dashboard-data";
import { formatRupiah } from "@/lib/home-data";

export const Route = createFileRoute("/dashboard/")({
  component: DashboardHome,
});

const STATS = [
  { label: "Total Orders", value: dashboardStats.totalOrders, icon: ShoppingBag, tone: "brand" },
  { label: "Active Services", value: dashboardStats.activeServices, icon: Wrench, tone: "brand" },
  {
    label: "Products Owned",
    value: dashboardStats.purchasedProducts,
    icon: Package,
    tone: "brand",
  },
  { label: "Reward Points", value: dashboardStats.rewardPoints, icon: Sparkles, tone: "accent" },
  { label: "Wishlist", value: dashboardStats.wishlistItems, icon: Heart, tone: "brand" },
  { label: "Active Licenses", value: dashboardStats.activeLicenses, icon: Key, tone: "brand" },
  { label: "Pending Orders", value: dashboardStats.pendingOrders, icon: Clock, tone: "warn" },
  { label: "Notifications", value: dashboardStats.notifications, icon: Bell, tone: "warn" },
];

function DashboardHome() {
  const { user } = useAuth();
  const firstName = user?.fullName?.split(" ")[0] ?? "there";

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 p-6 text-brand-50 sm:p-8">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-100/10 blur-2xl" />
        <div className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-brand-100/10 blur-3xl" />
        <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:flex-wrap sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-100/20 text-lg font-semibold backdrop-blur">
              {firstName[0]}
            </div>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-widest text-brand-100/70">Welcome back</p>
              <h1 className="truncate text-xl font-semibold sm:text-2xl">Hi, {firstName}</h1>
              <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs">
                <Badge className="gap-1 bg-brand-100/15 text-brand-50 hover:bg-brand-100/20">
                  <Crown className="h-3 w-3" /> {user?.membership ?? "Free"} Member
                </Badge>
                {user?.verified && (
                  <Badge variant="secondary" className="bg-brand-100/15 text-brand-50">
                    Verified
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              asChild
              variant="secondary"
              className="h-9 bg-brand-100 text-brand-900 hover:bg-brand-100/90"
            >
              <Link to="/products">Browse store</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-9 border-brand-100/30 bg-transparent text-brand-50 hover:bg-brand-100/10"
            >
              <Link to="/dashboard/orders">My orders</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 40}>
            <Card className="group relative overflow-hidden p-4 transition-all hover:-translate-y-0.5 hover:shadow-lg">
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "grid h-9 w-9 place-items-center rounded-xl",
                    s.tone === "accent" && "bg-primary/10 text-primary",
                    s.tone === "warn" && "bg-amber-500/10 text-amber-600 dark:text-amber-400",
                    s.tone === "brand" && "bg-muted text-foreground",
                  )}
                >
                  <s.icon className="h-4 w-4" />
                </span>
                <TrendingUp className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{s.label}</p>
              <p className="mt-0.5 text-2xl font-semibold tracking-tight tabular-nums">
                <AnimatedCounter value={s.value} />
              </p>
            </Card>
          </Reveal>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent orders */}
        <Card className="overflow-hidden lg:col-span-2">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <h2 className="text-sm font-semibold">Recent orders</h2>
            <Button asChild variant="ghost" size="sm">
              <Link to="/dashboard/orders">
                View all <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <ul className="divide-y">
            {dashOrders.slice(0, 4).map((o) => (
              <li key={o.id} className="flex items-center gap-3 px-5 py-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-muted">
                  {o.kind === "service" ? (
                    <Wrench className="h-4 w-4" />
                  ) : (
                    <Package className="h-4 w-4" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-medium">
                    {o.items[0].title}
                    {o.items.length > 1 && ` + ${o.items.length - 1} more`}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-mono">{o.invoiceNo}</span> ·{" "}
                    {new Date(o.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold tabular-nums">{formatRupiah(o.total)}</p>
                  <StatusPill status={o.status} />
                </div>
              </li>
            ))}
          </ul>
        </Card>

        {/* Notifications */}
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <h2 className="text-sm font-semibold">Latest updates</h2>
            <Button asChild variant="ghost" size="sm">
              <Link to="/dashboard/notifications">
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <ul className="divide-y">
            {notifications.slice(0, 4).map((n) => (
              <li key={n.id} className="flex gap-3 px-5 py-3">
                <span
                  className={cn(
                    "mt-1 h-2 w-2 shrink-0 rounded-full",
                    n.read ? "bg-muted-foreground/30" : "bg-primary",
                  )}
                />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-medium">{n.title}</p>
                  <p className="line-clamp-2 text-xs text-muted-foreground">{n.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Active services */}
        <Card className="overflow-hidden lg:col-span-2">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <h2 className="text-sm font-semibold">Active services</h2>
            <Button asChild variant="ghost" size="sm">
              <Link to="/dashboard/services">
                View all <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <ul className="divide-y">
            {serviceProjects.map((s) => (
              <li key={s.id} className="px-5 py-4">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="line-clamp-1 text-sm font-medium">{s.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {s.assignee} · ETA {new Date(s.eta).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge variant="secondary" className="capitalize">
                    {s.status}
                  </Badge>
                </div>
                <Progress value={s.progress} className="h-1.5" />
                <p className="mt-1 text-xs text-muted-foreground">{s.progress}% complete</p>
              </li>
            ))}
          </ul>
        </Card>

        {/* Activity */}
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <h2 className="text-sm font-semibold">Recent activity</h2>
            <Button asChild variant="ghost" size="sm">
              <Link to="/dashboard/activity">
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <ol className="relative space-y-3 px-5 py-4 pl-8">
            <span className="absolute left-[13px] top-4 bottom-4 w-px bg-border" aria-hidden />
            {activityFeed.slice(0, 4).map((a) => (
              <li key={a.id} className="relative">
                <span className="absolute -left-5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-background bg-primary" />
                <p className="text-xs font-medium">{a.label}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(a.at).toLocaleString(undefined, {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { to: "/dashboard/downloads", label: "Downloads", icon: Download },
          { to: "/dashboard/licenses", label: "Licenses", icon: Key },
          { to: "/dashboard/rewards", label: "Rewards", icon: Sparkles },
          { to: "/dashboard/support", label: "Support", icon: Bell },
        ].map((q) => (
          <Button key={q.to} asChild variant="outline" className="h-auto justify-start gap-3 py-4">
            <Link to={q.to as "/dashboard/downloads"}>
              <q.icon className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">{q.label}</span>
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );
}

export function StatusPill({ status }: { status: string }) {
  const tone: Record<string, string> = {
    delivered: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    completed: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    finished: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    processing: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    verified: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    cancelled: "bg-muted text-muted-foreground",
    failed: "bg-destructive/10 text-destructive",
    created: "bg-muted text-muted-foreground",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize",
        tone[status] ?? "bg-muted text-muted-foreground",
      )}
    >
      {status}
    </span>
  );
}
