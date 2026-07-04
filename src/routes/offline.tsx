import { createFileRoute, Link } from "@tanstack/react-router";
import { WifiOff } from "lucide-react";

export const Route = createFileRoute("/offline")({
  component: OfflinePage,
  head: () => ({
    meta: [
      { title: "Offline — Lumakara Store" },
      {
        name: "description",
        content: "You are currently offline. We'll pick up where you left off.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
});

function OfflinePage() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="max-w-md text-center animate-[fade-up_0.5s_var(--ease-out-expo)]">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-muted text-muted-foreground">
          <WifiOff className="h-6 w-6" />
        </div>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
          You're offline
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Check your connection and we'll pick up right where you left off.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => window.location.reload()}
            className="press inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm"
          >
            Try again
          </button>
          <Link
            to="/"
            className="press inline-flex items-center justify-center rounded-full border border-input bg-background px-5 py-2.5 text-sm font-medium text-foreground"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
