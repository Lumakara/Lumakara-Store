import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Bookmark, Calendar, Clock, Eye, ImageIcon, ThumbsUp, User } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";
import { AppFooter } from "@/components/sections/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ReadingProgress } from "@/components/reading-progress";
import { SharePanel } from "@/components/share-panel";
import { Reveal } from "@/components/reveal";
import {
  articles,
  authors,
  articleUrl,
  readingProgressForHeadings,
  type ArticleBlock,
} from "@/lib/content-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = articles.find((a) => a.slug === params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Article not found — Lumakara" }, { name: "robots", content: "noindex" }],
      };
    }
    const a = loaderData.article;
    return {
      meta: [
        { title: `${a.title} — Lumakara Blog` },
        { name: "description", content: a.excerpt },
        { property: "og:title", content: a.title },
        { property: "og:description", content: a.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: articleUrl(a.slug) },
        { property: "article:published_time", content: a.date },
        ...(a.updated ? [{ property: "article:modified_time", content: a.updated }] : []),
      ],
      links: [{ rel: "canonical", href: articleUrl(a.slug) }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.excerpt,
            author: { "@type": "Person", name: authors[a.authorId].name },
            datePublished: a.date,
            dateModified: a.updated ?? a.date,
          }),
        },
      ],
    };
  },
  component: ArticlePage,
  notFoundComponent: ArticleNotFound,
});

function ArticleNotFound() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <AppHeader />
      <main className="container-app py-20 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Article not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The article you're looking for may have moved.
        </p>
        <Link
          to="/blog"
          className="press mt-6 inline-flex items-center gap-1 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to blog
        </Link>
      </main>
      <AppFooter />
      <BottomNav />
    </div>
  );
}

