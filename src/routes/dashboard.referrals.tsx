import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Copy, Gift, Users, TrendingUp, Share2, MessageCircle, Send, Mail } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AnimatedCounter } from "@/components/animated-counter";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard/referrals")({
  component: ReferralsPage,
});

function ReferralsPage() {
  const [copied, setCopied] = useState(false);
  const code = "LUMA-YOU-8823";
  const link = `https://lumakara.store/?ref=${code}`;

  const copy = (t: string) => {
    navigator.clipboard.writeText(t);
    setCopied(true);
    toast.success("Copied");
    setTimeout(() => setCopied(false), 1200);
  };

  const stats = [
    { label: "Invited", value: 12, icon: Users },
    { label: "Signed up", value: 7, icon: TrendingUp },
    { label: "Rewards earned", value: 5500, icon: Gift, suffix: "pts" },
  ];

  return (
    <div className="space-y-5">
      <Breadcrumbs items={[{ label: "Dashboard", to: "/dashboard" }, { label: "Referrals" }]} />
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Referral Center</h1>
        <p className="text-sm text-muted-foreground">Invite friends and both of you get rewards.</p>
      </header>

      <Card className="relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 p-6 text-brand-50">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-100/10 blur-2xl" />
        <div className="relative grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-widest text-brand-100/70">
              Your referral code
            </p>
            <div className="mt-2 flex items-center gap-2">
              <code className="rounded-lg bg-brand-100/15 px-3 py-2 font-mono text-lg font-bold tracking-widest backdrop-blur">
                {code}
              </code>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => copy(code)}
                className={cn(
                  "bg-brand-100 text-brand-900 hover:bg-brand-100/90",
                  copied && "bg-emerald-400",
                )}
              >
                <Copy className="h-3.5 w-3.5" /> Copy
              </Button>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-brand-100/70">Share link</p>
            <div className="mt-2 flex items-center gap-2">
              <code className="min-w-0 flex-1 truncate rounded-lg bg-brand-100/15 px-3 py-2 font-mono text-xs backdrop-blur">
                {link}
              </code>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => copy(link)}
                className="bg-brand-100 text-brand-900 hover:bg-brand-100/90"
              >
                <Share2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
        <div className="relative mt-5 flex flex-wrap gap-2">
          <Button
            variant="secondary"
            className="bg-brand-100/15 text-brand-50 hover:bg-brand-100/25"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </Button>
          <Button
            variant="secondary"
            className="bg-brand-100/15 text-brand-50 hover:bg-brand-100/25"
          >
            <Send className="h-4 w-4" /> Telegram
          </Button>
          <Button
            variant="secondary"
            className="bg-brand-100/15 text-brand-50 hover:bg-brand-100/25"
          >
            <Mail className="h-4 w-4" /> Email
          </Button>
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <s.icon className="h-4 w-4" />
              <p className="text-xs font-semibold uppercase tracking-widest">{s.label}</p>
            </div>
            <p className="mt-1 text-2xl font-bold tabular-nums">
              <AnimatedCounter value={s.value} />{" "}
              {s.suffix ? (
                <span className="text-sm font-medium text-muted-foreground">{s.suffix}</span>
              ) : null}
            </p>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <h3 className="text-sm font-semibold">How it works</h3>
        <ol className="mt-3 grid gap-3 sm:grid-cols-3">
          {[
            { t: "Share your code", d: "Send your referral link to friends via any channel." },
            { t: "They sign up & buy", d: "Your friend gets a Rp 25.000 signup voucher." },
            { t: "You both earn", d: "You receive 500 reward points for every purchase." },
          ].map((s, i) => (
            <li key={i} className="rounded-lg border bg-muted/30 p-4">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {i + 1}
              </span>
              <p className="mt-2 text-sm font-semibold">{s.t}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
