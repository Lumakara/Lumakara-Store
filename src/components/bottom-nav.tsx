import { Link } from "@tanstack/react-router";
import { Home, LayoutGrid, ShoppingBag, User } from "lucide-react";
import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { hydrateAuth, useAuth } from "@/lib/auth-store";

export function BottomNav() {
  const { user } = useAuth();
  useEffect(() => hydrateAuth(), []);

  const items = [
    { to: "/" as const, label: "Home", icon: Home },
    { to: "/products" as const, label: "Products", icon: LayoutGrid },
    { to: "/cart" as const, label: "Cart", icon: ShoppingBag },
    {
      to: (user ? "/dashboard" : "/login") as "/dashboard" | "/login",
      label: user ? "Account" : "Sign in",
      icon: User,
    },
  ];

  return (
    <nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-40 md:hidden pb-safe">
      <div className="glass mx-3 mb-3 flex items-center justify-around rounded-3xl border border-border/70 px-2 py-2 shadow-lg">
        {items.map(({ to, label, icon: Icon }) => (
          <Link
            key={label}
            to={to}
            className={cn(
              "press flex flex-1 flex-col items-center gap-0.5 rounded-2xl px-2 py-2 text-xs font-medium text-muted-foreground transition-colors",
              "hover:text-foreground [&.active]:text-primary [&.active]:bg-secondary",
            )}
            activeOptions={{ exact: true }}
          >
            <Icon className="h-5 w-5" strokeWidth={2} />
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
