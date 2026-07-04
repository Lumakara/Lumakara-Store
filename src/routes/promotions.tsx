import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { ContentShell } from "@/components/content-shell";
import { Reveal } from "@/components/reveal";
import { promotions, type Promotion } from "@/lib/content-data";

export const Route = createFileRoute("/promotions")({
  head: () => ({
    meta: [
      { title: "Promotions — Lumakara Store" },
      {
        name: "description",
        content: "Active campaigns, seasonal promotions, and member-only offers at Lumakara Store.",
      },
      { property: "og:title", content: "Lumakara Promotions" },
      { property: "og:description", content: "Active campaigns and offers." },
    ],
    links: [{ rel: "canonical", href: "/promotions" }],
  }),
  component: PromotionsPage,
});

function PromotionsPage() {
  return (
    <ContentShell
      crumbs={[{ label: "Promotions" }]}
      eyebrow="Live now"
      title="Promotion Center"
      description="Everything running at Lumakara right now — vouchers, sales, and exclusive member offers."
      wide
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {promotions.map((p: Promotion, i: number) => (
          <Reveal key={p.id} delay={i * 60}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border p-6 text-primary-foreground lift">
              <div
                aria-hidden
                className="absolute inset-0 -z-10"
                style={{ background: `linear-gradient(135deg, ${p.hue[0]}, ${p.hue[1]})` }}
              />
              <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold backdrop-blur">
                <Sparkles className="h-3 w-3" /> {p.eyebrow}
              </span>
              <h2 className="mt-4 text-xl font-semibold tracking-tight">{p.title}</h2>
              <p className="mt-2 text-sm text-white/85">{p.description}</p>
              <div className="mt-6 flex items-center justify-between text-xs text-white/80">
                <span>Ends {p.expires}</span>
                <Link
                  to="/products"
                  className="press inline-flex items-center gap-1 rounded-full bg-white text-primary px-3.5 py-1.5 text-xs font-semibold"
                >
                  {p.cta}
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </ContentShell>
  );
}
