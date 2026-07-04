import { useState, useMemo } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  ShoppingBag,
  Download,
  Key,
  Wrench,
  Heart,
  Bell,
  Sparkles,
  Ticket,
  BarChart3,
  Activity,
  LifeBuoy,
  MessagesSquare,
  Gift,
  Crown,
  Settings,
  Search,
  ChevronLeft,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth-store";
import { dashboardStats } from "@/lib/dashboard-data";

const NAV = [
  {
    section: "Overview",
    items: [{ to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, exact: true }],
  },
  {
    section: "Shopping",
    items: [
      {
        to: "/dashboard/orders",
        label: "Orders",
        icon: ShoppingBag,
        badge: dashboardStats.pendingOrders,
      },
      { to: "/dashboard/downloads", label: "Downloads", icon: Download },
      { to: "/dashboard/licenses", label: "Licenses", icon: Key },
      {
        to: "/dashboard/services",
        label: "Services",
        icon: Wrench,
        badge: dashboardStats.activeServices,
      },
      { to: "/dashboard/wishlist", label: "Wishlist", icon: Heart },
    ],
  },
  {
    section: "Rewards",
    items: [
      { to: "/dashboard/rewards", label: "Rewards", icon: Sparkles },
      { to: "/dashboard/vouchers", label: "Vouchers", icon: Ticket },
      { to: "/dashboard/membership", label: "Membership", icon: Crown },
      { to: "/dashboard/referrals", label: "Referrals", icon: Gift },
    ],
  },
  {
    section: "Insights",
    items: [
      {
        to: "/dashboard/notifications",
        label: "Notifications",
        icon: Bell,
        badge: dashboardStats.notifications,
      },
      { to: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
      { to: "/dashboard/activity", label: "Activity", icon: Activity },
    ],
  },
  {
    section: "Support",
    items: [
      { to: "/dashboard/support", label: "Support Center", icon: LifeBuoy },
      { to: "/dashboard/tickets", label: "Tickets", icon: MessagesSquare },
    ],
  },
  {
    section: "Account",
    items: [{ to: "/profile", label: "Settings", icon: Settings }],
  },
] as const;

type NavItem = {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  exact?: boolean;
};

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { user } = useAuth();

  const filteredNav = useMemo(() => {
    if (!search.trim()) return NAV;
    const q = search.toLowerCase();
    return NAV.map((s) => ({
      ...s,
      items: s.items.filter((i) => i.label.toLowerCase().includes(q)),
    })).filter((s) => s.items.length > 0);
  }, [search]);

  return (
    <div className="flex min-h-dvh bg-muted/30">
      {/* Desktop / tablet sidebar */}
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 border-r bg-background transition-[width] duration-300 md:flex md:flex-col",
          collapsed ? "w-16" : "w-64",
        )}
      >
        <SidebarBrand collapsed={collapsed} />
        {!collapsed && (
          <div className="px-3 py-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dashboard"
                className="h-9 pl-8 text-sm"
              />
            </div>
          </div>
        )}
        <nav className="flex-1 space-y-4 overflow-y-auto px-2 pb-4 pt-1">
          {filteredNav.map((section) => (
            <div key={section.section}>
              {!collapsed && (
                <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  {section.section}
                </p>
              )}
              <ul className="space-y-0.5">
                {section.items.map((it) => (
                  <NavLink key={it.to} item={it as NavItem} collapsed={collapsed} path={path} />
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
            <SidebarBrand collapsed={false} />
            <button
              onClick={() => setMobileOpen(false)}
              className="press rounded-lg p-2 hover:bg-muted"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="px-3 pb-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dashboard"
                className="h-9 pl-8 text-sm"
              />
            </div>
          </div>
          <nav
            className="flex-1 space-y-3 overflow-y-auto px-2 pb-6"
            onClick={() => setMobileOpen(false)}
          >
            {filteredNav.map((section) => (
              <div key={section.section}>
                <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  {section.section}
                </p>
                <ul className="space-y-0.5">
                  {section.items.map((it) => (
                    <NavLink key={it.to} item={it as NavItem} collapsed={false} path={path} />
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
            ← Back to store
          </Link>
          <div className="mx-auto flex max-w-md flex-1 items-center">
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search orders, licenses, tickets…" className="h-9 pl-8 text-sm" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/dashboard/notifications" className="relative rounded-lg p-2 hover:bg-muted">
              <Bell className="h-5 w-5" />
              {dashboardStats.notifications > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
                  {dashboardStats.notifications}
                </span>
              )}
            </Link>
            <Link
              to="/profile"
              className="flex items-center gap-2 rounded-full border bg-background px-1 pr-3 py-1 hover:bg-muted"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-xs font-semibold text-white">
                {(user?.fullName ?? "L")[0]}
              </span>
              <span className="hidden text-xs font-medium sm:inline">
                {user?.fullName?.split(" ")[0] ?? "Guest"}
              </span>
            </Link>
          </div>
        </header>
        <main className="flex-1 px-3 py-5 pb-20 sm:px-6 lg:px-8 lg:py-8 md:pb-8">{children}</main>
        <MobileDashNav path={path} />
      </div>
    </div>
  );
}

function SidebarBrand({ collapsed }: { collapsed: boolean }) {
  return (
    <Link to="/" className="flex h-14 items-center gap-2 px-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-800 text-sm font-bold text-white">
        L
      </span>
      {!collapsed && (
        <span className="min-w-0 truncate text-sm font-bold tracking-tight">Lumakara</span>
      )}
    </Link>
  );
}

function NavLink({ item, collapsed, path }: { item: NavItem; collapsed: boolean; path: string }) {
  const Icon = item.icon;
  const active = item.exact ? path === item.to : path.startsWith(item.to);
  return (
    <li>
      <Link
        to={item.to as "/dashboard"}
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

const MOBILE_NAV: {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  exact?: boolean;
}[] = [
  { to: "/dashboard", label: "Home", icon: LayoutDashboard, exact: true },
  { to: "/dashboard/orders", label: "Orders", icon: ShoppingBag },
  { to: "/dashboard/wishlist", label: "Wishlist", icon: Heart },
  { to: "/dashboard/notifications", label: "Alerts", icon: Bell },
  { to: "/profile", label: "Profile", icon: Settings },
];

function MobileDashNav({ path }: { path: string }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 backdrop-blur md:hidden">
      <ul className="flex items-center justify-around px-1 pb-safe">
        {MOBILE_NAV.map((it) => {
          const active = it.exact ? path === it.to : path.startsWith(it.to);
          const Icon = it.icon;
          return (
            <li key={it.to} className="flex-1">
              <Link
                to={it.to as "/dashboard"}
                className={cn(
                  "flex flex-col items-center gap-0.5 px-2 py-2 text-[10px] font-medium",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                <Icon className="h-5 w-5" />
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
