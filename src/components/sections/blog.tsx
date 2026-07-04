import { Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, User, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { articles, authors } from "@/lib/content-data";
import { Reveal } from "@/components/reveal";

export function BlogSection() {
  const posts = articles.slice(0, 3);
  return (
    <section className="container-app py-10 md:py-14">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="mb-2 text-xs font-medium uppercase tracking-widest text-primary/80">
            Journal
          </div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Latest from the blog
          </h2>
        </div>
        <Button asChild variant="ghost" className="hidden rounded-full sm:inline-flex" size="sm">
          <Link to="/blog">
            All articles <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {posts.map((post, i) => (
          <Reveal key={post.slug} delay={i * 80}>
            <Link
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card lift"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-brand-100 to-brand-400/40 dark:from-brand-800 dark:to-brand-900">
                <div
                  className="absolute inset-0 grid place-items-center text-brand-700/40 transition-transform duration-500 group-hover:scale-105 dark:text-brand-100/30"
                  style={{ transitionTimingFunction: "var(--ease-apple)" }}
                >
                  <ImageIcon className="h-10 w-10" strokeWidth={1.5} />
                </div>
                <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[10px] font-semibold text-primary shadow-sm backdrop-blur">
                  {post.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-2 text-base font-semibold leading-snug tracking-tight">
                  {post.title}
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <User className="h-3 w-3" /> {authors[post.authorId].name}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {post.date}
                  </span>
                  <span>·</span>
                  <span>{post.readTime} read</span>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-all group-hover:gap-2">
                  Read more <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
