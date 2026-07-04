import type { ReactNode } from "react";
import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";
import { AppFooter } from "@/components/sections/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";

type Crumb = { label: string; to?: string; params?: Record<string, string> };

export function ContentShell({
  crumbs,
  eyebrow,
  title,
  description,
  children,
  wide = false,
}: {
  crumbs?: Crumb[];
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <AppHeader />
      <main className="animate-[fade-in_0.5s_var(--ease-apple)]">
        <div className={wide ? "container-app" : "container-app max-w-5xl"}>
          <div className="pt-6 md:pt-10">
            {crumbs && <Breadcrumbs items={crumbs} />}
            <header className="mt-4 mb-6 md:mt-6 md:mb-10">
              {eyebrow && (
                <div className="mb-2 text-xs font-medium uppercase tracking-widest text-primary/80">
                  {eyebrow}
                </div>
              )}
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                {title}
              </h1>
              {description && (
                <p className="mt-3 max-w-2xl text-sm text-muted-foreground md:text-base">
                  {description}
                </p>
              )}
            </header>
          </div>
          <div className="pb-16">{children}</div>
        </div>
      </main>
      <AppFooter />
      <div className="h-20 md:hidden" aria-hidden />
      <BottomNav />
    </div>
  );
}
