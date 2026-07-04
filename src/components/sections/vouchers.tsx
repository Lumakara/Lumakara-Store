import { useState } from "react";
import { Copy, Check, Ticket, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { vouchers } from "@/lib/home-data";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export function VouchersSection() {
  const [copied, setCopied] = useState<string | null>(null);

  const onCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      /* ignore */
    }
    setCopied(code);
    toast.success("Voucher copied", { description: code });
    window.setTimeout(() => setCopied((c) => (c === code ? null : c)), 1500);
  };

  return (
    <section className="container-app py-10 md:py-14">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="mb-2 text-xs font-medium uppercase tracking-widest text-primary/80">
            Save more
          </div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Vouchers & promos
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {vouchers.map((v, i) => (
          <Reveal key={v.code} delay={i * 60}>
            <article
              className={cn(
                "group relative flex overflow-hidden rounded-2xl border border-dashed border-primary/40 bg-card lift",
              )}
            >
              {/* Left */}
              <div className="relative flex w-24 shrink-0 flex-col items-center justify-center bg-gradient-to-br from-brand-700 to-brand-400 p-4 text-brand-100">
                <Ticket className="h-6 w-6" />
                <div className="mt-1 text-xl font-black tracking-tight">{v.amount}</div>
                <div className="text-[9px] uppercase tracking-widest opacity-80">Off</div>
                {/* Notch */}
                <span className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-background" />
              </div>
              {/* Right */}
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="text-sm font-semibold">{v.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Min. order {v.minOrder} · expires {v.expires}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <code className="rounded-md bg-secondary px-2 py-1 font-mono text-xs font-semibold">
                    {v.code}
                  </code>
                  <button
                    onClick={() => onCopy(v.code)}
                    className={cn(
                      "press inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-all",
                      copied === v.code
                        ? "bg-success text-success-foreground"
                        : "bg-primary text-primary-foreground hover:bg-primary/90",
                    )}
                  >
                    {copied === v.code ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Sparkle */}
              <Sparkles className="pointer-events-none absolute right-2 top-2 h-3 w-3 text-primary/50 opacity-0 transition-opacity group-hover:opacity-100" />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
