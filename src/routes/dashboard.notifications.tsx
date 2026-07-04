import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import {
  Bell,
  ShoppingBag,
  CreditCard,
  Wrench,
  Package,
  Sparkles,
  ShieldCheck,
  Zap,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmptyState } from "@/components/empty-state";
import { cn } from "@/lib/utils";
import { notifications as seed, type Notification } from "@/lib/dashboard-data";

export const Route = createFileRoute("/dashboard/notifications")({
  component: NotificationsPage,
});

const CATEGORY_ICON: Record<
  Notification["category"],
  React.ComponentType<{ className?: string }>
> = {
  orders: ShoppingBag,
  payments: CreditCard,
  services: Wrench,
  products: Package,
  promotions: Sparkles,
  security: ShieldCheck,
  system: Zap,
};

const CATEGORIES: (Notification["category"] | "all")[] = [
  "all",
  "orders",
  "payments",
  "services",
  "products",
  "promotions",
  "security",
  "system",
];

function bucketOf(iso: string): "today" | "yesterday" | "week" | "earlier" {
  const now = Date.now();
  const then = new Date(iso).getTime();
  const diffDays = Math.floor((now - then) / 86400_000);
  if (diffDays < 1) return "today";
  if (diffDays < 2) return "yesterday";
  if (diffDays < 7) return "week";
  return "earlier";
}

const BUCKET_LABEL: Record<string, string> = {
  today: "Today",
  yesterday: "Yesterday",
  week: "This Week",
  earlier: "Earlier",
};

function NotificationsPage() {
  const [items, setItems] = useState<Notification[]>(seed);
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("all");

  const filtered = useMemo(
    () => (cat === "all" ? items : items.filter((n) => n.category === cat)),
    [items, cat],
  );

  const grouped = useMemo(() => {
    const map = new Map<string, Notification[]>();
    for (const n of filtered) {
      const b = bucketOf(n.createdAt);
      const arr = map.get(b) ?? [];
      arr.push(n);
      map.set(b, arr);
    }
    return ["today", "yesterday", "week", "earlier"]
      .map((k) => [k, map.get(k) ?? []] as const)
      .filter(([, v]) => v.length > 0);
  }, [filtered]);

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success("All notifications marked as read");
  };
  const markRead = (id: string) =>
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  const unread = items.filter((n) => !n.read).length;

  return (
    <div className="space-y-5">
      <Breadcrumbs items={[{ label: "Dashboard", to: "/dashboard" }, { label: "Notifications" }]} />
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Notifications</h1>
          <p className="text-sm text-muted-foreground">{unread} unread</p>
        </div>
        <Button variant="outline" onClick={markAllRead} disabled={unread === 0}>
          <Check className="h-4 w-4" /> Mark all read
        </Button>
      </header>

      <div className="-mx-3 flex gap-2 overflow-x-auto px-3 pb-1 sm:mx-0 sm:px-0">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={cn(
              "press whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium capitalize transition-colors",
              cat === c
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-background hover:bg-muted",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="All caught up"
          description="No notifications in this category."
        />
      ) : (
        <div className="space-y-6">
          {grouped.map(([bucket, list]) => (
            <section key={bucket}>
              <h3 className="sticky top-14 z-10 -mx-3 mb-2 bg-background/95 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-muted-foreground backdrop-blur sm:mx-0 sm:px-0">
                {BUCKET_LABEL[bucket]}
              </h3>
              <ul className="space-y-2">
                {list.map((n) => {
                  const Icon = CATEGORY_ICON[n.category];
                  return (
                    <li key={n.id}>
                      <Card
                        onClick={() => markRead(n.id)}
                        className={cn(
                          "flex cursor-pointer items-start gap-3 p-4 transition-colors hover:bg-muted/40",
                          !n.read && "border-primary/30 bg-primary/[0.03]",
                        )}
                      >
                        <div
                          className={cn(
                            "grid h-9 w-9 shrink-0 place-items-center rounded-lg",
                            !n.read
                              ? "bg-primary/10 text-primary"
                              : "bg-muted text-muted-foreground",
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <p className="line-clamp-1 text-sm font-medium">{n.title}</p>
                            {!n.read && (
                              <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                            )}
                          </div>
                          <p className="line-clamp-2 text-xs text-muted-foreground">{n.body}</p>
                          <p className="mt-0.5 text-[11px] text-muted-foreground">
                            {new Date(n.createdAt).toLocaleString(undefined, {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </Card>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
