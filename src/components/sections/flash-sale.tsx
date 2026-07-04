import { Flame, Zap } from "lucide-react";
import { pad, useCountdown } from "@/hooks/use-countdown";
import { flashSaleProducts } from "@/lib/home-data";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";

export function FlashSaleSection() {
  const endsAt = new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString();
  const c = useCountdown(endsAt);

  return (
    <section className="container-app py-10 md:py-14">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:flex-wrap sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-destructive text-destructive-foreground shadow-md">
            <Flame className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-2xl font-semibold tracking-tight sm:text-3xl">
              Flash Sale
            </h2>
            <p className="truncate text-xs text-muted-foreground sm:text-sm">
              Limited time · handpicked bundles
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {c && (
            <div className="flex items-center gap-1 font-mono">
              {[
                { l: "H", v: c.hours + c.days * 24 },
                { l: "M", v: c.minutes },
                { l: "S", v: c.seconds },
              ].map((t, i, arr) => (
                <div key={t.l} className="flex items-center">
                  <span className="grid h-10 min-w-[42px] place-items-center rounded-xl bg-brand-900 px-2 text-base font-bold text-brand-100 tabular-nums shadow-sm dark:bg-brand-100 dark:text-brand-900">
                    {pad(t.v)}
                  </span>
                  {i < arr.length - 1 && (
                    <span className="mx-0.5 text-base font-bold text-muted-foreground">:</span>
                  )}
                </div>
              ))}
            </div>
          )}
          <Button variant="ghost" className="hidden rounded-full sm:inline-flex" size="sm">
            View all <Zap className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Horizontal snap carousel on mobile, grid on desktop */}
      <div className="mt-6 -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-6">
        {flashSaleProducts.map((p) => (
          <div
            key={p.id}
            className="w-[70vw] shrink-0 snap-start sm:w-auto"
          >
            <ProductCard product={p} compact />
          </div>
        ))}
      </div>
    </section>
  );
}
