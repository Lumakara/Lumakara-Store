import { Link } from "@tanstack/react-router";
import {
  LayoutTemplate,
  Sparkles,
  Palette,
  Code2,
  Bot,
  PenTool,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { categories } from "@/lib/home-data";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  LayoutTemplate,
  Sparkles,
  Palette,
  Code2,
  Bot,
  PenTool,
};

export function CategoriesSection() {
  return (
    <section className="container-app py-10 md:py-14">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="mb-2 text-xs font-medium uppercase tracking-widest text-primary/80">
            Browse
          </div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Explore categories
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map((c, i) => {
          const Icon = iconMap[c.icon] ?? Sparkles;
          return (
            <Reveal key={c.id} delay={i * 50}>
              <Link
                to="/"
                className={cn(
                  "group press flex h-full flex-col rounded-2xl border border-border bg-card p-4 lift",
                )}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={cn(
                      "grid h-11 w-11 place-items-center rounded-xl transition-all group-hover:scale-110",
                      c.kind === "service"
                        ? "bg-brand-800 text-brand-100 dark:bg-brand-100 dark:text-brand-800"
                        : "bg-brand-100 text-brand-800 dark:bg-brand-800 dark:text-brand-100",
                    )}
                    style={{ transitionTimingFunction: "var(--ease-spring)" }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </div>
                <h3 className="mt-4 text-sm font-semibold">{c.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                  {c.description}
                </p>
                <div className="mt-3 text-[11px] font-medium text-primary">
                  {c.count} items
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
