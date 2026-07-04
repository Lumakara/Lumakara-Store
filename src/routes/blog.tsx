import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Calendar, User, Bookmark, ImageIcon, ArrowRight, Eye } from "lucide-react";
import { ContentShell } from "@/components/content-shell";
import { Reveal } from "@/components/reveal";
import { articles, authors, blogCategories, articleUrl } from "@/lib/content-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Lumakara Store" },
      {
        name: "description",
        content:
          "Tutorials, updates, and insights from the Lumakara team on design, engineering, and shipping premium digital products.",
      },
      { property: "og:title", content: "Lumakara Blog" },
      {
        property: "og:description",
        content: "Editorial content from Lumakara — design, engineering, and shipping.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogHome,
});

type Sort = "latest" | "oldest" | "popular" | "viewed" | "recommended";

function BlogHome() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string | "All">("All");
  const [sort, setSort] = useState<Sort>("latest");
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>({});

  const featured = articles.find((a) => a.featured) ?? articles[0];

  const suggestions = useMemo(() => {
    if (!q.trim()) return [];
    const term = q.toLowerCase();
    return articles
      .filter((a) => a.title.toLowerCase().includes(term) || a.excerpt.toLowerCase().includes(term))
      .slice(0, 5);
  }, [q]);

  const filtered = useMemo(() => {
    let list = articles.filter((a) => a.slug !== featured.slug);
    if (cat !== "All") list = list.filter((a) => a.category === cat);
    if (q.trim()) {
      const term = q.toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(term) ||
          a.excerpt.toLowerCase().includes(term) ||
          a.tags.some((t) => t.toLowerCase().includes(term)),
      );
    }
    switch (sort) {
      case "latest":
        list = [...list].sort((a, b) => (a.date < b.date ? 1 : -1));
        break;
      case "oldest":
        list = [...list].sort((a, b) => (a.date > b.date ? 1 : -1));
        break;
      case "popular":
      case "viewed":
        list = [...list].sort((a, b) => b.views - a.views);
        break;
      case "recommended":
        list = [...list].sort(
          (a, b) => b.views * (b.featured ? 2 : 1) - a.views * (a.featured ? 2 : 1),
        );
        break;
    }
    return list;
  }, [cat, sort, q, featured.slug]);

  function toggleBookmark(slug: string) {
    setBookmarks((b) => {
      const next = { ...b, [slug]: !b[slug] };
      toast.success(next[slug] ? "Saved to your reading list" : "Removed from reading list");
      return next;
    });
  }

  return (
    <ContentShell
      crumbs={[{ label: "Blog" }]}
      eyebrow="Journal"
      title="Insights from Lumakara"
      description="Tutorials, product news, and thoughtful writing on design, engineering, and the craft of digital products."
      wide
    >
      {/* Featured */}
      <Reveal>
        <Link
          to="/blog/$slug"
          params={{ slug: featured.slug }}
          className="group relative grid overflow-hidden rounded-3xl border border-border bg-card lift md:grid-cols-2"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-brand-100 to-brand-400/40 dark:from-brand-800 dark:to-brand-900 md:aspect-auto">
            <div
              className="absolute inset-0 grid place-items-center text-brand-700/40 transition-transform duration-500 group-hover:scale-105 dark:text-brand-100/30"
              style={{ transitionTimingFunction: "var(--ease-apple)" }}
            >
              <ImageIcon className="h-14 w-14" strokeWidth={1.2} />
            </div>
            <span className="absolute left-4 top-4 rounded-full bg-background/90 px-2.5 py-1 text-[10px] font-semibold text-primary shadow-sm backdrop-blur">
              Featured · {featured.category}
            </span>
          </div>
          <div className="flex flex-col justify-center p-6 md:p-10">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{featured.title}</h2>
            <p className="mt-3 text-sm text-muted-foreground md:text-base">{featured.excerpt}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <User className="h-3 w-3" /> {authors[featured.authorId].name}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3 w-3" /> {featured.date}
              </span>
              <span>· {featured.readTime} read</span>
              <span className="inline-flex items-center gap-1">
                <Eye className="h-3 w-3" /> {featured.views.toLocaleString()}
              </span>
            </div>
            <div className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-all group-hover:gap-2">
              Read article <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </Link>
      </Reveal>

      {/* Search + filters */}
      <div className="mt-10 space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search articles, topics, tags…"
            className="w-full rounded-full border border-border bg-card py-3 pl-11 pr-4 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          {suggestions.length > 0 && (
            <div className="absolute z-10 mt-2 w-full overflow-hidden rounded-2xl border border-border bg-popover shadow-lg animate-[fade-up_0.2s_var(--ease-apple)]">
              {suggestions.map((s) => (
                <Link
                  key={s.slug}
                  to="/blog/$slug"
                  params={{ slug: s.slug }}
                  className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm hover:bg-secondary"
                >
                  <span className="truncate">{s.title}</span>
                  <span className="text-xs text-muted-foreground">{s.category}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <CategoryChip active={cat === "All"} onClick={() => setCat("All")}>
            All
          </CategoryChip>
          {blogCategories.map((c) => (
            <CategoryChip key={c} active={cat === c} onClick={() => setCat(c)}>
              {c}
            </CategoryChip>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">{filtered.length} articles</p>
          <div className="inline-flex items-center gap-2 text-xs">
            <label htmlFor="sort" className="text-muted-foreground">
              Sort
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="latest">Latest</option>
              <option value="oldest">Oldest</option>
              <option value="popular">Most Popular</option>
              <option value="viewed">Most Viewed</option>
              <option value="recommended">Recommended</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-border p-10 text-center">
          <p className="text-sm font-medium">No articles match your search</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Try clearing filters or a different keyword.
          </p>
          <button
            onClick={() => {
              setQ("");
              setCat("All");
            }}
            className="press mt-4 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold hover:bg-secondary"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((a, i) => (
            <Reveal key={a.slug} delay={i * 60}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card lift">
                <Link
                  to="/blog/$slug"
                  params={{ slug: a.slug }}
                  className="relative block aspect-[16/10] overflow-hidden bg-gradient-to-br from-brand-100 to-brand-400/40 dark:from-brand-800 dark:to-brand-900"
                >
                  <div
                    className="absolute inset-0 grid place-items-center text-brand-700/40 transition-transform duration-500 group-hover:scale-105 dark:text-brand-100/30"
                    style={{ transitionTimingFunction: "var(--ease-apple)" }}
                  >
                    <ImageIcon className="h-10 w-10" strokeWidth={1.5} />
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[10px] font-semibold text-primary shadow-sm backdrop-blur">
                    {a.category}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <Link to="/blog/$slug" params={{ slug: a.slug }}>
                    <h3 className="line-clamp-2 text-base font-semibold leading-snug tracking-tight">
                      {a.title}
                    </h3>
                  </Link>
                  <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">{a.excerpt}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <User className="h-3 w-3" /> {authors[a.authorId].name}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {a.date}
                    </span>
                    <span>· {a.readTime}</span>
                    <span className="inline-flex items-center gap-1">
                      <Eye className="h-3 w-3" /> {a.views.toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <Link
                      to="/blog/$slug"
                      params={{ slug: a.slug }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-all hover:gap-2"
                    >
                      Read more <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      onClick={() => toggleBookmark(a.slug)}
                      aria-pressed={!!bookmarks[a.slug]}
                      className={cn(
                        "press grid h-8 w-8 place-items-center rounded-full border border-border transition-all",
                        bookmarks[a.slug]
                          ? "bg-primary text-primary-foreground"
                          : "bg-background text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <Bookmark
                        className={cn(
                          "h-4 w-4 transition-transform",
                          bookmarks[a.slug] && "fill-current scale-110",
                        )}
                      />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </ContentShell>
  );
}

function CategoryChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "press rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
        active
          ? "border-primary bg-primary text-primary-foreground shadow-sm"
          : "border-border bg-background text-muted-foreground hover:text-foreground",
      )}
      style={{ transitionTimingFunction: "var(--ease-apple)", transitionDuration: "200ms" }}
    >
      {children}
    </button>
  );
}
