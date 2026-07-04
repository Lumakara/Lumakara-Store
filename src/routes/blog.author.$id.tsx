import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ImageIcon } from "lucide-react";
import { ContentShell } from "@/components/content-shell";
import { Reveal } from "@/components/reveal";
import { articles, authors } from "@/lib/content-data";

export const Route = createFileRoute("/blog/author/$id")({
  loader: ({ params }) => {
    const author = authors[params.id];
    if (!author) throw notFound();
    return { author };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return {
        meta: [{ title: "Author not found — Lumakara" }, { name: "robots", content: "noindex" }],
      };
    const a = loaderData.author;
    return {
      meta: [
        { title: `${a.name} — Lumakara Blog` },
        { name: "description", content: a.bio },
        { property: "og:title", content: `${a.name} — Lumakara Blog` },
        { property: "og:description", content: a.bio },
      ],
      links: [{ rel: "canonical", href: `/blog/author/${a.id}` }],
    };
  },
  component: AuthorPage,
  notFoundComponent: () => (
    <ContentShell
      title="Author not found"
      description="This author profile doesn't exist yet."
      crumbs={[{ label: "Blog", to: "/blog" }, { label: "Author" }]}
    >
      <Link to="/blog" className="text-sm font-semibold text-primary hover:underline">
        ← Back to blog
      </Link>
    </ContentShell>
  ),
});

function AuthorPage() {
  const { author } = Route.useLoaderData();
  const list = articles.filter((a) => a.authorId === author.id);

  return (
    <ContentShell
      crumbs={[{ label: "Blog", to: "/blog" }, { label: author.name }]}
      eyebrow="Author"
      title={author.name}
      description={author.bio}
      wide
    >
      <div className="rounded-3xl border border-border bg-card p-6">
        <div className="flex flex-wrap items-center gap-4">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-lg font-bold text-primary">
            {author.name
              .split(" ")
              .map((n: string) => n[0])
              .slice(0, 2)
              .join("")}
          </span>
          <div>
            <p className="text-sm font-semibold">{author.name}</p>
            <p className="text-xs text-muted-foreground">
              {author.role} · {author.articles} articles
            </p>
          </div>
          <div className="ml-auto flex flex-wrap gap-2 text-xs">
            {author.twitter && (
              <span className="rounded-full border border-border bg-background px-3 py-1.5">
                {author.twitter}
              </span>
            )}
            {author.github && (
              <span className="rounded-full border border-border bg-background px-3 py-1.5">
                {author.github}
              </span>
            )}
            {author.website && (
              <span className="rounded-full border border-border bg-background px-3 py-1.5">
                {author.website}
              </span>
            )}
          </div>
        </div>
      </div>

      <h2 className="mt-10 mb-4 text-lg font-semibold tracking-tight">Published articles</h2>
      {list.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          No articles yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a, i) => (
            <Reveal key={a.slug} delay={i * 60}>
              <Link
                to="/blog/$slug"
                params={{ slug: a.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card lift"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-brand-100 to-brand-400/40 dark:from-brand-800 dark:to-brand-900">
                  <div className="absolute inset-0 grid place-items-center text-brand-700/40 dark:text-brand-100/30">
                    <ImageIcon className="h-10 w-10" strokeWidth={1.5} />
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-primary/80">
                    {a.category}
                  </span>
                  <h3 className="mt-1 line-clamp-2 text-sm font-semibold">{a.title}</h3>
                  <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">{a.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </ContentShell>
  );
}
