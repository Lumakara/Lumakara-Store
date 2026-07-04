import { Link } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";

type Crumb = { label: string; to?: string; params?: Record<string, string> };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-muted-foreground">
      <Link
        to="/"
        className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 hover:bg-secondary hover:text-foreground"
      >
        <Home className="h-3 w-3" />
        <span>Home</span>
      </Link>
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <span key={i} className="flex items-center gap-1">
            <ChevronRight className="h-3 w-3 shrink-0 opacity-60" />
            {item.to && !last ? (
              <Link
                to={item.to}
                params={item.params}
                className="rounded-md px-1.5 py-1 hover:bg-secondary hover:text-foreground"
              >
                {item.label}
              </Link>
            ) : (
              <span className="rounded-md px-1.5 py-1 font-medium text-foreground">
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
