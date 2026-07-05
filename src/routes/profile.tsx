import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  User as UserIcon,
  Mail,
  Phone,
  Globe,
  Languages,
  Pencil,
  Save,
  X,
  Check,
  ShieldCheck,
  Bell,
  Palette,
  Lock,
  LogOut,
  Trash2,
  AlertTriangle,
  Camera,
  Sparkles,
  BadgeCheck,
  ShoppingBag,
  Heart,
  Gift,
  Package,
  Wrench,
  KeyRound,
  Smartphone,
  Activity,
  Monitor,
  Sun,
  Moon,
  Loader2,
  Eye,
  ChevronRight,
  Copy,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";

import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";
import { AppFooter } from "@/components/sections/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Reveal } from "@/components/reveal";
import { Progress } from "@/components/ui/progress";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FloatingInput, PasswordInput } from "@/components/floating-input";
import { GoogleIcon } from "@/components/auth-layout";
import { useTheme } from "@/components/theme-provider";
import {
  hydrateAuth,
  useAuth,
  signOut,
  updateProfile,
  updateNotifications,
  updatePrivacy,
  updateConnections,
  computeProfileCompletion,
  type User,
} from "@/lib/auth-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
  head: () => ({
    meta: [
      { title: "Your profile — Lumakara Store" },
      { name: "description", content: "Manage your Lumakara account, security, and preferences." },
      { property: "og:title", content: "Your profile — Lumakara Store" },
      { property: "og:description", content: "Manage your Lumakara account." },
      { name: "robots", content: "noindex" },
    ],
  }),
});

type SectionKey =
  | "overview"
  | "personal"
  | "security"
  | "notifications"
  | "preferences"
  | "privacy"
  | "connections"
  | "danger";

const sections: { key: SectionKey; label: string; icon: typeof UserIcon }[] = [
  { key: "overview", label: "Overview", icon: Sparkles },
  { key: "personal", label: "Personal info", icon: UserIcon },
  { key: "security", label: "Security", icon: ShieldCheck },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "preferences", label: "Preferences", icon: Palette },
  { key: "privacy", label: "Privacy", icon: Lock },
  { key: "connections", label: "Connections", icon: KeyRound },
  { key: "danger", label: "Danger zone", icon: AlertTriangle },
];

