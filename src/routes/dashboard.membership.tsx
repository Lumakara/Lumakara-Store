import { createFileRoute } from "@tanstack/react-router";
import { Crown, Check, Sparkles, Zap, ShieldCheck, Gift } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-store";

export const Route = createFileRoute("/dashboard/membership")({
  component: MembershipPage,
});

const TIERS = [
  {
    name: "Free",
    perks: ["Basic support", "Weekly picks", "Standard downloads"],
    color: "from-brand-300 to-brand-400",
  },
  {
    name: "Plus",
    perks: ["Priority support", "Early product access", "10% loyalty rebate", "Exclusive vouchers"],
    color: "from-brand-500 to-brand-700",
  },
  {
    name: "Pro",
    perks: ["Concierge support", "Beta releases", "20% loyalty rebate", "Free monthly template"],
    color: "from-brand-700 to-brand-800",
  },
  {
    name: "Business",
    perks: ["Dedicated account manager", "Team licenses", "Custom invoicing", "Priority services"],
    color: "from-brand-800 to-brand-900",
  },
];

function MembershipPage() {
  const { user } = useAuth();
  const currentTier = user?.membership ?? "Free";
  const currentIdx = TIERS.findIndex((t) => t.name === currentTier);
  const nextTier = TIERS[currentIdx + 1];
  const spend = 5900000;
  const nextTarget = 10000000;

  return (
    <div className="space-y-5">
      <Breadcrumbs items={[{ label: "Dashboard", to: "/dashboard" }, { label: "Membership" }]} />
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Membership</h1>
        <p className="text-sm text-muted-foreground">Unlock premium perks as you shop.</p>
      </header>

      <Card className="relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 p-6 text-brand-50">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-100/10 blur-2xl" />
        <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-widest text-brand-100/70">Current tier</p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <h2 className="text-3xl font-bold">{currentTier}</h2>
              <Badge className="gap-1 bg-brand-100/15 text-brand-50 hover:bg-brand-100/20">
                <Crown className="h-3 w-3" /> Loyalty member
              </Badge>
            </div>
            {nextTier && (
              <div className="mt-4 max-w-sm">
                <div className="flex items-center justify-between text-xs text-brand-100/70">
                  <span>Progress to {nextTier.name}</span>
                  <span className="tabular-nums">{Math.round((spend / nextTarget) * 100)}%</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-brand-100/20">
                  <div
                    className="h-full rounded-full bg-brand-100"
                    style={{ width: `${(spend / nextTarget) * 100}%` }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-brand-100/70">
                  Rp {(nextTarget - spend).toLocaleString("id-ID")} more spend to reach{" "}
                  {nextTier.name}
                </p>
              </div>
            )}
          </div>
          <Crown className="h-20 w-20 text-brand-100/30" />
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {TIERS.map((t, i) => {
          const active = t.name === currentTier;
          const locked = i > currentIdx;
          return (
            <Card
              key={t.name}
              className={cn(
                "relative overflow-hidden p-5 transition-all",
                active && "ring-2 ring-primary",
                !locked && !active && "opacity-80",
              )}
            >
              <div className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r", t.color)} />
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">{t.name}</p>
                {active && <Badge>Current</Badge>}
              </div>
              <ul className="mt-3 space-y-1.5">
                {t.perks.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-xs">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{p}</span>
                  </li>
                ))}
              </ul>
              {locked && (
                <Button size="sm" variant="outline" className="mt-4 w-full" disabled>
                  Unlock via spend
                </Button>
              )}
            </Card>
          );
        })}
      </div>

      <Card className="p-5">
        <h3 className="text-sm font-semibold">Membership benefits</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {[
            { icon: Sparkles, t: "Loyalty rebate", d: "Earn points on every rupiah spent." },
            { icon: Zap, t: "Early access", d: "See new products before anyone else." },
            {
              icon: ShieldCheck,
              t: "Priority support",
              d: "Skip the queue with faster responses.",
            },
          ].map((b) => (
            <div key={b.t} className="rounded-lg border bg-muted/30 p-4">
              <b.icon className="h-4 w-4 text-primary" />
              <p className="mt-2 text-sm font-semibold">{b.t}</p>
              <p className="mt-1 text-xs text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
