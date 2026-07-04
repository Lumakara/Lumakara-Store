import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, MessageCircle, Send, Clock, Twitter, Instagram, Github } from "lucide-react";
import { ContentShell } from "@/components/content-shell";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Lumakara Store" },
      {
        name: "description",
        content: "Get in touch with Lumakara — via email, WhatsApp, Telegram, or the contact form.",
      },
      { property: "og:title", content: "Contact Lumakara" },
      {
        property: "og:description",
        content: "Reach the Lumakara team — we usually reply within one business day.",
      },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [loading, setLoading] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Message sent — we'll get back to you soon.");
    }, 900);
  }

  const contactChannels = [
    { Icon: Mail, label: "Email", value: "hello@lumakara.example" },
    { Icon: MessageCircle, label: "WhatsApp", value: "+62 812 3456 7890" },
    { Icon: Send, label: "Telegram", value: "@lumakara" },
    { Icon: MapPin, label: "Location", value: "Jakarta, Indonesia" },
    { Icon: Clock, label: "Hours", value: "Mon–Fri · 9:00–18:00 WIB" },
  ];

  return (
    <ContentShell
      crumbs={[{ label: "Contact" }]}
      eyebrow="We're here"
      title="Get in touch"
      description="Questions, partnerships, or feedback — we usually respond within one business day."
      wide
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <form onSubmit={submit} className="rounded-3xl border border-border bg-card p-6 md:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-foreground">Name</label>
              <input
                required
                name="name"
                placeholder="Your full name"
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-foreground">Email</label>
              <input
                required
                type="email"
                name="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-foreground">Subject</label>
              <input
                required
                name="subject"
                placeholder="What's this about?"
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-foreground">Message</label>
              <textarea
                required
                rows={6}
                name="message"
                placeholder="Tell us more…"
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
          <button
            disabled={loading}
            className="press mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm disabled:opacity-70 sm:w-auto"
          >
            {loading ? (
              "Sending…"
            ) : (
              <>
                Send message <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <aside className="space-y-4">
          <div className="rounded-3xl border border-border bg-card p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Reach us
            </p>
            <ul className="mt-4 space-y-3">
              {contactChannels.map(({ Icon, label, value }) => (
                <li key={label} className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="text-sm font-medium">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Social
            </p>
            <div className="mt-4 flex gap-2">
              {[Twitter, Instagram, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="press grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </ContentShell>
  );
}
