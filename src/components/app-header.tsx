import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, SlidersHorizontal, User, Moon, Sun, ShoppingBag, Bell, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { useCartCount } from "@/lib/cart-store";
import { SearchCommand } from "@/components/search-command";
import { hydrateAuth, useAuth } from "@/lib/auth-store";

const navLinks = [
  { label: "Home", to: "/" as const },
  { label: "Products", to: "/products" as const },
  { label: "Services", to: "/services" as const },
  { label: "Blog", to: "/" as const },
];

export function AppHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const cart = useCartCount();
  const [bump, setBump] = useState(false);
  const { user } = useAuth();
  useEffect(() => hydrateAuth(), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (cart === 0) return;
    setBump(true);
    const id = window.setTimeout(() => setBump(false), 350);
    return () => window.clearTimeout(id);
  }, [cart]);

  // ⌘K / Ctrl+K to open search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          scrolled ? "glass shadow-xs" : "bg-transparent",
        )}
        style={{ transitionTimingFunction: "var(--ease-apple)" }}
      >
        <div className="container-app flex h-16 items-center gap-3">
          <Link
            to="/"
            className="press flex items-center gap-2 rounded-full"
            aria-label="Lumakara home"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
              L
            </span>
            <span className="hidden text-base font-semibold tracking-tight sm:inline">
              Lumakara
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="ml-4 hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                activeProps={{ className: "text-foreground bg-secondary" }}
                activeOptions={{ exact: true }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/category/$slug"
              params={{ slug: "templates" }}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "text-foreground bg-secondary" }}
            >
              Categories
            </Link>
          </nav>

          {/* Search — collapses on mobile */}
          <button
            onClick={() => setSearchOpen(true)}
            className="ml-2 hidden h-10 flex-1 items-center gap-3 rounded-full border border-input bg-muted/50 px-4 text-sm text-muted-foreground transition-all hover:bg-background hover:shadow-sm md:flex"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
            <span className="flex-1 text-left">Search products & services</span>
            <kbd className="hidden rounded-md border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground lg:inline">
              ⌘K
            </kbd>
          </button>

          <div className="ml-auto flex items-center gap-0.5">
            <Button
              size="icon"
              variant="ghost"
              aria-label="Search"
              className="md:hidden rounded-full"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button size="icon" variant="ghost" aria-label="Filters" className="rounded-full">
              <SlidersHorizontal className="h-5 w-5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              aria-label="Notifications"
              className="relative rounded-full"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-destructive" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              aria-label="Wishlist"
              className="hidden rounded-full sm:inline-flex"
            >
              <Heart className="h-5 w-5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              aria-label={`Cart (${cart} items)`}
              className="relative rounded-full"
              asChild
            >
              <Link to="/cart">
                <ShoppingBag className="h-5 w-5" />
                {cart > 0 && (
                  <span
                    className={cn(
                      "absolute -right-0.5 -top-0.5 grid min-h-[18px] min-w-[18px] place-items-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground shadow-sm transition-transform",
                      bump && "scale-125",
                    )}
                    style={{
                      transitionTimingFunction: "var(--ease-spring)",
                      transitionDuration: "300ms",
                    }}
                  >
                    {cart > 99 ? "99+" : cart}
                  </span>
                )}
              </Link>
            </Button>

            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="rounded-full"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button
              size="icon"
              variant="ghost"
              aria-label={user ? "Account" : "Sign in"}
              className="rounded-full"
              asChild
            >
              <Link to={user ? "/dashboard" : "/login"}>
                {user ? (
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-brand-100 to-brand-400/60 text-xs font-semibold text-brand-800 dark:from-brand-800 dark:to-brand-900 dark:text-brand-100">
                    {user.fullName[0]?.toUpperCase() ?? "U"}
                  </span>
                ) : (
                  <User className="h-5 w-5" />
                )}
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <SearchCommand open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
