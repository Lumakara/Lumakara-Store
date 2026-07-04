import {
  Globe,
  MessageCircle,
  Server,
  Plug,
  PenTool,
  Wrench,
  ArrowRight,
  Clock,
  type LucideIcon,
} from "lucide-react";
import { services, formatRupiah } from "@/lib/home-data";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  MessageCircle,
  Server,
  Plug,
  PenTool,
  Wrench,
};

export function PopularServices() {
  return (
    <section className="container-app py-10 md:py-14">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="mb-2 text-xs font-medium uppercase tracking-widest text-primary/80">
            Services
          </div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Popular professional services
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Hire our team to ship — from websites to bots to full infra.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = iconMap[s.icon] ?? Globe;
          return (
            <Reveal key={s.id} delay={i * 60}>
              <article
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 lift",
                )}
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-800 text-brand-100 shadow-sm transition-transform duration-300 group-hover:scale-110 dark:bg-brand-100 dark:text-brand-800"
                  style={{ transitionTimingFunction: "var(--ease-spring)" }}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {s.description}
                </p>
                <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {s.eta}
                  </span>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                      Starting from
                    </div>
                    <div className="text-lg font-bold text-gradient-brand">
                      {formatRupiah(s.from)}
                    </div>
                  </div>
                  <Button size="sm" className="press rounded-full">
                    Inquire <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
