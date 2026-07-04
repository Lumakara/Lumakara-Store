import { createFileRoute } from "@tanstack/react-router";
import { LogIn, ShoppingBag, Download, Heart, UserCog, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { activityFeed, type Activity } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard/activity")({
  component: ActivityPage,
});

const ICONS: Record<Activity["kind"], React.ComponentType<{ className?: string }>> = {
  login: LogIn,
  purchase: ShoppingBag,
  download: Download,
  wishlist: Heart,
  profile: UserCog,
  security: ShieldCheck,
};

const TONE: Record<Activity["kind"], string> = {
  login: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  purchase: "bg-primary/10 text-primary",
  download: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  wishlist: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  profile: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  security: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
};

function ActivityPage() {
  return (
    <div className="space-y-5">
      <Breadcrumbs items={[{ label: "Dashboard", to: "/dashboard" }, { label: "Activity" }]} />
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Activity Timeline</h1>
        <p className="text-sm text-muted-foreground">
          A chronological view of your account events.
        </p>
      </header>

      <Card className="p-6">
        <ol className="relative space-y-5 pl-8">
          <span className="absolute left-[14px] top-2 bottom-2 w-px bg-border" aria-hidden />
          {activityFeed.map((a) => {
            const Icon = ICONS[a.kind];
            return (
              <li key={a.id} className="relative">
                <span
                  className={cn(
                    "absolute -left-6 flex h-7 w-7 items-center justify-center rounded-full ring-4 ring-background",
                    TONE[a.kind],
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm font-medium">{a.label}</p>
                <p className="text-xs text-muted-foreground">{new Date(a.at).toLocaleString()}</p>
              </li>
            );
          })}
        </ol>
      </Card>
    </div>
  );
}
