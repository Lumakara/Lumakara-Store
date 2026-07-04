import { createFileRoute } from "@tanstack/react-router";
import { Bell, Sparkles, AlertCircle, Calendar, Tag } from "lucide-react";
import { ContentShell } from "@/components/content-shell";
import { Reveal } from "@/components/reveal";
import { announcements, type Announcement } from "@/lib/content-data";

export const Route = createFileRoute("/announcements")({
  head: () => ({
    meta: [
      { title: "Announcements — Lumakara Store" },
      {
        name: "description",
        content: "Platform updates, product news, and important notices from Lumakara Store.",
      },
      { property: "og:title", content: "Lumakara Announcements" },
      { property: "og:description", content: "Platform updates and notices." },
    ],
    links: [{ rel: "canonical", href: "/announcements" }],
  }),
  component: AnnouncementsPage,
});

const iconFor: Record<Announcement["type"], typeof Bell> = {
  release: Sparkles,
  notice: AlertCircle,
  event: Calendar,
  promotion: Tag,
};

function AnnouncementsPage() {
  return (
    <ContentShell
      crumbs={[{ label: "Announcements" }]}
      eyebrow="What's happening"
      title="Announcements"
      description="Product releases, upcoming events, and important platform notices."
    >
      <div className="rounded-3xl border border-border bg-card">
        {announcements.map((a, i) => {
          const Icon = iconFor[a.type];
          return (
            <Reveal key={a.id} delay={i * 60}>
              <div className={i !== 0 ? "border-t border-border p-6" : "p-6"}>
                <div className="flex items-start gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold">{a.title}</p>
                      <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-secondary-foreground">
                        {a.type}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{a.date}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{a.summary}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </ContentShell>
  );
}
