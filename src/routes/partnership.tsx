import { createFileRoute, Link } from "@tanstack/react-router";
import { Handshake, TrendingUp, Building2 } from "lucide-react";
import { ContentShell } from "@/components/content-shell";

export const Route = createFileRoute("/partnership")({
  head: () => ({
    meta: [
      { title: "Partnership — Lumakara Store" },
      {
        name: "description",
        content: "Partner with Lumakara Store — from tech integrations to co-marketing campaigns.",
      },
      { property: "og:title", content: "Partner with Lumakara" },
      { property: "og:description", content: "Tech, sellers, and marketing partnerships." },
    ],
    links: [{ rel: "canonical", href: "/partnership" }],
  }),
  component: PartnershipPage,
});

const tracks = [
  {
    Icon: Building2,
    title: "Sellers",
    text: "Publish your premium templates, tools, or services to a curated audience.",
  },
  {
    Icon: Handshake,
    title: "Tech partners",
    text: "Integrate your platform with Lumakara. Preferred listing and co-marketing.",
  },
  {
    Icon: TrendingUp,
    title: "Marketing",
    text: "Co-branded campaigns, sponsored content, and community events.",
  },
];

function PartnershipPage() {
  return (
    <ContentShell
      crumbs={[{ label: "Partnership" }]}
      eyebrow="Let's build together"
      title="Partner with Lumakara"
      description="We work with makers, platforms, and studios to grow the digital marketplace. Explore the tracks below."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {tracks.map(({ Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-border bg-card p-6 lift">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </span>
            <p className="mt-4 text-base font-semibold">{title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-border bg-card p-6">
        <p className="text-sm text-muted-foreground">
          Ready to talk? We reply within one business day.
        </p>
        <Link
          to="/contact"
          className="press inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Start a conversation
        </Link>
      </div>
    </ContentShell>
  );
}
