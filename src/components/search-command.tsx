import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Search,
  TrendingUp,
  Clock,
  Sparkles,
  LayoutTemplate,
  Palette,
  Bot,
  Code2,
  ArrowRight,
  ShoppingBag,
  Heart,
  LayoutDashboard,
  Package,
  Bell,
  LifeBuoy,
  User,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { featuredProducts, bestSellers, services, formatRupiah } from "@/lib/home-data";
import { useRecentSearches, pushRecentSearch, useRecentlyViewed } from "@/lib/history-store";

const trending = ["Bento templates", "AI agents", "Framer portfolio", "Landing page kit"];


const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Template: LayoutTemplate,
  "UI Kit": Palette,
  "AI Tools": Sparkles,
  Framer: LayoutTemplate,
  Boilerplate: Code2,
  Motion: Sparkles,
  Icons: Palette,
  Docs: LayoutTemplate,
  Audio: Sparkles,
};

export function SearchCommand({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const recent = useRecentSearches();
  const recentIds = useRecentlyViewed();

  useEffect(() => {
    if (!open) setQ("");
  }, [open]);

  const go = (to: string) => {
    onOpenChange(false);
    // defer to allow dialog close animation
    setTimeout(() => navigate({ to: to as never }), 60);
  };

  const quickActions: { label: string; to: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { label: "View cart", to: "/cart", icon: ShoppingBag },
    { label: "My wishlist", to: "/dashboard/wishlist", icon: Heart },
    { label: "My orders", to: "/dashboard/orders", icon: Package },
    { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
    { label: "Notifications", to: "/dashboard/notifications", icon: Bell },
    { label: "Profile", to: "/profile", icon: User },
    { label: "Contact support", to: "/contact", icon: LifeBuoy },
    { label: "Continue shopping", to: "/products", icon: ArrowRight },
  ];


  const allProducts = useMemo(() => [...featuredProducts, ...bestSellers], []);
  const results = useMemo(() => {
    if (!q.trim()) return { products: [], services: [] as typeof services };
    const needle = q.toLowerCase();
    return {
      products: allProducts
        .filter(
          (p) =>
            p.title.toLowerCase().includes(needle) ||
            p.category.toLowerCase().includes(needle),
        )
        .slice(0, 5),
      services: services
        .filter(
          (s) =>
            s.title.toLowerCase().includes(needle) ||
            s.description.toLowerCase().includes(needle),
        )
        .slice(0, 4),
    };
  }, [q, allProducts]);

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput
        placeholder="Search products, services, categories… (Cmd/Ctrl+K)"
        value={q}
        onValueChange={(v) => {
          setQ(v);
          if (v.trim().length >= 2) pushRecentSearch(v);
        }}
      />
      <CommandList className="max-h-[70vh]">
        <CommandEmpty>
          <div className="flex flex-col items-center gap-2 py-8 text-center">
            <Search className="h-8 w-8 text-muted-foreground" />
            <p className="text-sm font-medium">No matches for &quot;{q}&quot;</p>
            <p className="text-xs text-muted-foreground">
              Try a different keyword or browse categories.
            </p>
          </div>
        </CommandEmpty>

        {!q && (
          <>
            <CommandGroup heading="Quick actions">
              {quickActions.slice(0, 6).map((a) => {
                const Icon = a.icon;
                return (
                  <CommandItem key={a.to} onSelect={() => go(a.to)}>
                    <Icon className="h-4 w-4" />
                    <span>{a.label}</span>
                    <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
                  </CommandItem>
                );
              })}
            </CommandGroup>
            {recent.length > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup heading="Recent searches">
                  {recent.map((r) => (
                    <CommandItem key={r} onSelect={() => setQ(r)}>
                      <Clock className="h-4 w-4" />
                      <span>{r}</span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </>
            )}
            {recentIds.length > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup heading="Recently viewed">
                  {recentIds
                    .map((id) => allProducts.find((p) => p.id === id))
                    .filter((p): p is (typeof allProducts)[number] => Boolean(p))
                    .slice(0, 4)
                    .map((p) => (
                      <CommandItem key={p.id} onSelect={() => go(`/product/${p.id}`)}>
                        <Sparkles className="h-4 w-4" />
                        <span className="truncate">{p.title}</span>
                        <span className="ml-auto text-xs text-muted-foreground">
                          {formatRupiah(p.price)}
                        </span>
                      </CommandItem>
                    ))}
                </CommandGroup>
              </>
            )}
            <CommandSeparator />
            <CommandGroup heading="Trending now">
              {trending.map((t) => (
                <CommandItem key={t} onSelect={() => setQ(t)}>
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <span>{t}</span>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Browse categories">
              {["Templates", "UI Kits", "AI Tools", "Services"].map((c) => {
                const Icon =
                  c === "Services" ? Bot : categoryIcons[c === "Templates" ? "Template" : c] ?? Sparkles;
                const to = c === "Services" ? "/services" : "/products";
                return (
                  <CommandItem key={c} onSelect={() => go(to)}>
                    <Icon className="h-4 w-4" />
                    <span>{c}</span>
                    <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </>
        )}


        {q && results.products.length > 0 && (
          <CommandGroup heading="Products">
            {results.products.map((p) => {
              const Icon = categoryIcons[p.category] ?? Sparkles;
              return (
                <CommandItem key={p.id} onSelect={() => go(`/product/${p.id}`)}>
                  <Icon className="h-4 w-4" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate">{p.title}</span>
                    <span className="truncate text-xs text-muted-foreground">
                      {p.category}
                    </span>
                  </div>
                  <span className="ml-auto text-sm font-semibold text-primary">
                    {formatRupiah(p.price)}
                  </span>
                </CommandItem>
              );
            })}
          </CommandGroup>
        )}

        {q && results.services.length > 0 && (
          <CommandGroup heading="Services">
            {results.services.map((s) => (
              <CommandItem key={s.id} onSelect={() => go("/services")}>
                <Bot className="h-4 w-4" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate">{s.title}</span>
                  <span className="truncate text-xs text-muted-foreground">
                    from {formatRupiah(s.from)}
                  </span>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  );
}
