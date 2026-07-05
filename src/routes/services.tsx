import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Globe,
  MessageCircle,
  Server,
  Plug,
  PenTool,
  Wrench,
  Search,
  Clock,
  Star,
  ArrowRight,
  BadgeCheck,
  Package,
  type LucideIcon,
} from "lucide-react";

import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";
import { AppFooter } from "@/components/sections/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { services, formatRupiah, serviceCategories } from "@/lib/home-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      { title: "Professional services — Lumakara Store" },
      {
        name: "description",
        content:
          "Hire vetted teams for website development, WhatsApp bots, VPS setup, API integration, UI/UX design, and maintenance.",
      },
      { property: "og:title", content: "Professional services — Lumakara Store" },
      {
        property: "og:description",
        content: "Vetted professional teams to build, ship, and maintain your product.",
      },
    ],
  }),
});

const iconMap: Record<string, LucideIcon> = {
  Globe,
  MessageCircle,
  Server,
  Plug,
  PenTool,
  Wrench,
};

// Extra service metadata for the discovery listing.
const serviceMeta: Record<
  string,
  { rating: number; orders: number; popularity: number; verified: boolean }
> = {
  s1: { rating: 4.9, orders: 128, popularity: 96, verified: true },
  s2: { rating: 4.8, orders: 84, popularity: 78, verified: true },
  s3: { rating: 4.9, orders: 210, popularity: 88, verified: true },
  s4: { rating: 4.7, orders: 62, popularity: 65, verified: false },
  s5: { rating: 5.0, orders: 74, popularity: 92, verified: true },
  s6: { rating: 4.8, orders: 340, popularity: 84, verified: true },
};

function ServicesPage() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    return services.filter((s) => {
      if (q && !(s.title + " " + s.description).toLowerCase().includes(q.toLowerCase()))
        return false;
      return true;
    });
  }, [q]);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <AppHeader />

      <main className="container-app pt-6 pb-16">
        <Breadcrumbs items={[{ label: "Services" }]} />

        <div className="mt-4 max-w-2xl">
          <div className="text-xs font-medium uppercase tracking-widest text-primary/80">
            Professional services
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tighter sm:text-4xl">
            Ship your idea. We handle the rest.
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Vetted teams for web, bots, infra, design, and maintenance — contracts, milestones, and
            receipts included.
          </p>
        </div>

        {/* Search + category */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search services…"
              className="h-11 w-full rounded-full border border-input bg-muted/50 pl-10 pr-4 text-sm outline-none transition-all focus:border-ring focus:bg-background focus:ring-2 focus:ring-ring/20"
            />
          </div>
        </div>

        {/* Category chips */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["All", ...serviceCategories].map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                "press rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
                category === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-primary/40",
              )}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Service list */}
        <p className="mt-6 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{filtered.length}</span> services
          available
        </p>

        {filtered.length === 0 ? (
          <div className="mt-6 flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/50 py-16 text-center">
            <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-800 dark:text-brand-100">
              <Package className="h-6 w-6" />
            </div>
            <h3 className="text-base font-semibold">No services match your search</h3>
            <Button
              className="press mt-5 rounded-full"
              onClick={() => {
                setQ("");
                setCategory("All");
              }}
            >
              Reset
            </Button>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {filtered.map((s, i) => {
              const Icon = iconMap[s.icon] ?? Globe;
              const m = serviceMeta[s.id];
              return (
                <Reveal key={s.id} delay={i * 50}>
                  <article
                    className={cn(
                      "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 lift",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-800 text-brand-100 shadow-sm transition-transform duration-300 group-hover:scale-110 dark:bg-brand-100 dark:text-brand-800"
                        style={{ transitionTimingFunction: "var(--ease-spring)" }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      {m?.verified && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-[10px] font-semibold text-primary">
                          <BadgeCheck className="h-3 w-3" /> Verified
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 text-base font-semibold tracking-tight">{s.title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
                      {s.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3 fill-warning text-warning" />
                        <span className="font-semibold text-foreground">
                          {m?.rating.toFixed(1) ?? "5.0"}
                        </span>
                      </span>
                      <span>·</span>
                      <span>{m?.orders ?? 0} orders</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {s.eta}
                      </span>
                    </div>

                    {/* Popularity bar */}
                    <div className="mt-4">
                      <div className="mb-1 flex items-center justify-between text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                        <span>Popularity</span>
                        <span className="text-primary">{m?.popularity ?? 60}%</span>
                      </div>
                      <div className="relative h-1.5 overflow-hidden rounded-full bg-secondary">
                        <div
                          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary to-accent"
                          style={{ width: `${m?.popularity ?? 60}%` }}
                        />
                      </div>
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
                      <div className="flex items-center gap-1.5">
                        <Button size="sm" variant="outline" className="press rounded-full" onClick={() => toast.info("Service details coming soon", { description: "Demo mode." })}>
                          Details
                        </Button>
                        <Button size="sm" className="press rounded-full" onClick={() => toast.info("Inquiry sent", { description: "Demo mode — our team will contact you." })}>
                          Inquire <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </main>

      <AppFooter />
      <div className="h-20 md:hidden" aria-hidden />
      <BottomNav />
    </div>
  );
}
