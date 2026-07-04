import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ContentShell } from "@/components/content-shell";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqGroups } from "@/lib/content-data";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Lumakara Store" },
      {
        name: "description",
        content:
          "Answers to common questions about accounts, orders, payments, products, services, downloads, and support.",
      },
      { property: "og:title", content: "Lumakara FAQ" },
      { property: "og:description", content: "Frequently asked questions about Lumakara Store." },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqGroups.flatMap((g) =>
            g.items.map((it) => ({
              "@type": "Question",
              name: it.q,
              acceptedAnswer: { "@type": "Answer", text: it.a },
            })),
          ),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const [q, setQ] = useState("");

  const filteredGroups = useMemo(() => {
    if (!q.trim()) return faqGroups;
    const term = q.toLowerCase();
    return faqGroups
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (it) => it.q.toLowerCase().includes(term) || it.a.toLowerCase().includes(term),
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [q]);

  return (
    <ContentShell
      crumbs={[{ label: "FAQ" }]}
      eyebrow="Support"
      title="Frequently asked questions"
      description="Everything you need to know — search below or browse by category."
    >
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search FAQs…"
          className="w-full rounded-full border border-border bg-card py-3 pl-11 pr-4 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {filteredGroups.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-border p-10 text-center">
          <p className="text-sm font-medium">No FAQs match your search</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Try a different keyword or clear the search.
          </p>
        </div>
      ) : (
        <div className="mt-10 space-y-10">
          {filteredGroups.map((g) => (
            <section key={g.id} id={g.id}>
              <h2 className="mb-2 text-lg font-semibold tracking-tight">{g.title}</h2>
              <div className="rounded-2xl border border-border bg-card px-5">
                <Accordion type="single" collapsible>
                  {g.items.map((it, i) => (
                    <AccordionItem
                      key={i}
                      value={`${g.id}-${i}`}
                      className="border-b last:border-b-0"
                    >
                      <AccordionTrigger className="text-sm font-medium">{it.q}</AccordionTrigger>
                      <AccordionContent className="text-sm text-muted-foreground">
                        {it.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>
          ))}
        </div>
      )}
    </ContentShell>
  );
}
