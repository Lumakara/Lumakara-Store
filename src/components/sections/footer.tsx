import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Twitter, Instagram, Github, Youtube, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Products", to: "/products" },
      { label: "Services", to: "/services" },
      { label: "Promotions", to: "/promotions" },
      { label: "Blog", to: "/blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Careers", to: "/careers" },
      { label: "Press Kit", to: "/press" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQ", to: "/faq" },
      { label: "Announcements", to: "/announcements" },
      { label: "Release Notes", to: "/releases" },
      { label: "System Status", to: "/status" },
    ],
  },
  {
    title: "Grow with us",
    links: [
      { label: "Partnership", to: "/partnership" },
      { label: "Affiliate", to: "/affiliate" },
      { label: "Community", to: "/community" },
      { label: "Newsletter", to: "/newsletter" },
    ],
  },
] as const;

const legal = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "License", href: "#" },
] as const;

const socials = [
  { Icon: Twitter, label: "Twitter" },
  { Icon: Instagram, label: "Instagram" },
  { Icon: Github, label: "GitHub" },
  { Icon: Youtube, label: "YouTube" },
];

export function AppFooter() {
  const [lang, setLang] = useState<"EN" | "ID">("EN");

  return (
    <footer className="mt-6 border-t border-border bg-card/50">
      <div className="container-app py-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                L
              </span>
              <span className="text-sm font-semibold tracking-tight">Lumakara Store</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              A curated marketplace for premium digital products and services — crafted with care.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <div className="inline-flex items-center gap-1 rounded-full border border-border bg-background p-0.5">
                <Globe className="ml-2 h-3.5 w-3.5 text-muted-foreground" />
                {(["EN", "ID"] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-xs font-semibold transition-all",
                      lang === l
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                    style={{
                      transitionTimingFunction: "var(--ease-apple)",
                      transitionDuration: "200ms",
                    }}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1">
                {socials.map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="press grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-widest text-foreground">
                  {col.title}
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
          <div>© {new Date().getFullYear()} Lumakara Store. Crafted with care.</div>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legal.map((l) => (
              <a key={l.label} href={l.href} className="transition-colors hover:text-foreground">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
