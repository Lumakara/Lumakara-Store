import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Heart, Zap, Shield, Users } from "lucide-react";
import { ContentShell } from "@/components/content-shell";
import { Reveal } from "@/components/reveal";
import { milestones } from "@/lib/content-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Lumakara Store" },
      {
        name: "description",
        content:
          "Lumakara Store is a premium digital marketplace crafted with care. Learn about our mission, vision, values, and journey.",
      },
      { property: "og:title", content: "About Lumakara" },
      { property: "og:description", content: "A premium digital marketplace, crafted with care." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const values = [
  {
    Icon: Sparkles,
    title: "Craft",
    text: "Every detail is intentional — from a single pixel to a full workflow.",
  },
  {
    Icon: Heart,
    title: "Care",
    text: "We build for the people who use our products, not for vanity metrics.",
  },
  {
    Icon: Zap,
    title: "Speed",
    text: "Fast, thoughtful, and consistent — the way modern software should feel.",
  },
  {
    Icon: Shield,
    title: "Trust",
    text: "Verified sellers, clear policies, and support that actually responds.",
  },
];

function AboutPage() {
  return (
    <ContentShell
      crumbs={[{ label: "About" }]}
      eyebrow="Our story"
      title="Premium digital, crafted with care"
      description="Lumakara Store is a curated marketplace for premium digital products and services — built by a small team obsessed with craft."
      wide
    >
      <Reveal>
        <section className="grid gap-6 rounded-3xl border border-border bg-card p-6 md:p-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary/80">
              Mission
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Help makers ship beautiful products, faster
            </h2>
            <p className="mt-3 text-sm text-muted-foreground md:text-base">
              We equip creators, founders, and teams with premium templates, tools, and services —
              so they can spend their energy on what only they can do.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary/80">
              Vision
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              The most trusted digital marketplace
            </h2>
            <p className="mt-3 text-sm text-muted-foreground md:text-base">
              A marketplace where quality is the default, discovery is delightful, and every
              purchase feels like unboxing an Apple product.
            </p>
          </div>
        </section>
      </Reveal>

      <section className="mt-12">
        <h2 className="mb-6 text-lg font-semibold tracking-tight">What we value</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 60}>
              <div className="h-full rounded-2xl border border-border bg-card p-5 lift">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-3 text-sm font-semibold">{title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="mb-6 text-lg font-semibold tracking-tight">Milestones</h2>
        <ol className="relative space-y-6 border-l border-border pl-6">
          {milestones.map((m, i) => (
            <Reveal key={m.year} delay={i * 80}>
              <li className="relative">
                <span className="absolute -left-[31px] top-1.5 grid h-4 w-4 place-items-center rounded-full border-2 border-background bg-primary" />
                <p className="text-xs font-semibold uppercase tracking-widest text-primary/80">
                  {m.year}
                </p>
                <p className="mt-1 text-base font-semibold">{m.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{m.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="mt-12 rounded-3xl border border-border bg-card p-6 md:p-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary/80">
              <Users className="h-3.5 w-3.5" /> Team
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              A small, distributed team
            </h2>
            <p className="mt-3 text-sm text-muted-foreground md:text-base">
              We're a distributed group of designers, engineers, and operators from across Southeast
              Asia — building the marketplace we wish existed.
            </p>
          </div>
          <Link
            to="/careers"
            className="press inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Join the team
          </Link>
        </div>
      </section>
    </ContentShell>
  );
}
