import { createFileRoute, Link } from "@tanstack/react-router";
import {
  LifeBuoy,
  MessagesSquare,
  MessageCircle,
  Send,
  Mail,
  HelpCircle,
  Ticket,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard/support")({
  component: SupportPage,
});

const CHANNELS = [
  {
    title: "Live Chat",
    desc: "Instant answers from our team",
    icon: MessagesSquare,
    badge: "Fastest",
    tone: "primary",
  },
  {
    title: "WhatsApp",
    desc: "Chat on your phone, +62 811 8899 001",
    icon: MessageCircle,
    tone: "brand",
  },
  { title: "Telegram", desc: "@lumakara_support", icon: Send, tone: "brand" },
  { title: "Email", desc: "hello@lumakara.store · 4h response", icon: Mail, tone: "brand" },
];

const FAQS = [
  {
    q: "How do I download my purchases?",
    a: "Go to Downloads in the dashboard sidebar — every file is version-tracked and ready to grab.",
  },
  {
    q: "Can I activate a license on more than one device?",
    a: "Yes, within the device limit shown on your license card. Contact us if you need more seats.",
  },
  {
    q: "What's the refund policy?",
    a: "Digital goods are eligible for refunds within 7 days if unused or defective. See our refund page for full details.",
  },
  {
    q: "Do you invoice for company reimbursement?",
    a: "Absolutely. Open a Billing ticket with your company details and we'll issue a corporate invoice.",
  },
];

function SupportPage() {
  return (
    <div className="space-y-5">
      <Breadcrumbs items={[{ label: "Dashboard", to: "/dashboard" }, { label: "Support" }]} />
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Support Center</h1>
        <p className="text-sm text-muted-foreground">
          Get help, fast — from any channel that works for you.
        </p>
      </header>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {CHANNELS.map((c) => (
          <Card
            key={c.title}
            className={cn(
              "group cursor-pointer overflow-hidden p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg",
              c.tone === "primary" && "border-primary/40 bg-primary/[0.04]",
            )}
          >
            <div className="flex items-start justify-between">
              <div
                className={cn(
                  "grid h-10 w-10 place-items-center rounded-xl",
                  c.tone === "primary"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground",
                )}
              >
                <c.icon className="h-5 w-5" />
              </div>
              {c.badge && (
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                  {c.badge}
                </span>
              )}
            </div>
            <p className="mt-3 text-sm font-semibold">{c.title}</p>
            <p className="mt-1 text-xs text-muted-foreground">{c.desc}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="overflow-hidden lg:col-span-2">
          <div className="border-b px-5 py-4 flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-semibold">Frequently asked questions</h3>
          </div>
          <ul className="divide-y">
            {FAQS.map((f, i) => (
              <li key={i} className="px-5 py-4">
                <p className="text-sm font-medium">{f.q}</p>
                <p className="mt-1 text-xs text-muted-foreground">{f.a}</p>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-6">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
            <Ticket className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-base font-semibold">Open a ticket</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Get personalized help for orders, licensing, billing, or bug reports.
          </p>
          <div className="mt-4 grid gap-2">
            <Button asChild>
              <Link to="/dashboard/tickets">
                <Ticket className="h-4 w-4" /> View my tickets
              </Link>
            </Button>
            <Button variant="outline">
              <LifeBuoy className="h-4 w-4" /> New request
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
