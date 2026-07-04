import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, Sparkles } from "lucide-react";
import { ContentShell } from "@/components/content-shell";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Lumakara Store" },
      {
        name: "description",
        content:
          "Join the Lumakara team — we're a small, distributed group building a premium digital marketplace.",
      },
      { property: "og:title", content: "Careers at Lumakara" },
      { property: "og:description", content: "Open roles and life at Lumakara." },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: CareersPage,
});

function CareersPage() {
  return (
    <ContentShell
      crumbs={[{ label: "Careers" }]}
      eyebrow="Join us"
      title="Build the future of digital commerce"
      description="We're a small, distributed team obsessed with craft. Open roles will land here soon."
    >
      <div className="rounded-3xl border border-border bg-card p-8 text-center md:p-14">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary">
          <Briefcase className="h-6 w-6" />
        </span>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight">No open roles right now</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          We hire deliberately. When new roles open up, they'll appear here. In the meantime, feel
          free to send us a hello.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link
            to="/contact"
            className="press inline-flex items-center gap-1 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            <Sparkles className="h-4 w-4" /> Send a hello
          </Link>
          <Link
            to="/about"
            className="press inline-flex items-center rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary"
          >
            Learn more about us
          </Link>
        </div>
      </div>
    </ContentShell>
  );
}
