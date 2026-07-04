import { partners } from "@/lib/home-data";

export function PartnersSection() {
  return (
    <section className="container-app py-10 md:py-14">
      <div className="mb-6 text-center">
        <div className="mb-2 text-xs font-medium uppercase tracking-widest text-primary/80">
          Trusted by
        </div>
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Teams and creators shipping with Lumakara
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        {partners.map((p) => (
          <div
            key={p}
            className="press grid h-16 place-items-center rounded-xl border border-border bg-card text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            {p}
          </div>
        ))}
      </div>
    </section>
  );
}
