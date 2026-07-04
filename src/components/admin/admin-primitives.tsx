import type { ReactNode } from "react";
import { AnimatedCounter } from "@/components/animated-counter";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

export function AdminStatCard({
  label,
  value,
  prefix,
  suffix,
  delta,
  icon: Icon,
  tone = "brand",
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta?: number;
  icon?: React.ComponentType<{ className?: string }>;
  tone?: "brand" | "accent" | "warn" | "danger" | "success";
}) {
  const positive = (delta ?? 0) >= 0;
  const toneClass =
    tone === "warn"
      ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
      : tone === "danger"
        ? "bg-destructive/10 text-destructive"
        : tone === "success"
          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          : tone === "accent"
            ? "bg-primary/10 text-primary"
            : "bg-primary/10 text-primary";

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          {label}
        </p>
        {Icon && (
          <span className={cn("grid h-8 w-8 place-items-center rounded-lg", toneClass)}>
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>
      <p className="mt-2 text-2xl font-bold tabular-nums">
        {prefix}
        <AnimatedCounter value={value} />
        {suffix}
      </p>
      {typeof delta === "number" && (
        <p
          className={cn(
            "mt-1 flex items-center gap-1 text-xs font-medium",
            positive ? "text-emerald-600 dark:text-emerald-400" : "text-destructive",
          )}
        >
          {positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {positive ? "+" : ""}
          {delta}% vs last period
        </p>
      )}
    </Card>
  );
}

export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:flex-wrap sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h1 className="truncate text-2xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}