function ProfilePage() {
  const navigate = useNavigate();
  const { user, hydrated } = useAuth();
  const [section, setSection] = useState<SectionKey>("overview");
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => hydrateAuth(), []);
  useEffect(() => {
    if (hydrated && !user) navigate({ to: "/login", replace: true });
  }, [hydrated, user, navigate]);

  if (!hydrated || !user) {
    return (
      <div className="min-h-dvh bg-background text-foreground">
        <AppHeader />
        <main className="container-app pt-8 pb-16">
          <ProfileSkeleton />
        </main>
      </div>
    );
  }

  const completion = computeProfileCompletion(user);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <AppHeader />

      <main className="container-app pt-6 pb-24 md:pb-16">
        <Breadcrumbs items={[{ label: "Account" }]} />

        {/* Banner + avatar */}
        <ProfileHero user={user} />

        {/* Layout: sidebar + content */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Sidebar (desktop) */}
          <aside className="hidden lg:block">
            <nav className="sticky top-24 space-y-1 rounded-3xl border border-border bg-card p-2">
              {sections.map((s) => (
                <button
                  key={s.key}
                  onClick={() => setSection(s.key)}
                  className={cn(
                    "press flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all",
                    section === s.key
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : s.key === "danger"
                        ? "text-destructive hover:bg-destructive/10"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )}
                >
                  <s.icon className="h-4 w-4" />
                  <span className="flex-1 text-left">{s.label}</span>
                  {section === s.key && <ChevronRight className="h-3.5 w-3.5 opacity-70" />}
                </button>
              ))}
              <div className="my-2 border-t border-border" />
              <button
                onClick={() => signOut()}
                className="press flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </nav>

            <div className="mt-4">
              <CompletionCard completion={completion} />
            </div>
          </aside>

          {/* Mobile / tablet nav trigger */}
          <div className="lg:hidden">
            <Sheet open={navOpen} onOpenChange={setNavOpen}>
              <SheetTrigger asChild>
                <button className="press flex w-full items-center justify-between rounded-2xl border border-border bg-card p-3 text-sm font-medium">
                  <span className="inline-flex items-center gap-2">
                    {(() => {
                      const s = sections.find((x) => x.key === section)!;
                      return (
                        <>
                          <s.icon className="h-4 w-4 text-primary" />
                          {s.label}
                        </>
                      );
                    })()}
                  </span>
                  <ChevronRight className="h-4 w-4 rotate-90 text-muted-foreground" />
                </button>
              </SheetTrigger>
              <SheetContent side="bottom" className="rounded-t-3xl">
                <SheetHeader className="mb-3">
                  <SheetTitle>Account</SheetTitle>
                </SheetHeader>
                <div className="grid gap-1">
                  {sections.map((s) => (
                    <button
                      key={s.key}
                      onClick={() => {
                        setSection(s.key);
                        setNavOpen(false);
                      }}
                      className={cn(
                        "press flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium",
                        section === s.key
                          ? "bg-primary text-primary-foreground"
                          : s.key === "danger"
                            ? "text-destructive hover:bg-destructive/10"
                            : "hover:bg-secondary",
                      )}
                    >
                      <s.icon className="h-4 w-4" />
                      {s.label}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      setNavOpen(false);
                      signOut();
                    }}
                    className="press mt-2 flex w-full items-center gap-3 rounded-2xl border border-border px-3 py-3 text-sm font-medium"
                  >
                    <LogOut className="h-4 w-4" /> Sign out
                  </button>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Content */}
          <div className="min-w-0 space-y-6">
            {section === "overview" && (
              <OverviewSection user={user} completion={completion} onGo={setSection} />
            )}
            {section === "personal" && <PersonalSection user={user} />}
            {section === "security" && <SecuritySection user={user} />}
            {section === "notifications" && <NotificationsSection user={user} />}
            {section === "preferences" && <PreferencesSection user={user} />}
            {section === "privacy" && <PrivacySection user={user} />}
            {section === "connections" && <ConnectionsSection user={user} />}
            {section === "danger" && <DangerSection />}
          </div>
        </div>
      </main>

      <AppFooter />
      <div className="h-20 md:hidden" aria-hidden />
      <BottomNav />
    </div>
  );
}

