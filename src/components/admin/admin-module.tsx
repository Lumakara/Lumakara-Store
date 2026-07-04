import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { AdminPageHeader } from "@/components/admin/admin-primitives";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

/**
 * Generic scaffold used by many admin modules that share a similar
 * "table of X + configuration + placeholder statistics" shape.
 * Route files import this and configure it, so each module still has
 * its own file/URL, its own head(), and dedicated backend integration
 * points — but visual consistency is enforced in one place.
 */
export function AdminModulePage({
  title,
  description,
  actions,
  stats,
  sections,
  children,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  stats?: { label: string; value: string | number; hint?: string }[];
  sections?: {
    title: string;
    description?: string;
    items: { label: string; hint?: string; badge?: string }[];
  }[];
  children?: ReactNode;
}) {
  return (
    <div className="space-y-6">
      <AdminPageHeader title={title} description={description} actions={actions} />
      {stats && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <Card key={s.label} className="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                {s.label}
              </p>
              <p className="mt-1 text-xl font-bold tabular-nums">{s.value}</p>
              {s.hint && <p className="mt-0.5 text-xs text-muted-foreground">{s.hint}</p>}
            </Card>
          ))}
        </div>
      )}
      {children}
      {sections?.map((section) => (
        <Card key={section.title} className="p-5">
          <div className="mb-3">
            <h2 className="text-sm font-semibold">{section.title}</h2>
            {section.description && (
              <p className="mt-0.5 text-xs text-muted-foreground">{section.description}</p>
            )}
          </div>
          <ul className="divide-y">
            {section.items.map((it) => (
              <li key={it.label} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{it.label}</p>
                  {it.hint && <p className="mt-0.5 text-xs text-muted-foreground">{it.hint}</p>}
                </div>
                <div className="flex items-center gap-2">
                  {it.badge && (
                    <Badge variant="secondary" className="text-[10px]">
                      {it.badge}
                    </Badge>
                  )}
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}

/**
 * Very small route helper — produces a placeholder module used by admin
 * subroutes where the primary interaction lives in the shared shell.
 */
export function makeSimpleModule(config: {
  title: string;
  description?: string;
  stats?: { label: string; value: string | number; hint?: string }[];
  sections?: {
    title: string;
    description?: string;
    items: { label: string; hint?: string; badge?: string }[];
  }[];
  primaryAction?: string;
  learnMoreHref?: string;
}) {
  return function Component() {
    return (
      <AdminModulePage
        title={config.title}
        description={config.description}
        actions={
          <>
            {config.learnMoreHref && (
              <Button variant="outline" size="sm" asChild>
                <Link to={config.learnMoreHref as "/admin"}>Docs</Link>
              </Button>
            )}
            {config.primaryAction && <Button size="sm">{config.primaryAction}</Button>}
          </>
        }
        stats={config.stats}
        sections={config.sections}
      >
        <Card className={cn("p-6 text-sm text-muted-foreground")}>
          Configure this module. All actions are wired to placeholder handlers and ready for backend
          integration.
        </Card>
      </AdminModulePage>
    );
  };
}
