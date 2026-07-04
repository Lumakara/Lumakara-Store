import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Send, Users, Github } from "lucide-react";
import { ContentShell } from "@/components/content-shell";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community — Lumakara Store" },
      {
        name: "description",
        content: "Join the Lumakara community — chat, share, and learn with fellow makers.",
      },
      { property: "og:title", content: "Lumakara Community" },
      { property: "og:description", content: "Chat, share, and learn with fellow makers." },
    ],
    links: [{ rel: "canonical", href: "/community" }],
  }),
  component: CommunityPage,
});

const channels = [
  {
    Icon: MessageCircle,
    title: "Discord",
    text: "Real-time chat with the community and our team.",
  },
  { Icon: Send, title: "Telegram", text: "News, tips, and announcements delivered daily." },
  {
    Icon: Github,
    title: "GitHub Discussions",
    text: "Open discussions for developers and technical folks.",
  },
  { Icon: Users, title: "Meetups", text: "Regional and online events for Lumakara members." },
];

function CommunityPage() {
  return (
    <ContentShell
      crumbs={[{ label: "Community" }]}
      eyebrow="Join the makers"
      title="Lumakara Community"
      description="A friendly, curious, high-signal community for people building beautiful things."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {channels.map(({ Icon, title, text }) => (
          <a key={title} href="#" className="rounded-2xl border border-border bg-card p-5 lift">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </span>
            <p className="mt-4 text-sm font-semibold">{title}</p>
            <p className="mt-1 text-xs text-muted-foreground">{text}</p>
          </a>
        ))}
      </div>

      <div className="mt-10 rounded-3xl border border-border bg-card p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Community guidelines
        </p>
        <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
          <li>· Be kind — every message is written by a real person.</li>
          <li>· Share generously — the community grows on great answers.</li>
          <li>· Keep it high-signal — save the memes for #off-topic.</li>
        </ul>
      </div>
    </ContentShell>
  );
}
