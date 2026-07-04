import { useEffect, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/**
 * PageTransition wraps <Outlet /> with a subtle fade+lift on every route change.
 * Respects prefers-reduced-motion.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const location = useRouterState({ select: (s) => s.location.pathname });
  const [k, setK] = useState(location);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(m.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    m.addEventListener?.("change", onChange);
    return () => m.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    setK(location);
  }, [location]);

  return (
    <div
      key={k}
      className={cn(
        "min-h-dvh",
        reduced ? "" : "animate-[fade-up_0.25s_var(--ease-out-expo)]",
      )}
    >
      {children}
    </div>
  );
}
