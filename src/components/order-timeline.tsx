import { cn } from "@/lib/utils";
import {
  Check,
  Clock,
  CreditCard,
  Package,
  Sparkles,
  ShieldCheck,
  Truck,
  Flag,
} from "lucide-react";
import type { OrderStatus } from "@/lib/order-store";

const TIMELINE: {
  key: OrderStatus;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: "created", label: "Order Created", description: "We received your order.", icon: Package },
  {
    key: "pending",
    label: "Waiting Payment",
    description: "Awaiting QRIS payment confirmation.",
    icon: Clock,
  },
  {
    key: "verified",
    label: "Payment Verified",
    description: "Payment received and confirmed.",
    icon: ShieldCheck,
  },
  {
    key: "processing",
    label: "Processing",
    description: "Preparing your digital delivery.",
    icon: CreditCard,
  },
  {
    key: "completed",
    label: "Completed",
    description: "Order fulfilled successfully.",
    icon: Sparkles,
  },
  {
    key: "delivered",
    label: "Delivered Digitally",
    description: "Files & licenses have been delivered.",
    icon: Truck,
  },
  {
    key: "finished",
    label: "Finished",
    description: "Thank you for shopping with Lumakara.",
    icon: Flag,
  },
];

const ORDER: OrderStatus[] = [
  "created",
  "pending",
  "verified",
  "processing",
  "completed",
  "delivered",
  "finished",
];

export function OrderTimeline({ status }: { status: OrderStatus }) {
  const currentIdx = ORDER.indexOf(status);
  return (
    <ol className="relative space-y-4 pl-6">
      <span className="absolute left-[11px] top-2 bottom-2 w-px bg-border" aria-hidden />
      {TIMELINE.map((s, i) => {
        const done = i < currentIdx || status === "finished";
        const active = i === currentIdx;
        const Icon = s.icon;
        return (
          <li key={s.key} className="relative">
            <span
              className={cn(
                "absolute -left-6 flex h-6 w-6 items-center justify-center rounded-full border transition-all",
                done && "border-primary bg-primary text-primary-foreground",
                active && "border-primary bg-primary/10 text-primary ring-4 ring-primary/10",
                !done && !active && "border-border bg-background text-muted-foreground",
              )}
            >
              {done ? <Check className="h-3.5 w-3.5" /> : <Icon className="h-3 w-3" />}
            </span>
            <div className="ml-2">
              <p
                className={cn(
                  "text-sm font-medium",
                  done || active ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {s.label}
              </p>
              <p className="text-xs text-muted-foreground">{s.description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
