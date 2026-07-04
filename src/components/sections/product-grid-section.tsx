import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import type { Product } from "@/lib/home-data";

export function ProductGridSection({
  eyebrow,
  title,
  subtitle,
  products,
  withRank,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  products: Product[];
  withRank?: boolean;
}) {
  return (
    <section className="container-app py-10 md:py-14">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="mb-2 text-xs font-medium uppercase tracking-widest text-primary/80">
            {eyebrow}
          </div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
          {subtitle && (
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <Button variant="ghost" className="press hidden rounded-full sm:inline-flex" size="sm">
          View all <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {products.map((p, i) => (
          <Reveal key={p.id} delay={i * 60}>
            <ProductCard product={p} rank={withRank ? i + 1 : undefined} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
