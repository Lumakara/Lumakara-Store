import { useEffect, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { banners } from "@/lib/home-data";
import { useCountdown, pad } from "@/hooks/use-countdown";

function BannerCountdown({ iso }: { iso: string }) {
  const c = useCountdown(iso);
  if (!c) return null;
  return (
    <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-background/15 px-3 py-1.5 font-mono text-sm text-white backdrop-blur">
      <span className="text-[10px] font-medium uppercase tracking-widest opacity-80">
        Ends in
      </span>
      <span className="font-semibold tabular-nums">
        {pad(c.hours + c.days * 24)}:{pad(c.minutes)}:{pad(c.seconds)}
      </span>
    </div>
  );
}

export function HeroCarousel() {
  const [ref, api] = useEmblaCarousel(
    { loop: true, align: "start", duration: 30 },
    [Autoplay({ delay: 6000, stopOnInteraction: false })],
  );
  const [selected, setSelected] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSel = () => {
      setSelected(api.selectedScrollSnap());
      setProgress(0);
    };
    onSel();
    api.on("select", onSel);
    return () => {
      api.off("select", onSel);
    };
  }, [api]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 100 / 60));
    }, 100);
    return () => window.clearInterval(id);
  }, [selected]);

  return (
    <section className="container-app pt-6 md:pt-8">
      <div ref={ref} className="overflow-hidden rounded-3xl">
        <div className="flex">
          {banners.map((b, i) => (
            <div key={i} className="min-w-0 flex-[0_0_100%] pr-3 last:pr-0">
              <div
                className="relative overflow-hidden rounded-3xl p-8 sm:p-12 md:p-16 min-h-[360px] md:min-h-[440px] flex flex-col justify-end"
                style={{
                  background: `linear-gradient(135deg, ${b.hue[0]}, ${b.hue[1]})`,
                }}
              >
                {/* Parallax decorative blobs */}
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/10 blur-3xl transition-transform duration-1000"
                  style={{
                    transitionTimingFunction: "var(--ease-apple)",
                    transform: selected === i ? "translate(0,0)" : "translate(40px, -20px)",
                  }}
                />
                <div
                  className="pointer-events-none absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-white/5 blur-3xl transition-transform duration-1000"
                  style={{
                    transitionTimingFunction: "var(--ease-apple)",
                    transform: selected === i ? "translate(0,0)" : "translate(-30px, 20px)",
                  }}
                />

                <div className="relative max-w-xl text-white">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-widest backdrop-blur">
                    {b.eyebrow}
                  </div>
                  <h2 className="text-balance text-3xl font-semibold tracking-tighter sm:text-4xl md:text-5xl">
                    {b.title}
                  </h2>
                  <p className="mt-3 max-w-md text-balance text-sm text-white/85 sm:text-base">
                    {b.subtitle}
                  </p>
                  {b.countdownTo && <BannerCountdown iso={b.countdownTo} />}
                  <div className="mt-6">
                    <Button
                      size="lg"
                      className="press h-11 rounded-full bg-white px-5 text-sm font-semibold text-brand-800 hover:bg-white/90"
                    >
                      {b.cta} <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress indicators */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => api?.scrollTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={cn(
              "relative h-1.5 overflow-hidden rounded-full bg-secondary transition-all",
              i === selected ? "w-10" : "w-6 hover:bg-muted-foreground/30",
            )}
          >
            {i === selected && (
              <span
                className="absolute inset-y-0 left-0 bg-primary"
                style={{ width: `${progress}%` }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
