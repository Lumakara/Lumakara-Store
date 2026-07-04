import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, Wrench, Bug } from "lucide-react";
import { ContentShell } from "@/components/content-shell";
import { Reveal } from "@/components/reveal";
import { releaseNotes } from "@/lib/content-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/releases")({
  head: () => ({
    meta: [
      { title: "Release Notes — Lumakara Store" },
      {
        name: "description",
        content: "Every update, improvement, and fix shipped to Lumakara Store.",
      },
      { property: "og:title", content: "Lumakara Release Notes" },
      { property: "og:description", content: "Product changelog and shipped features." },
    ],
    links: [{ rel: "canonical", href: "/releases" }],
  }),
  component: ReleasesPage,
});

const kindMeta = {
  new: {
    Icon: Sparkles,
    label: "New",
    cls: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  },
  improved: {
    Icon: Wrench,
    label: "Improved",
    cls: "bg-primary/10 text-primary border-primary/20",
  },
  fixed: { Icon: Bug, label: "Fixed", cls: "bg-amber-500/10 text-amber-600 border-amber-500/20" },
} as const;

function ReleasesPage() {
  return (
    <ContentShell
      crumbs={[{ label: "Release Notes" }]}
      eyebrow="Changelog"
      title="Release notes"
      description="Every version shipped to Lumakara Store — new features, improvements, and fixes."
    >
      <div className="space-y-8">
        {releaseNotes.map((r, i) => (
          <Reveal key={r.version} delay={i * 60}>
            <article className="rounded-3xl border border-border bg-card p-6 md:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-2xl font-semibold tracking-tight">v{r.version}</h2>
                <p className="text-xs text-muted-foreground">{r.date}</p>
              </div>
              <ul className="mt-3 flex flex-wrap gap-2">
                {r.highlights.map((h) => (
                  <li
                    key={h}
                    className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {h}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 space-y-2.5">
                {r.changes.map((c, j) => {
                  const m = kindMeta[c.kind];
                  return (
                    <li key={j} className="flex items-start gap-3 text-sm">
                      <span
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest",
                          m.cls,
                        )}
                      >
                        <m.Icon className="h-3 w-3" /> {m.label}
                      </span>
                      <span>{c.text}</span>
                    </li>
                  );
                })}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </ContentShell>
  );
}
