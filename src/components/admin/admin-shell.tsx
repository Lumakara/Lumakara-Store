import { useState, useMemo } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Package,
  Wrench,
  Layers,
  ShoppingCart,
  CreditCard,
  Users,
  UserCog,
  ShieldCheck,
  Key,
  Download,
  FileText,
  HelpCircle,
  Megaphone,
  Star,
  Bell,
  Mail,
  LifeBuoy,
  Crown,
  Sparkles,
  Ticket,
  Image,
  Globe,
  Palette,
  Settings,
  Lock,
  Database,
  Activity,
  ScrollText,
  BarChart3,
  ChevronLeft,
  Menu,
  X,
  Search,
  Plus,
  Command,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth-store";

type Item = {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  exact?: boolean;
};

const NAV: { section: string; items: Item[] }[] = [
  {
    section: "Overview",
    items: [
      { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
      { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
    ],
  },
  {
    section: "Catalog",
    items: [
      { to: "/admin/products", label: "Products", icon: Package },
      { to: "/admin/services", label: "Services", icon: Wrench },
      { to: "/admin/categories", label: "Categories", icon: Layers },
      { to: "/admin/media", label: "Media Library", icon: Image },
    ],
  },
  {
    section: "Commerce",
    items: [
      { to: "/admin/orders", label: "Orders", icon: ShoppingCart, badge: 47 },
      { to: "/admin/payments", label: "Payments", icon: CreditCard, badge: 22 },
      { to: "/admin/licenses", label: "Licenses", icon: Key },
      { to: "/admin/downloads", label: "Downloads", icon: Download },
    ],
  },
  {
    section: "Customers",
    items: [
      { to: "/admin/customers", label: "Customers", icon: Users },
      { to: "/admin/memberships", label: "Memberships", icon: Crown },
      { to: "/admin/reviews", label: "Reviews", icon: Star },
    ],
  },
  {
    section: "Marketing",
    items: [
      { to: "/admin/banners", label: "Banners", icon: Image },
      { to: "/admin/flash-sales", label: "Flash Sales", icon: Sparkles },
      { to: "/admin/vouchers", label: "Vouchers", icon: Ticket },
      { to: "/admin/rewards", label: "Reward Points", icon: Sparkles },
      { to: "/admin/campaigns", label: "Campaigns", icon: Megaphone },
    ],
  },
  {
    section: "Content",
    items: [
      { to: "/admin/blog", label: "Blog", icon: FileText },
      { to: "/admin/faq", label: "FAQ", icon: HelpCircle },
      { to: "/admin/announcements", label: "Announcements", icon: Megaphone },
      { to: "/admin/seo", label: "SEO", icon: Globe },
    ],
  },
  {
    section: "Support",
    items: [
      { to: "/admin/tickets", label: "Support Tickets", icon: LifeBuoy, badge: 8 },
      { to: "/admin/notifications", label: "Notifications", icon: Bell },
      { to: "/admin/newsletter", label: "Newsletter", icon: Mail },
    ],
  },
  {
    section: "Team",
    items: [
      { to: "/admin/staff", label: "Staff", icon: UserCog },
      { to: "/admin/roles", label: "Roles & Permissions", icon: ShieldCheck },
    ],
  },
  {
    section: "System",
    items: [
      { to: "/admin/settings", label: "Settings", icon: Settings },
      { to: "/admin/appearance", label: "Appearance", icon: Palette },
      { to: "/admin/security", label: "Security", icon: Lock },
      { to: "/admin/logs", label: "System Logs", icon: ScrollText },
      { to: "/admin/audit", label: "Audit Logs", icon: Activity },
      { to: "/admin/backups", label: "Backups", icon: Database },
    ],
  },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { user } = useAuth();

  const filtered = useMemo(() => {
    if (!search.trim()) return NAV;
    const q = search.toLowerCase();
    return NAV.map((s) => ({
      ...s,
      items: s.items.filter((i) => i.label.toLowerCase().includes(q)),
    })).filter((s) => s.items.length > 0);
  }, [search]);

  return (
    <div className="flex min-h-dvh bg-muted/30">
      {/* Sidebar */}
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 border-r bg-background transition-[width] duration-300 md:flex md:flex-col",
          collapsed ? "w-16" : "w-64",
        )}
      >
        <Brand collapsed={collapsed} />
        {!collapsed && (
          <div className="px-3 py-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search admin"
                className="h-9 pl-8 text-sm"
              />
            </div>
          </div>
        )}
        <nav className="flex-1 space-y-3 overflow-y-auto px-2 pb-4 pt-1">
          {filtered.map((section) => (
            <div key={section.section}>
              {!collapsed && (
                <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  {section.section}
                </p>
              )}
              <ul className="space-y-0.5">
                {section.items.map((it) => (
                  <NavLink key={it.to} item={it} collapsed={collapsed} path={path} />
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="border-t p-2">
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="press flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <ChevronLeft
              className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")}
            />
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 md:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={cn(
            "absolute inset-0 bg-foreground/40 backdrop-blur-sm transition-opacity",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
        />
        <aside
          className={cn(
            "absolute inset-y-0 left-0 flex w-72 flex-col border-r bg-background shadow-2xl transition-transform",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex items-center justify-between px-4 py-3">
            <Brand collapsed={false} />
            <button
              onClick={() => setMobileOpen(false)}
              className="press rounded-lg p-2 hover:bg-muted"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav
            className="flex-1 space-y-3 overflow-y-auto px-2 pb-6"
            onClick={() => setMobileOpen(false)}
          >
            {NAV.map((section) => (
              <div key={section.section}>
                <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  {section.section}
                </p>
                <ul className="space-y-0.5">
                  {section.items.map((it) => (
                    <NavLink key={it.to} item={it} collapsed={false} path={path} />
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>
      </div>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-background/85 px-3 backdrop-blur sm:px-6">
          <button
            onClick={() => setMobileOpen(true)}
            className="press flex h-10 w-10 items-center justify-center rounded-lg hover:bg-muted md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link
            to="/"
            className="hidden text-xs text-muted-foreground hover:text-foreground md:inline"
          >
            ← Storefront
          </Link>
          <div className="mx-auto flex max-w-md flex-1 items-center">
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search products, orders, customers…"
                className="h-9 pl-8 pr-14 text-sm"
              />
              <kbd className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded border bg-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground sm:inline-flex">
                <Command className="h-3 w-3" /> K
              </kbd>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="hidden items-center gap-1.5 rounded-lg border bg-background px-3 py-1.5 text-xs font-semibold hover:bg-muted sm:inline-flex"
              type="button"
            >
              <Plus className="h-3.5 w-3.5" /> Quick create
            </button>
            <Link to="/admin/notifications" className="relative rounded-lg p-2 hover:bg-muted">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
                5
              </span>
            </Link>
            <Link
              to="/profile"
              className="flex items-center gap-2 rounded-full border bg-background px-1 pr-3 py-1 hover:bg-muted"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-xs font-semibold text-white">
                {(user?.fullName ?? "A")[0]}
              </span>
              <span className="hidden text-xs font-medium sm:inline">Admin</span>
            </Link>
          </div>
        </header>
        <main className="flex-1 px-3 py-5 pb-20 sm:px-6 lg:px-8 lg:py-8 md:pb-8">{children}</main>
      </div>
    </div>
  );
}

function Brand({ collapsed }: { collapsed: boolean }) {
  return (
    <Link to="/admin" className="flex h-14 items-center gap-2 px-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-900 text-sm font-bold text-white">
        L
      </span>
      {!collapsed && (
        <div className="min-w-0">
          <p className="truncate text-sm font-bold tracking-tight">Lumakara</p>
          <p className="truncate text-[10px] uppercase tracking-widest text-muted-foreground">
            Admin
          </p>
        </div>
      )}
    </Link>
  );
}

function NavLink({ item, collapsed, path }: { item: Item; collapsed: boolean; path: string }) {
  const Icon = item.icon;
  const active = item.exact ? path === item.to : path.startsWith(item.to) && item.to !== "/admin";
  return (
    <li>
      <Link
        to={item.to as "/admin"}
        className={cn(
          "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
          active
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:bg-muted hover:text-foreground",
        )}
        title={collapsed ? item.label : undefined}
      >
        {active && <span className="absolute inset-y-1 left-0 w-0.5 rounded-r-full bg-primary" />}
        <Icon className={cn("h-4 w-4 shrink-0", active && "text-primary")} />
        {!collapsed && <span className="min-w-0 flex-1 truncate">{item.label}</span>}
        {!collapsed && item.badge ? (
          <Badge
            variant={active ? "default" : "secondary"}
            className="h-5 min-w-5 px-1.5 text-[10px]"
          >
            {item.badge}
          </Badge>
        ) : null}
      </Link>
    </li>
  );
}
