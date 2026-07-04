import { createFileRoute, Link } from "@tanstack/react-router";
import { DollarSign, Users, Zap } from "lucide-react";
import { ContentShell } from "@/components/content-shell";

export const Route = createFileRoute("/affiliate")({
  head: () => ({
    meta: [
      { title: "Affiliate Program — Lumakara Store" },
      {
        name: "description",
        content: "Earn recurring rewards by sharing Lumakara Store with your audience.",
      },
      { property: "og:title", content: "Lumakara Affiliate Program" },
      { property: "og:description", content: "Earn recurring rewards by sharing Lumakara." },
    ],
    links: [{ rel: "canonical", href: "/affiliate" }],
  }),
  component: AffiliatePage,
});

const perks = [
  {
    Icon: DollarSign,
    title: "30% commission",
    text: "Recurring on memberships. One-time on digital products & services.",
  },
  {
    Icon: Users,
    title: "Cookie window",
    text: "60-day cookie ensures you get credit for delayed conversions.",
  },
  {
    Icon: Zap,
    title: "Fast payouts",
    text: "Monthly payouts via bank transfer or supported providers.",
  },
];

function AffiliatePage() {
  return (
    <ContentShell
      crumbs={[{ label: "Affiliate" }]}
      eyebrow="Share what you love"
      title="Lumakara Affiliate Program"
      description="Turn your recommendations into a real revenue stream. We handle the tracking, you get paid."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {perks.map(({ Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-border bg-card p-6 lift">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </span>
            <p className="mt-4 text-base font-semibold">{title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-3xl border border-border bg-card p-8 text-center">
        <h2 className="text-2xl font-semibold tracking-tight">Applications open soon</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          The affiliate portal is launching this quarter. Sign in and enable notifications to be
          first in line.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link
            to="/register"
            className="press inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Create an account
          </Link>
          <Link
            to="/contact"
            className="press inline-flex items-center rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold hover:bg-secondary"
          >
            Talk to us first
          </Link>
        </div>
      </div>
    </ContentShell>
  );
}
