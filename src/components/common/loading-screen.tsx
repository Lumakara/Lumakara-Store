import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Centralized full-viewport loading indicator.
 * Use for route-level suspense / auth bootstrap; feature widgets should
 * prefer the Skeleton primitives for finer-grained loading UI.
 */
export function LoadingScreen({
  label = "Loading…",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex min-h-dvh flex-col items-center justify-center gap-3 bg-background text-muted-foreground",
        className,
      )}
    >
      <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden />
      <span className="text-sm">{label}</span>
    </div>
  );
}

export function InlineLoader({ label, className }: { label?: string; className?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("flex items-center gap-2 text-sm text-muted-foreground", className)}
    >
      <Loader2 className="h-4 w-4 animate-spin text-primary" aria-hidden />
      {label && <span>{label}</span>}
    </div>
  );
}