function ArticlePage() {
  const { article } = Route.useLoaderData();
  const author = authors[article.authorId];
  const toc = useMemo(() => readingProgressForHeadings(article.content), [article]);
  const [bookmarked, setBookmarked] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(Math.floor(article.views / 50));
  const [tocOpen, setTocOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => {
      let current: string | null = null;
      for (const h of toc) {
        const el = document.getElementById(h.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top < 120) current = h.id;
      }
      setActiveId(current);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [toc]);

  const related = articles
    .filter(
      (a) =>
        a.slug !== article.slug &&
        (a.category === article.category || a.tags.some((t) => article.tags.includes(t))),
    )
    .slice(0, 3);
  const latest = [...articles]
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 3);
  const popular = [...articles]
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => b.views - a.views)
    .slice(0, 3);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <ReadingProgress />
      <AppHeader />
      <main className="animate-[fade-in_0.5s_var(--ease-apple)]">
        <div className="container-app pt-6 md:pt-10">
          <Breadcrumbs
            items={[
              { label: "Blog", to: "/blog" },
              { label: article.category },
              { label: article.title },
            ]}
          />
        </div>

        <article className="container-app mt-6 grid gap-10 pb-16 lg:grid-cols-[minmax(0,1fr)_240px]">
          <div className="min-w-0">
            <header className="max-w-3xl">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary/80">
                {article.category}
              </div>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                {article.title}
              </h1>
              <p className="mt-4 text-base text-muted-foreground md:text-lg">{article.excerpt}</p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                <Link
                  to="/blog/author/$id"
                  params={{ id: author.id }}
                  className="inline-flex items-center gap-2 hover:text-foreground"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {author.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <span className="font-medium text-foreground">{author.name}</span>
                </Link>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {article.date}
                </span>
                {article.updated && (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> Updated {article.updated}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {article.readTime} read
                </span>
                <span className="inline-flex items-center gap-1">
                  <Eye className="h-3 w-3" /> {article.views.toLocaleString()}
                </span>
              </div>
            </header>

            <div className="mt-8 aspect-[16/9] overflow-hidden rounded-3xl bg-gradient-to-br from-brand-100 to-brand-400/40 dark:from-brand-800 dark:to-brand-900">
              <div className="grid h-full w-full place-items-center text-brand-700/40 dark:text-brand-100/30">
                <ImageIcon className="h-16 w-16" strokeWidth={1.2} />
              </div>
            </div>

            {/* Mobile TOC */}
            {toc.length > 0 && (
              <details
                open={tocOpen}
                onToggle={(e) => setTocOpen((e.target as HTMLDetailsElement).open)}
                className="mt-8 rounded-2xl border border-border bg-card p-4 lg:hidden"
              >
                <summary className="cursor-pointer text-sm font-semibold">
                  Table of contents
                </summary>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {toc.map((h) => (
                    <li key={h.id} className={cn(h.level === 3 && "pl-4")}>
                      <a href={`#${h.id}`} className="text-muted-foreground hover:text-foreground">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            )}

            <div className="prose-content mt-10 max-w-3xl">
              {article.content.map((block: ArticleBlock, i: number) => (
                <BlockRenderer key={i} block={block} />
              ))}
            </div>

            {/* Tags + actions */}
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-border pt-6">
              {article.tags.map((t: string) => (
                <span
                  key={t}
                  className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                >
                  #{t}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  setLiked((l) => {
                    setLikes((n) => n + (l ? -1 : 1));
                    toast.success(l ? "Removed like" : "Thanks for the love");
                    return !l;
                  });
                }}
                aria-pressed={liked}
                className={cn(
                  "press inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all",
                  liked
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background hover:bg-secondary",
                )}
              >
                <ThumbsUp
                  className={cn("h-3.5 w-3.5 transition-transform", liked && "scale-110")}
                />{" "}
                {likes.toLocaleString()}
              </button>
              <button
                onClick={() => {
                  setBookmarked((b) => {
                    toast.success(b ? "Removed from reading list" : "Saved to reading list");
                    return !b;
                  });
                }}
                aria-pressed={bookmarked}
                className={cn(
                  "press inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all",
                  bookmarked
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background hover:bg-secondary",
                )}
              >
                <Bookmark className={cn("h-3.5 w-3.5", bookmarked && "fill-current")} />
                {bookmarked ? "Saved" : "Save"}
              </button>
              <SharePanel title={article.title} className="ml-auto" />
            </div>

            {/* Author card */}
            <Reveal>
              <div className="mt-10 rounded-3xl border border-border bg-card p-6">
                <div className="flex items-start gap-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-primary/10 text-base font-bold text-primary">
                    {author.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{author.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {author.role} · {author.articles} articles
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">{author.bio}</p>
                    <Link
                      to="/blog/author/$id"
                      params={{ id: author.id }}
                      className="mt-3 inline-flex text-xs font-semibold text-primary hover:underline"
                    >
                      View author profile →
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Comments placeholder */}
            <div className="mt-10 rounded-3xl border border-dashed border-border p-6 text-center">
              <p className="text-sm font-medium">Comments coming soon</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Discussions will open once our community platform ships.
              </p>
            </div>
          </div>

          {/* Sticky TOC (desktop) */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                On this page
              </p>
              <ul className="space-y-1.5 border-l border-border">
                {toc.map((h) => (
                  <li key={h.id} className={cn(h.level === 3 && "pl-3")}>
                    <a
                      href={`#${h.id}`}
                      className={cn(
                        "-ml-px block border-l-2 py-1 pl-3 text-xs transition-colors",
                        activeId === h.id
                          ? "border-primary font-semibold text-foreground"
                          : "border-transparent text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </article>

        {/* Related / Latest / Popular */}
        <section className="container-app pb-20">
          <ArticleGridSection
            title="Related articles"
            list={related}
            fallbackTitle="Latest instead"
            fallback={latest}
          />
          <ArticleGridSection title="Latest articles" list={latest} className="mt-14" />
          <ArticleGridSection title="Popular this month" list={popular} className="mt-14" />
        </section>
      </main>
      <AppFooter />
      <div className="h-20 md:hidden" aria-hidden />
      <BottomNav />
    </div>
  );
}

function ArticleGridSection({
  title,
  list,
  fallback,
  fallbackTitle,
  className,
}: {
  title: string;
  list: typeof articles;
  fallback?: typeof articles;
  fallbackTitle?: string;
  className?: string;
}) {
  const items = list.length ? list : (fallback ?? []);
  const heading = list.length ? title : (fallbackTitle ?? title);
  if (!items.length) return null;
  return (
    <div className={className}>
      <h2 className="mb-4 text-lg font-semibold tracking-tight">{heading}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {items.map((a, i) => (
          <Reveal key={a.slug} delay={i * 60}>
            <Link
              to="/blog/$slug"
              params={{ slug: a.slug }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card lift"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-brand-100 to-brand-400/40 dark:from-brand-800 dark:to-brand-900">
                <div
                  className="absolute inset-0 grid place-items-center text-brand-700/40 transition-transform duration-500 group-hover:scale-105 dark:text-brand-100/30"
                  style={{ transitionTimingFunction: "var(--ease-apple)" }}
                >
                  <ImageIcon className="h-8 w-8" strokeWidth={1.5} />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-primary/80">
                  {a.category}
                </span>
                <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug">{a.title}</h3>
                <div className="mt-auto pt-3 text-[11px] text-muted-foreground">
                  {a.date} · {a.readTime}
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function BlockRenderer({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={block.id} className="mt-10 scroll-mt-24 text-2xl font-semibold tracking-tight">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 id={block.id} className="mt-8 scroll-mt-24 text-xl font-semibold tracking-tight">
          {block.text}
        </h3>
      );
    case "p":
      return <p className="mt-4 text-base leading-relaxed text-foreground/90">{block.text}</p>;
    case "quote":
      return (
        <blockquote className="mt-6 rounded-2xl border-l-4 border-primary bg-secondary/60 p-5">
          <p className="text-base italic text-foreground">"{block.text}"</p>
          {block.cite && (
            <footer className="mt-2 text-xs text-muted-foreground">— {block.cite}</footer>
          )}
        </blockquote>
      );
    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag
          className={cn(
            "mt-4 space-y-1.5 pl-6 text-base text-foreground/90",
            block.ordered ? "list-decimal" : "list-disc",
          )}
        >
          {block.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </Tag>
      );
    }
    case "code":
      return (
        <pre className="mt-6 overflow-x-auto rounded-2xl bg-foreground/95 p-4 text-xs leading-relaxed text-background">
          <code>{block.code}</code>
        </pre>
      );
    case "callout": {
      const tones: Record<typeof block.tone, string> = {
        info: "border-primary/40 bg-primary/5 text-foreground",
        success: "border-emerald-500/40 bg-emerald-500/5 text-foreground",
        warn: "border-amber-500/40 bg-amber-500/5 text-foreground",
      };
      return (
        <div className={cn("mt-6 rounded-2xl border p-4", tones[block.tone])}>
          <p className="text-sm font-semibold">{block.title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{block.text}</p>
        </div>
      );
    }
    case "image":
      return (
        <figure className="mt-6">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-brand-100 to-brand-400/40 dark:from-brand-800 dark:to-brand-900">
            <div className="grid h-full w-full place-items-center text-brand-700/40 dark:text-brand-100/30">
              <ImageIcon className="h-10 w-10" strokeWidth={1.4} />
            </div>
          </div>
          {block.caption && (
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    case "table":
      return (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-secondary/50 text-left text-xs uppercase tracking-widest text-muted-foreground">
              <tr>
                {block.head.map((h, i) => (
                  <th key={i} className="px-4 py-2.5 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-border">
                  {row.map((c, i) => (
                    <td key={i} className="px-4 py-2.5">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}
