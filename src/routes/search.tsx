import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, FileText, HelpCircle, Bell, Sparkles } from "lucide-react";
import { ContentShell } from "@/components/content-shell";
import { articles, faqGroups, announcements, releaseNotes } from "@/lib/content-data";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search — Lumakara Store" },
      {
        name: "description",
        content: "Search articles, FAQs, announcements, and release notes across Lumakara Store.",
      },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: "/search" }],
  }),
  component: SearchPage,
});

type Result = {
  kind: "article" | "faq" | "announcement" | "release";
  title: string;
  text: string;
  to: string;
  params?: Record<string, string>;
};

function SearchPage() {
  const [q, setQ] = useState("");

  const results = useMemo<Result[]>(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    const res: Result[] = [];
    articles.forEach((a) => {
      if (
        a.title.toLowerCase().includes(term) ||
        a.excerpt.toLowerCase().includes(term) ||
        a.tags.some((t) => t.toLowerCase().includes(term))
      ) {
        res.push({
          kind: "article",
          title: a.title,
          text: a.excerpt,
          to: "/blog/$slug",
          params: { slug: a.slug },
        });
      }
    });
    faqGroups.forEach((g) => {
      g.items.forEach((it) => {
        if (it.q.toLowerCase().includes(term) || it.a.toLowerCase().includes(term)) {
          res.push({ kind: "faq", title: it.q, text: it.a, to: "/faq" });
        }
      });
    });
    announcements.forEach((a) => {
      if (a.title.toLowerCase().includes(term) || a.summary.toLowerCase().includes(term)) {
        res.push({ kind: "announcement", title: a.title, text: a.summary, to: "/announcements" });
      }
    });
    releaseNotes.forEach((r) => {
      if (r.version.includes(term) || r.highlights.some((h) => h.toLowerCase().includes(term))) {
        res.push({
          kind: "release",
          title: `v${r.version}`,
          text: r.highlights.join(" · "),
          to: "/releases",
        });
      }
    });
    return res.slice(0, 40);
  }, [q]);

  const iconMap = {
    article: FileText,
    faq: HelpCircle,
    announcement: Bell,
    release: Sparkles,
  };

  return (
    <ContentShell
      crumbs={[{ label: "Search" }]}
      eyebrow="Find anything"
      title="Global content search"
      description="Search across articles, FAQs, announcements, and release notes in one place."
    >
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search articles, FAQs, updates…"
          className="w-full rounded-full border border-border bg-card py-3 pl-11 pr-4 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {q.trim() === "" ? (
        <p className="mt-10 rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          Start typing to search everything on Lumakara.
        </p>
      ) : results.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-border p-10 text-center">
          <p className="text-sm font-medium">No results for "{q}"</p>
          <p className="mt-1 text-xs text-muted-foreground">Try a different keyword or spelling.</p>
        </div>
      ) : (
        <ul className="mt-8 space-y-2">
          {results.map((r, i) => {
            const Icon = iconMap[r.kind];
            return (
              <li key={i}>
                <Link
                  to={r.to}
                  params={r.params}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-card px-5 py-4 lift"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold">{r.title}</p>
                      <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-secondary-foreground">
                        {r.kind}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{r.text}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </ContentShell>
  );
}
