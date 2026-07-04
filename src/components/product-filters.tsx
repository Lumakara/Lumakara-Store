import { Star, X } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { formatRupiah, productCategories } from "@/lib/home-data";
import { cn } from "@/lib/utils";

export type Filters = {
  categories: string[];
  priceRange: [number, number];
  minRating: number;
  minDiscount: number;
  inStock: boolean;
  newArrival: boolean;
  bestSeller: boolean;
  featured: boolean;
  verifiedOnly: boolean;
};

export const defaultFilters: Filters = {
  categories: [],
  priceRange: [0, 1000000],
  minRating: 0,
  minDiscount: 0,
  inStock: false,
  newArrival: false,
  bestSeller: false,
  featured: false,
  verifiedOnly: false,
};

const priceMin = 0;
const priceMax = 1000000;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3 border-b border-border pb-5 last:border-b-0">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {title}
      </h3>
      {children}
    </div>
  );
}

export function ProductFilters({
  filters,
  onChange,
  onReset,
}: {
  filters: Filters;
  onChange: (next: Filters) => void;
  onReset: () => void;
}) {
  const toggleCategory = (c: string) => {
    const set = new Set(filters.categories);
    if (set.has(c)) set.delete(c);
    else set.add(c);
    onChange({ ...filters, categories: Array.from(set) });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Filters</h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          className="h-8 rounded-full px-2 text-xs text-muted-foreground hover:text-foreground"
        >
          <X className="h-3 w-3" /> Reset
        </Button>
      </div>

      <Section title="Category">
        <div className="space-y-2">
          {productCategories.map((c) => (
            <label
              key={c}
              className="flex cursor-pointer items-center gap-2.5 rounded-md text-sm hover:text-foreground"
            >
              <Checkbox
                checked={filters.categories.includes(c)}
                onCheckedChange={() => toggleCategory(c)}
              />
              <span
                className={cn(
                  filters.categories.includes(c) ? "font-medium" : "text-muted-foreground",
                )}
              >
                {c}
              </span>
            </label>
          ))}
        </div>
      </Section>

      <Section title="Price range">
        <Slider
          min={priceMin}
          max={priceMax}
          step={10000}
          value={filters.priceRange}
          onValueChange={(v) =>
            onChange({ ...filters, priceRange: [v[0], v[1]] as [number, number] })
          }
        />
        <div className="flex items-center justify-between font-mono text-xs tabular-nums text-muted-foreground">
          <span className="font-semibold text-foreground">
            {formatRupiah(filters.priceRange[0])}
          </span>
          <span>—</span>
          <span className="font-semibold text-foreground">
            {formatRupiah(filters.priceRange[1])}
          </span>
        </div>
      </Section>

      <Section title="Minimum rating">
        <div className="flex flex-wrap gap-1.5">
          {[0, 4, 4.5, 4.8].map((r) => (
            <button
              key={r}
              onClick={() => onChange({ ...filters, minRating: r })}
              className={cn(
                "press inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                filters.minRating === r
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-primary/40",
              )}
            >
              {r === 0 ? (
                "Any"
              ) : (
                <>
                  <Star className="h-3 w-3 fill-current" /> {r}+
                </>
              )}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Minimum discount">
        <div className="flex flex-wrap gap-1.5">
          {[0, 20, 40, 60].map((d) => (
            <button
              key={d}
              onClick={() => onChange({ ...filters, minDiscount: d })}
              className={cn(
                "press rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                filters.minDiscount === d
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-primary/40",
              )}
            >
              {d === 0 ? "Any" : `${d}%+`}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Quick filters">
        <div className="space-y-2 text-sm">
          {(
            [
              { key: "inStock", label: "In stock only" },
              { key: "newArrival", label: "New arrival" },
              { key: "bestSeller", label: "Best seller" },
              { key: "featured", label: "Featured" },
              { key: "verifiedOnly", label: "Verified seller" },
            ] as const
          ).map((opt) => (
            <label
              key={opt.key}
              className="flex cursor-pointer items-center gap-2.5 hover:text-foreground"
            >
              <Checkbox
                checked={filters[opt.key]}
                onCheckedChange={(v) => onChange({ ...filters, [opt.key]: !!v })}
              />
              <span className={cn(filters[opt.key] ? "font-medium" : "text-muted-foreground")}>
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </Section>
    </div>
  );
}
