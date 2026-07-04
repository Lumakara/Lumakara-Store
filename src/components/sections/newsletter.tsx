import { useState } from "react";
import { Mail, ArrowRight, Loader2, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    setState("loading");
    window.setTimeout(() => {
      setState("done");
      toast.success("Subscribed", { description: "Welcome to Lumakara updates." });
    }, 900);
  };

  return (
    <section className="container-app py-10 md:py-14">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 p-8 sm:p-12 md:p-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-brand-100/10 blur-3xl" />

        <div className="relative mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-brand-100 backdrop-blur">
            <Mail className="h-3 w-3" /> Newsletter
          </div>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tighter text-white sm:text-4xl">
            Get promos, drops & guides in your inbox.
          </h2>
          <p className="mt-3 text-balance text-sm text-brand-100/80 sm:text-base">
            One thoughtful email a week. No spam, unsubscribe anytime.
          </p>

          <form
            onSubmit={submit}
            className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              disabled={state !== "idle"}
              className="h-12 flex-1 rounded-full border border-white/20 bg-white/10 px-5 text-sm text-white outline-none placeholder:text-white/50 backdrop-blur transition-all focus:border-white/60 focus:bg-white/15 focus:ring-2 focus:ring-white/20"
            />
            <Button
              type="submit"
              size="lg"
              disabled={state !== "idle"}
              className={cn(
                "press h-12 rounded-full bg-white px-6 text-sm font-semibold text-brand-800 hover:bg-white/90",
              )}
            >
              {state === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : state === "done" ? (
                <>
                  <Check className="h-4 w-4" /> Subscribed
                </>
              ) : (
                <>
                  Subscribe <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
