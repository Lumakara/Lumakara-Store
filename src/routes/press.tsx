import { createFileRoute } from "@tanstack/react-router";
import { Download, Image as ImageIcon, FileText } from "lucide-react";
import { ContentShell } from "@/components/content-shell";
import { toast } from "sonner";

export const Route = createFileRoute("/press")({
  head: () => ({
    meta: [
      { title: "Press Kit — Lumakara Store" },
      {
        name: "description",
        content: "Brand assets, logos, and press resources for Lumakara Store.",
      },
      { property: "og:title", content: "Lumakara Press Kit" },
      { property: "og:description", content: "Brand assets and press resources." },
    ],
    links: [{ rel: "canonical", href: "/press" }],
  }),
  component: PressPage,
});

const kits = [
  {
    Icon: ImageIcon,
    title: "Logo pack",
    text: "Primary and secondary logos in SVG, PNG, and PDF.",
  },
  {
    Icon: FileText,
    title: "Fact sheet",
    text: "Company overview, milestones, and leadership bios.",
  },
  {
    Icon: ImageIcon,
    title: "Product screenshots",
    text: "High-resolution product and dashboard imagery.",
  },
];

function PressPage() {
  return (
    <ContentShell
      crumbs={[{ label: "Press Kit" }]}
      eyebrow="For media"
      title="Press & brand assets"
      description="Everything you need to write about, feature, or partner with Lumakara Store."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {kits.map(({ Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-border bg-card p-5 lift">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </span>
            <p className="mt-3 text-sm font-semibold">{title}</p>
            <p className="mt-1 text-xs text-muted-foreground">{text}</p>
            <button
              onClick={() => toast.info("Press kit downloads are coming soon")}
              className="press mt-4 inline-flex items-center gap-1 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold hover:bg-secondary"
            >
              <Download className="h-3.5 w-3.5" /> Download
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-3xl border border-border bg-card p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Media contact
        </p>
        <p className="mt-2 text-sm">
          For interviews, quotes, or partnership inquiries — email{" "}
          <span className="font-semibold">press@lumakara.example</span>.
        </p>
      </div>
    </ContentShell>
  );
}
