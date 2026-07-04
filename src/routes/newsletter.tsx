import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Check } from "lucide-react";
import { ContentShell } from "@/components/content-shell";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/newsletter")({
  head: () => ({
    meta: [
      { title: "Newsletter — Lumakara Store" },
      {
        name: "description",
        content:
          "Subscribe to Lumakara newsletters — product news, tutorials, and exclusive offers.",
      },
      { property: "og:title", content: "Lumakara Newsletter Center" },
      { property: "og:description", content: "Manage your Lumakara newsletter preferences." },
    ],
    links: [{ rel: "canonical", href: "/newsletter" }],
  }),
  component: NewsletterPage,
});

type Pref = { key: string; title: string; text: string; on: boolean };

const defaultPrefs: Pref[] = [
  {
    key: "product",
    title: "Product news",
    text: "New drops, updates, and behind-the-scenes.",
    on: true,
  },
  {
    key: "tutorials",
    title: "Tutorials & guides",
    text: "Deep dives, tips, and playbooks from our team.",
    on: true,
  },
  {
    key: "offers",
    title: "Exclusive offers",
    text: "Vouchers, sales, and member-only perks.",
    on: false,
  },
  {
    key: "community",
    title: "Community events",
    text: "Meetups, AMAs, and live workshops.",
    on: false,
  },
];

function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [prefs, setPrefs] = useState(defaultPrefs);
  const [subscribed, setSubscribed] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    setSubscribed(true);
    toast.success("You're on the list. Check your inbox to confirm.");
  }

  function toggle(key: string) {
    setPrefs((ps) => ps.map((p) => (p.key === key ? { ...p, on: !p.on } : p)));
    toast.success("Preferences updated");
  }

  return (
    <ContentShell
      crumbs={[{ label: "Newsletter" }]}
      eyebrow="Stay in the loop"
      title="Newsletter Center"
      description="Subscribe once. Choose exactly what you want to hear about."
    >
      <form onSubmit={submit} className="rounded-3xl border border-border bg-card p-6">
        <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Your email
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-full border border-border bg-background py-3 pl-11 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <button
            disabled={subscribed}
            className="press inline-flex items-center justify-center gap-1 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-70"
          >
            {subscribed ? (
              <>
                <Check className="h-4 w-4" /> Subscribed
              </>
            ) : (
              "Subscribe"
            )}
          </button>
        </div>
      </form>

      <h2 className="mt-10 mb-3 text-lg font-semibold tracking-tight">Preferences</h2>
      <div className="rounded-3xl border border-border bg-card">
        {prefs.map((p, i) => (
          <div
            key={p.key}
            className={cn(
              "flex items-center justify-between gap-4 px-6 py-4",
              i !== prefs.length - 1 && "border-b border-border",
            )}
          >
            <div>
              <p className="text-sm font-semibold">{p.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{p.text}</p>
            </div>
            <button
              onClick={() => toggle(p.key)}
              role="switch"
              aria-checked={p.on}
              className={cn(
                "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                p.on ? "bg-primary" : "bg-secondary",
              )}
            >
              <span
                className={cn(
                  "inline-block h-5 w-5 transform rounded-full bg-background shadow-sm transition-transform",
                  p.on ? "translate-x-5" : "translate-x-0.5",
                )}
              />
            </button>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        You can unsubscribe from any email at any time.
      </p>
    </ContentShell>
  );
}
