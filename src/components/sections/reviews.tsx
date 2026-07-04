import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, BadgeCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { reviews } from "@/lib/home-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ReviewsSection() {
  const [ref, api] = useEmblaCarousel(
    { loop: true, align: "start", slidesToScroll: 1 },
    [Autoplay({ delay: 5000, stopOnInteraction: true })],
  );
  const [sel, setSel] = useState(0);

  useEffect(() => {
    if (!api) return;
    const on = () => setSel(api.selectedScrollSnap());
    on();
    api.on("select", on);
    return () => {
      api.off("select", on);
    };
  }, [api]);

  return (
    <section className="container-app py-10 md:py-14">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="mb-2 text-xs font-medium uppercase tracking-widest text-primary/80">
            Loved by makers
          </div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            What customers say
          </h2>
        </div>
        <div className="hidden gap-1 sm:flex">
          <Button
            size="icon"
            variant="outline"
            aria-label="Previous"
            className="press rounded-full"
            onClick={() => api?.scrollPrev()}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="outline"
            aria-label="Next"
            className="press rounded-full"
            onClick={() => api?.scrollNext()}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div ref={ref} className="overflow-hidden">
        <div className="flex">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="min-w-0 flex-[0_0_85%] pr-3 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
            >
              <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                <div className="mb-3 flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className={cn(
                        "h-4 w-4",
                        s < Math.floor(r.rating)
                          ? "fill-warning text-warning"
                          : "text-muted",
                      )}
                    />
                  ))}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-foreground">
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-700 to-brand-400 text-sm font-bold text-white">
                    {r.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-sm font-semibold">{r.name}</span>
                      {r.verified && (
                        <BadgeCheck className="h-3.5 w-3.5 text-primary" />
                      )}
                    </div>
                    <div className="truncate text-xs text-muted-foreground">
                      {r.role}
                    </div>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-1.5">
        {reviews.map((_, i) => (
          <button
            key={i}
            onClick={() => api?.scrollTo(i)}
            aria-label={`Review ${i + 1}`}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === sel ? "w-8 bg-primary" : "w-2 bg-muted",
            )}
          />
        ))}
      </div>
    </section>
  );
}