// ============= Hero =============
function ProfileHero({ user }: { user: User }) {
  return (
    <Reveal>
      <div className="relative mt-4 overflow-hidden rounded-3xl border border-border">
        <div
          className="h-40 sm:h-48"
          style={{
            background:
              "linear-gradient(120deg, oklch(0.32 0.09 160) 0%, oklch(0.42 0.12 158) 50%, oklch(0.24 0.07 165) 100%)",
          }}
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-16 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
          <button
            aria-label="Change banner"
            onClick={() => toast.info("Banner upload coming soon")}
            className="press absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/30 text-white backdrop-blur hover:bg-black/40"
          >
            <Camera className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:pb-6">
          <div className="-mt-14 flex items-end gap-4 sm:-mt-16">
            <div className="relative">
              <div className="grid h-24 w-24 place-items-center rounded-3xl border-4 border-background bg-gradient-to-br from-brand-100 to-brand-400/60 text-3xl font-semibold text-brand-800 shadow-lg dark:from-brand-800 dark:to-brand-900 dark:text-brand-100 sm:h-28 sm:w-28">
                {user.fullName[0]?.toUpperCase() ?? "U"}
              </div>
              <button
                aria-label="Change avatar"
                onClick={() => toast.info("Avatar upload coming soon")}
                className="press absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full border-2 border-background bg-primary text-primary-foreground shadow-md hover:scale-105"
                style={{ transitionTimingFunction: "var(--ease-spring)" }}
              >
                <Camera className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="min-w-0 pb-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <h1 className="truncate text-xl font-semibold tracking-tight sm:text-2xl">
                  {user.fullName}
                </h1>
                {user.verified && (
                  <BadgeCheck className="h-4 w-4 text-primary" aria-label="Verified" />
                )}
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                  {user.membership}
                </span>
              </div>
              <div className="mt-1 text-sm text-muted-foreground">@{user.username}</div>
              <div className="mt-0.5 text-xs text-muted-foreground">
                Member since {new Date(user.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" className="press rounded-full" size="sm" asChild>
              <Link to="/profile">
                <Eye className="h-4 w-4" /> Public view
              </Link>
            </Button>
            <Button className="press rounded-full" size="sm" asChild>
              <Link to="/products">
                Continue shopping <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

// ============= Overview =============
function OverviewSection({
  user,
  completion,
  onGo,
}: {
  user: User;
  completion: ReturnType<typeof computeProfileCompletion>;
  onGo: (s: SectionKey) => void;
}) {
  const stats = [
    { label: "Orders", value: 12, icon: ShoppingBag, tone: "text-primary bg-primary/10" },
    {
      label: "Purchases",
      value: "Rp 2.4M",
      icon: Gift,
      tone: "text-emerald-600 bg-emerald-500/10",
    },
    { label: "Wishlist", value: 8, icon: Heart, tone: "text-destructive bg-destructive/10" },
    { label: "Reward points", value: 1240, icon: Sparkles, tone: "text-warning bg-warning/10" },
    { label: "Active licenses", value: 5, icon: Package, tone: "text-primary bg-primary/10" },
    {
      label: "Active services",
      value: 2,
      icon: Wrench,
      tone: "text-brand-700 bg-brand-100 dark:text-brand-100 dark:bg-brand-800/50",
    },
  ];
  return (
    <div className="space-y-6">
      <Reveal>
        <div className="lg:hidden">
          <CompletionCard completion={completion} />
        </div>
      </Reveal>

      <Reveal delay={60}>
        <div>
          <SectionHeader title="Account overview" subtitle="Your activity at a glance." />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 40}>
                <div className="rounded-2xl border border-border bg-card p-4 lift">
                  <div className={cn("grid h-9 w-9 place-items-center rounded-xl", s.tone)}>
                    <s.icon className="h-4 w-4" />
                  </div>
                  <div className="mt-3 text-2xl font-semibold tracking-tight">{s.value}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div>
          <SectionHeader title="Notifications" subtitle="Latest updates on your account." />
          <EmptyState
            icon={Bell}
            title="You're all caught up"
            hint="Order updates and product news will appear here."
          />
        </div>
      </Reveal>

      <Reveal delay={140}>
        <div className="grid gap-3 sm:grid-cols-2">
          <QuickCard
            title="Security recommendations"
            hint={
              user.twoFactorEnabled
                ? "Two-factor authentication is on."
                : "Enable two-factor auth to secure your account."
            }
            icon={ShieldCheck}
            action="Manage"
            onClick={() => onGo("security")}
          />
          <QuickCard
            title="Personalize preferences"
            hint="Update language, currency, and theme."
            icon={Palette}
            action="Open"
            onClick={() => onGo("preferences")}
          />
        </div>
      </Reveal>
    </div>
  );
}

function QuickCard({
  title,
  hint,
  icon: Icon,
  action,
  onClick,
}: {
  title: string;
  hint: string;
  icon: typeof UserIcon;
  action: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="press flex items-start gap-3 rounded-2xl border border-border bg-card p-4 text-left lift"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold">{title}</div>
        <div className="mt-0.5 text-xs text-muted-foreground">{hint}</div>
      </div>
      <span className="mt-1 text-xs font-medium text-primary">{action}</span>
    </button>
  );
}

function CompletionCard({
  completion,
}: {
  completion: ReturnType<typeof computeProfileCompletion>;
}) {
  return (
    <div className="rounded-3xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Profile completion
          </div>
          <div className="mt-1 text-2xl font-semibold tracking-tighter">{completion.pct}%</div>
        </div>
        <div
          className="relative h-14 w-14 rounded-full"
          style={{
            background: `conic-gradient(hsl(var(--primary)) ${completion.pct * 3.6}deg, hsl(var(--secondary)) 0)`,
          }}
        >
          <div className="absolute inset-1.5 grid place-items-center rounded-full bg-card text-xs font-bold text-primary">
            {completion.pct}%
          </div>
        </div>
      </div>
      <Progress value={completion.pct} className="mt-3 h-1.5" />
      <ul className="mt-3 space-y-1.5">
        {completion.missing.map((m) => (
          <li key={m.key} className="flex items-center gap-2 text-xs">
            <span
              className={cn(
                "grid h-4 w-4 place-items-center rounded-full",
                m.done
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                  : "bg-secondary text-muted-foreground",
              )}
            >
              {m.done ? <Check className="h-3 w-3" /> : <X className="h-3 w-3 opacity-40" />}
            </span>
            <span className={m.done ? "line-through text-muted-foreground" : ""}>{m.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ============= Personal info =============
function PersonalSection({ user }: { user: User }) {
  return (
    <div className="space-y-4">
      <SectionHeader
        title="Personal information"
        subtitle="Keep your details accurate and up to date."
      />

      <EditableCard
        label="Full name"
        value={user.fullName}
        icon={UserIcon}
        onSave={(v) => updateProfile({ fullName: v })}
      />
      <EditableCard
        label="Username"
        value={user.username}
        icon={UserIcon}
        onSave={(v) => updateProfile({ username: v.replace(/\s+/g, "") })}
        prefix="@"
      />
      <EditableCard
        label="Email address"
        value={user.email}
        icon={Mail}
        onSave={(v) => updateProfile({ email: v })}
        validate={(v) => (/^\S+@\S+\.\S+$/.test(v) ? undefined : "Enter a valid email")}
      />
      <EditableCard
        label="Phone number"
        value={user.phone ?? ""}
        placeholder="+62 ..."
        icon={Phone}
        onSave={(v) => updateProfile({ phone: v || undefined })}
      />
      <EditableCard
        label="Short bio"
        value={user.bio ?? ""}
        placeholder="A sentence or two about you"
        icon={UserIcon}
        multiline
        onSave={(v) => updateProfile({ bio: v || undefined })}
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <SelectCard
          label="Preferred language"
          value={user.language}
          icon={Languages}
          onChange={(v) => updateProfile({ language: v as "en" | "id" })}
          options={[
            { value: "en", label: "English" },
            { value: "id", label: "Bahasa Indonesia" },
          ]}
        />
        <SelectCard
          label="Preferred currency"
          value={user.currency}
          icon={Globe}
          onChange={(v) => updateProfile({ currency: v as "IDR" | "USD" })}
          options={[
            { value: "IDR", label: "IDR — Rupiah" },
            { value: "USD", label: "USD — US Dollar" },
          ]}
        />
      </div>
    </div>
  );
}

function EditableCard({
  label,
  value,
  icon: Icon,
  onSave,
  placeholder,
  prefix,
  multiline,
  validate,
}: {
  label: string;
  value: string;
  icon: typeof UserIcon;
  onSave: (v: string) => void;
  placeholder?: string;
  prefix?: string;
  multiline?: boolean;
  validate?: (v: string) => string | undefined;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [saved, setSaved] = useState(false);

  useEffect(() => setDraft(value), [value]);

  const commit = async () => {
    if (validate) {
      const err = validate(draft.trim());
      if (err) {
        setError(err);
        return;
      }
    }
    setSaving(true);
    await new Promise((r) => setTimeout(r, 350));
    onSave(draft.trim());
    setSaving(false);
    setSaved(true);
    setEditing(false);
    toast.success(`${label} updated`);
    setTimeout(() => setSaved(false), 1600);
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-4 lift">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {label}
            </div>
            {editing ? (
              <div className="mt-2">
                {multiline ? (
                  <textarea
                    rows={3}
                    value={draft}
                    onChange={(e) => {
                      setDraft(e.target.value);
                      if (error) setError(undefined);
                    }}
                    placeholder={placeholder}
                    className="w-full rounded-xl border border-input bg-background p-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                ) : (
                  <input
                    autoFocus
                    value={draft}
                    onChange={(e) => {
                      setDraft(e.target.value);
                      if (error) setError(undefined);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") commit();
                      if (e.key === "Escape") {
                        setDraft(value);
                        setEditing(false);
                      }
                    }}
                    placeholder={placeholder}
                    className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                )}
                {error && (
                  <p className="mt-1.5 text-xs text-destructive animate-[fade-in_0.2s_var(--ease-apple)]">
                    {error}
                  </p>
                )}
              </div>
            ) : (
              <div className="mt-1 truncate text-sm font-medium">
                {value ? (
                  <>
                    {prefix}
                    {value}
                  </>
                ) : (
                  <span className="text-muted-foreground">{placeholder ?? "Not set"}</span>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {editing ? (
            <>
              <Button
                size="icon"
                variant="ghost"
                aria-label="Cancel"
                onClick={() => {
                  setDraft(value);
                  setEditing(false);
                  setError(undefined);
                }}
                className="press h-9 w-9 rounded-full"
              >
                <X className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                aria-label="Save"
                disabled={saving}
                onClick={commit}
                className="press h-9 w-9 rounded-full"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
              </Button>
            </>
          ) : (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setEditing(true)}
              className="press rounded-full"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </Button>
          )}
        </div>
      </div>
      {saved && (
        <div className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-600 animate-[fade-in_0.3s_var(--ease-apple)] dark:text-emerald-400">
          <Check className="h-3 w-3" /> Saved
        </div>
      )}
    </div>
  );
}

function SelectCard({
  label,
  value,
  icon: Icon,
  onChange,
  options,
}: {
  label: string;
  value: string;
  icon: typeof UserIcon;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 lift">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {label}
          </div>
          <select
            value={value}
            onChange={(e) => {
              onChange(e.target.value);
              toast.success(`${label} updated`);
            }}
            className="mt-1 h-9 w-full rounded-xl border border-input bg-background px-2 text-sm font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

// ============= Security =============
function SecuritySection({ user }: { user: User }) {
  const [changing, setChanging] = useState(false);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (next.length < 8) {
      toast.error("New password must be at least 8 characters");
      return;
    }
    if (next !== confirm) {
      toast.error("Passwords don't match");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setCurrent("");
    setNext("");
    setConfirm("");
    setChanging(false);
    toast.success("Password updated");
  };

  return (
    <div className="space-y-4">
      <SectionHeader
        title="Account security"
        subtitle="Protect your account with strong credentials and 2FA."
      />

      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
              <KeyRound className="h-4 w-4" />
            </span>
            <div>
              <div className="text-sm font-semibold">Change password</div>
              <div className="text-xs text-muted-foreground">Last updated 42 days ago</div>
            </div>
          </div>
          <Button
            size="sm"
            variant={changing ? "ghost" : "outline"}
            onClick={() => setChanging((c) => !c)}
            className="press rounded-full"
          >
            {changing ? "Cancel" : "Change"}
          </Button>
        </div>
        {changing && (
          <form
            onSubmit={submit}
            className="mt-4 space-y-3 animate-[fade-in_0.2s_var(--ease-apple)]"
          >
            <PasswordInput
              label="Current password"
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
            />
            <PasswordInput
              label="New password"
              value={next}
              onChange={(e) => setNext(e.target.value)}
              showStrength
              showChecklist
            />
            <PasswordInput
              label="Confirm new password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
            <Button type="submit" disabled={loading} className="press h-11 w-full rounded-full">
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Updating…
                </>
              ) : (
                "Update password"
              )}
            </Button>
          </form>
        )}
      </div>

      <ToggleCard
        icon={Smartphone}
        title="Two-factor authentication"
        hint={
          user.twoFactorEnabled
            ? "Extra layer of protection is on."
            : "Recommended — protect against unauthorized sign-in."
        }
        checked={user.twoFactorEnabled}
        onChange={(v) => {
          updateProfile({ twoFactorEnabled: v });
          toast.success(v ? "Two-factor enabled" : "Two-factor disabled");
        }}
      />

      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="mb-3 flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
            <Monitor className="h-4 w-4" />
          </span>
          <div>
            <div className="text-sm font-semibold">Active sessions</div>
            <div className="text-xs text-muted-foreground">Devices signed in to your account</div>
          </div>
        </div>
        <div className="space-y-2">
          {[
            {
              device: "MacBook Pro · Chrome",
              where: "Jakarta, ID",
              when: "Active now",
              current: true,
            },
            { device: "iPhone 15 · Safari", where: "Jakarta, ID", when: "2 hours ago" },
          ].map((s) => (
            <div
              key={s.device}
              className="flex items-center justify-between rounded-xl border border-border/60 bg-muted/40 p-3"
            >
              <div className="min-w-0">
                <div className="truncate text-sm font-medium">
                  {s.device}
                  {s.current && (
                    <span className="ml-2 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                      This device
                    </span>
                  )}
                </div>
                <div className="text-xs text-muted-foreground">
                  {s.where} · {s.when}
                </div>
              </div>
              {!s.current && (
                <button
                  onClick={() => toast.success("Session ended")}
                  className="press text-xs font-medium text-destructive hover:underline"
                >
                  Sign out
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="mb-3 flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
            <Activity className="h-4 w-4" />
          </span>
          <div>
            <div className="text-sm font-semibold">Recent activity</div>
            <div className="text-xs text-muted-foreground">Last 30 days</div>
          </div>
        </div>
        <ul className="space-y-2 text-sm">
          {[
            { label: "Successful sign-in", meta: "Jakarta, ID · Today" },
            { label: "Password not changed", meta: "42 days ago" },
            { label: "New device authorized", meta: "iPhone 15 · 2 hours ago" },
          ].map((r) => (
            <li
              key={r.label}
              className="flex items-center justify-between rounded-xl bg-muted/40 p-3"
            >
              <span className="font-medium">{r.label}</span>
              <span className="text-xs text-muted-foreground">{r.meta}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ============= Notifications =============
function NotificationsSection({ user }: { user: User }) {
  const items: { key: keyof User["notifications"]; label: string; hint: string }[] = [
    { key: "email", label: "Email notifications", hint: "Receive important account emails." },
    { key: "promotions", label: "Promotions", hint: "Deals, vouchers, and flash sales." },
    {
      key: "orderUpdates",
      label: "Order updates",
      hint: "Delivery, license, and receipt updates.",
    },
    { key: "newsletter", label: "Newsletter", hint: "Weekly digest — no spam." },
    { key: "blogUpdates", label: "Blog updates", hint: "New posts and long-form articles." },
    { key: "securityAlerts", label: "Security alerts", hint: "Sign-ins, changes, and warnings." },
  ];
  return (
    <div className="space-y-4">
      <SectionHeader title="Notification preferences" subtitle="Choose what lands in your inbox." />
      {items.map((i) => (
        <ToggleCard
          key={i.key}
          title={i.label}
          hint={i.hint}
          icon={Bell}
          checked={user.notifications[i.key]}
          onChange={(v) => {
            updateNotifications({ [i.key]: v } as Partial<User["notifications"]>);
            toast.success(`${i.label} ${v ? "enabled" : "disabled"}`);
          }}
        />
      ))}
    </div>
  );
}

// ============= Preferences =============
function PreferencesSection({ user }: { user: User }) {
  const { theme, setTheme } = useTheme();
  const [systemMode, setSystemMode] = useState(false);

  const applySystem = () => {
    setSystemMode(true);
    const sys =
      typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    setTheme(sys);
    toast.success("Following system theme");
  };

  return (
    <div className="space-y-4">
      <SectionHeader
        title="Preferences"
        subtitle="Customize how Lumakara looks and speaks to you."
      />

      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="mb-3 flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
            <Palette className="h-4 w-4" />
          </span>
          <div>
            <div className="text-sm font-semibold">Appearance</div>
            <div className="text-xs text-muted-foreground">
              {systemMode ? "Following your system" : "Manual selection"}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <ThemeOption active={systemMode} onClick={applySystem} icon={Monitor} label="System" />
          <ThemeOption
            active={!systemMode && theme === "light"}
            onClick={() => {
              setSystemMode(false);
              setTheme("light");
              toast.success("Light theme");
            }}
            icon={Sun}
            label="Light"
          />
          <ThemeOption
            active={!systemMode && theme === "dark"}
            onClick={() => {
              setSystemMode(false);
              setTheme("dark");
              toast.success("Dark theme");
            }}
            icon={Moon}
            label="Dark"
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <SelectCard
          label="Language"
          value={user.language}
          icon={Languages}
          onChange={(v) => updateProfile({ language: v as "en" | "id" })}
          options={[
            { value: "en", label: "English" },
            { value: "id", label: "Bahasa Indonesia" },
          ]}
        />
        <SelectCard
          label="Currency"
          value={user.currency}
          icon={Globe}
          onChange={(v) => updateProfile({ currency: v as "IDR" | "USD" })}
          options={[
            { value: "IDR", label: "IDR — Rupiah" },
            { value: "USD", label: "USD — US Dollar" },
          ]}
        />
      </div>

      <div className="rounded-2xl border border-dashed border-border bg-card/40 p-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2 text-foreground">
          <Package className="h-4 w-4" />
          <span className="font-semibold">Address book</span>
        </div>
        <p className="mt-1 text-xs">
          Ready for future physical product expansion. No addresses on file yet.
        </p>
      </div>
    </div>
  );
}

function ThemeOption({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: typeof UserIcon;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "press flex flex-col items-center gap-1.5 rounded-2xl border p-4 text-sm font-medium transition-all",
        active
          ? "border-primary bg-primary/5 text-primary shadow-sm"
          : "border-border bg-background hover:border-primary/40",
      )}
    >
      <Icon className="h-5 w-5" />
      {label}
      {active && (
        <span className="mt-1 h-1 w-6 rounded-full bg-primary animate-[scale-in_0.2s_var(--ease-apple)]" />
      )}
    </button>
  );
}

// ============= Privacy =============
function PrivacySection({ user }: { user: User }) {
  const items: { key: keyof User["privacy"]; label: string; hint: string }[] = [
    { key: "publicProfile", label: "Public profile", hint: "Allow others to view your profile." },
    {
      key: "marketing",
      label: "Marketing preferences",
      hint: "Personalized offers and campaigns.",
    },
    {
      key: "personalized",
      label: "Personalized recommendations",
      hint: "Tailored product suggestions.",
    },
    { key: "analytics", label: "Analytics", hint: "Anonymous usage data to improve the product." },
  ];
  return (
    <div className="space-y-4">
      <SectionHeader
        title="Privacy settings"
        subtitle="Control how your data is used across Lumakara."
      />
      {items.map((i) => (
        <ToggleCard
          key={i.key}
          title={i.label}
          hint={i.hint}
          icon={Lock}
          checked={user.privacy[i.key]}
          onChange={(v) => {
            updatePrivacy({ [i.key]: v } as Partial<User["privacy"]>);
            toast.success(`${i.label} ${v ? "enabled" : "disabled"}`);
          }}
        />
      ))}
    </div>
  );
}

// ============= Connections =============
function ConnectionsSection({ user }: { user: User }) {
  return (
    <div className="space-y-4">
      <SectionHeader title="Connected accounts" subtitle="Sign in faster and sync your identity." />

      <ConnectionRow
        title="Google"
        hint="Sign in with your Google account."
        icon={<GoogleIcon className="h-5 w-5" />}
        connected={user.connections.google}
        onToggle={() => {
          updateConnections({ google: !user.connections.google });
          toast.success(user.connections.google ? "Google disconnected" : "Google connected");
        }}
      />
      <ConnectionRow
        title="Apple"
        hint="Sign in with your Apple ID."
        icon={
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
          </svg>
        }
        connected={user.connections.apple}
        onToggle={() => {
          updateConnections({ apple: !user.connections.apple });
          toast.success(user.connections.apple ? "Apple disconnected" : "Apple connected");
        }}
      />

      <EmptyState
        icon={KeyRound}
        title="More integrations coming"
        hint="GitHub, Notion, Figma and more soon."
      />
    </div>
  );
}

function ConnectionRow({
  title,
  hint,
  icon,
  connected,
  onToggle,
}: {
  title: string;
  hint: string;
  icon: React.ReactNode;
  connected: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 lift">
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-secondary">
          {icon}
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-sm font-semibold">
            {title}
            {connected && (
              <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                Connected
              </span>
            )}
          </div>
          <div className="text-xs text-muted-foreground">{hint}</div>
        </div>
      </div>
      <Button
        size="sm"
        variant={connected ? "outline" : "default"}
        onClick={onToggle}
        className="press rounded-full"
      >
        {connected ? "Disconnect" : "Connect"}
      </Button>
    </div>
  );
}

// ============= Danger =============
function DangerSection() {
  const navigate = useNavigate();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmDeactivate, setConfirmDeactivate] = useState(false);
  const [confirmText, setConfirmText] = useState("");

  const doSignOut = () => {
    signOut();
    toast.success("Signed out");
    navigate({ to: "/login", replace: true });
  };

  return (
    <div className="space-y-4">
      <SectionHeader
        title="Danger zone"
        subtitle="Irreversible actions. Please proceed with care."
        tone="destructive"
      />

      <div className="rounded-2xl border border-border bg-card p-4 lift">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-semibold">Sign out</div>
            <div className="mt-0.5 text-xs text-muted-foreground">
              End your session on this device.
            </div>
          </div>
          <Button variant="outline" onClick={doSignOut} className="press rounded-full">
            <LogOut className="h-4 w-4" /> Sign out
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4 lift">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-semibold">Deactivate account</div>
            <div className="mt-0.5 text-xs text-muted-foreground">
              Temporarily disable your profile. You can reactivate any time.
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => setConfirmDeactivate(true)}
            className="press rounded-full"
          >
            Deactivate
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-destructive/40 bg-destructive/5 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-destructive">Delete account</div>
            <div className="mt-0.5 text-xs text-muted-foreground">
              Permanently delete your account and all associated data.
            </div>
          </div>
          <Button
            variant="destructive"
            onClick={() => setConfirmDelete(true)}
            className="press rounded-full"
          >
            <Trash2 className="h-4 w-4" /> Delete
          </Button>
        </div>
      </div>

      {/* Deactivate confirm */}
      <Dialog open={confirmDeactivate} onOpenChange={setConfirmDeactivate}>
        <DialogContent className="sm:rounded-3xl">
          <DialogHeader>
            <DialogTitle>Deactivate your account?</DialogTitle>
            <DialogDescription>
              Your profile will be hidden. Sign back in any time to reactivate.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-2">
            <Button
              variant="ghost"
              onClick={() => setConfirmDeactivate(false)}
              className="press rounded-full"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                setConfirmDeactivate(false);
                toast.info("Account deactivated (demo)");
              }}
              className="press rounded-full"
            >
              Deactivate
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirm */}
      <Dialog
        open={confirmDelete}
        onOpenChange={(v) => {
          setConfirmDelete(v);
          if (!v) setConfirmText("");
        }}
      >
        <DialogContent className="sm:rounded-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-4 w-4" />
              Permanently delete account
            </DialogTitle>
            <DialogDescription>
              This action is irreversible. Type{" "}
              <span className="font-mono font-semibold text-foreground">DELETE</span> to confirm.
            </DialogDescription>
          </DialogHeader>
          <input
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-destructive focus:ring-2 focus:ring-destructive/20"
            placeholder="Type DELETE to confirm"
          />
          <DialogFooter className="mt-2">
            <Button
              variant="ghost"
              onClick={() => setConfirmDelete(false)}
              className="press rounded-full"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={confirmText !== "DELETE"}
              onClick={() => {
                setConfirmDelete(false);
                signOut();
                toast.success("Account deleted (demo)");
                navigate({ to: "/", replace: true });
              }}
              className="press rounded-full"
            >
              <Trash2 className="h-4 w-4" /> Delete account
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ============= Shared =============
function SectionHeader({
  title,
  subtitle,
  tone,
}: {
  title: string;
  subtitle?: string;
  tone?: "destructive";
}) {
  return (
    <div>
      <h2
        className={cn(
          "text-xl font-semibold tracking-tight sm:text-2xl",
          tone === "destructive" && "text-destructive",
        )}
      >
        {title}
      </h2>
      {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function ToggleCard({
  icon: Icon,
  title,
  hint,
  checked,
  onChange,
}: {
  icon: typeof UserIcon;
  title: string;
  hint: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="press flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 lift">
      <span className="flex min-w-0 items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-4 w-4" />
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold">{title}</span>
          <span className="block text-xs text-muted-foreground">{hint}</span>
        </span>
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors",
          checked ? "bg-primary" : "bg-secondary",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-background shadow-sm transition-all",
            checked ? "left-[22px]" : "left-0.5",
          )}
          style={{ transitionTimingFunction: "var(--ease-spring)", transitionDuration: "250ms" }}
        />
      </span>
    </label>
  );
}

function EmptyState({
  icon: Icon,
  title,
  hint,
}: {
  icon: typeof UserIcon;
  title: string;
  hint?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/50 py-10 text-center">
      <span className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </span>
      <p className="text-sm font-medium">{title}</p>
      {hint && <p className="mt-1 max-w-xs text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div>
      <Skeleton className="mt-4 h-48 w-full rounded-3xl" />
      <div className="mt-6 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <Skeleton className="hidden h-96 rounded-3xl lg:block" />
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
