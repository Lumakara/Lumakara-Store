import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

const STEPS = [
  { key: "cart", label: "Cart" },
  { key: "checkout", label: "Checkout" },
  { key: "payment", label: "Payment" },
  { key: "confirmation", label: "Done" },
] as const;

export function CheckoutSteps({
  current,
}: {
  current: "cart" | "checkout" | "payment" | "confirmation";
}) {
  const idx = STEPS.findIndex((s) => s.key === current);
  return (
    <div className="mx-auto w-full max-w-3xl">
      <ol className="flex items-center justify-between gap-2">
        {STEPS.map((s, i) => {
          const done = i < idx;
          const active = i === idx;
          return (
            <li key={s.key} className="flex flex-1 items-center gap-2 last:flex-none">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "inline-flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold transition-all duration-300",
                    done && "border-primary bg-primary text-primary-foreground",
                    active && "border-primary bg-primary/10 text-primary ring-4 ring-primary/10",
                    !done && !active && "border-border bg-background text-muted-foreground",
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </span>
                <span
                  className={cn(
                    "hidden text-xs font-medium sm:inline",
                    active ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className="h-px flex-1 bg-border">
                  <div
                    className={cn(
                      "h-full bg-primary transition-all duration-500",
                      i < idx ? "w-full" : "w-0",
                    )}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
