import {
  ShieldCheck,
  Zap,
  BadgeCheck,
  Headphones,
  Sparkles,
  Gem,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/reveal";

const items: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: ShieldCheck,
    title: "Secure transactions",
    text: "End-to-end encrypted payments and buyer protection on every purchase.",
  },
  {
    icon: Zap,
    title: "Instant delivery",
    text: "Digital products land in your inbox within seconds. Zero waiting.",
  },
  {
    icon: BadgeCheck,
    title: "Verified products",
    text: "Every listing is reviewed by the Lumakara curation team.",
  },
  {
    icon: Headphones,
    title: "Responsive support",
    text: "Real humans, real replies — 7 days a week across time zones.",
  },
  {
    icon: Sparkles,
    title: "Trusted services",
    text: "Professional teams with track record. Contracts, milestones, receipts.",
  },
  {
    icon: Gem,
    title: "Premium experience",
    text: "Every pixel and micro-interaction crafted like an Apple product.",
  },
];

export function WhyChoose() {
  return (
    <section className="container-app py-10 md:py-14">
      <div className="mb-6 text-center">
        <div className="mb-2 text-xs font-medium uppercase tracking-widest text-primary/80">
          Why Lumakara
        </div>
        <h2 className="mx-auto max-w-2xl text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
          Built for people who care about the details.
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 50}>
            <div className="group flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-5 lift">
              <div
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-800 transition-transform duration-300 group-hover:scale-110 dark:bg-brand-800 dark:text-brand-100"
                style={{ transitionTimingFunction: "var(--ease-spring)" }}
              >
                <it.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold">{it.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{it.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
